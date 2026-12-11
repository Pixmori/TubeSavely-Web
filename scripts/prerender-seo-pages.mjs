import assert from 'node:assert/strict'
import { execSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

function resolveLastMod() {
  try {
    const commitDate = execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim()
    if (/^\d{4}-\d{2}-\d{2}$/.test(commitDate)) return commitDate
  } catch {
    // Fallback when git metadata is unavailable in the build environment.
  }
  return new Date().toISOString().slice(0, 10)
}

const dist = path.resolve('dist')
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const server = await createServer({
  server: { middlewareMode: true, watch: null, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
})

const escapeHtml = value => value.replace(/[&<>"]/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
})[character])

function serializeTag({ name, attributes, text }) {
  const attrs = Object.entries(attributes ?? {}).map(([key, value]) => ` ${key}="${escapeHtml(value)}"`).join('')
  const opening = `<${name} data-seo${attrs}>`
  if (text === undefined) return opening
  const body = name === 'script' ? text.replace(/</g, '\\u003c') : escapeHtml(text)
  return `${opening}${body}</${name}>`
}

function pageHtml(locale, tags, body = '') {
  return template
    .replace('<html lang="en">', `<html lang="${locale}">`)
    .replace(/<title>[\s\S]*?<\/title>/, () => tags.map(serializeTag).join('\n    '))
    .replace('<div id="app"></div>', () => `<div id="app">${body}</div>`)
}

try {
  const { getIndexAlternates, renderPage, seoPages, seoTags, siteOrigin } = await server.ssrLoadModule('/src/seo/render.ts')
  assert.equal(new Set(seoPages.map(page => page.path)).size, seoPages.length)
  const pagesByPath = new Map(seoPages.map(page => [page.path, page]))
  const lastmod = resolveLastMod()
  const sitemap = []

  for (const page of seoPages) {
    for (const [language, alternate] of Object.entries(page.alternates)) {
      assert.equal(pagesByPath.get(alternate)?.locale, language)
      assert.equal(pagesByPath.get(alternate)?.alternates[page.locale], page.path)
    }
    const body = await renderPage(page.path)
    assert.match(body, /<h1[\s>]/, `${page.path} must have a visible heading`)
    assert.doesNotMatch(body, /\?{3,}/, `${page.path} contains damaged copy`)
    const output = path.join(dist, page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`)
    await mkdir(path.dirname(output), { recursive: true })
    await writeFile(output, pageHtml(page.locale, seoTags(page), body))

    if (page.indexable === false) continue
    const url = new URL(page.path, siteOrigin).href
    const alternates = Object.entries(getIndexAlternates(page))
      .map(([lang, pathname]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${new URL(pathname, siteOrigin).href}" />`)
    sitemap.push(['  <url>', `    <loc>${url}</loc>`, `    <lastmod>${lastmod}</lastmod>`, ...alternates, '  </url>'].join('\n'))
  }

  await writeFile(path.join(dist, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...sitemap,
    '</urlset>',
    '',
  ].join('\n'))

  await writeFile(path.join(dist, 'app-shell.html'), pageHtml('en', seoTags()))
  const notFound = await renderPage('/__not-found__')
  await writeFile(path.join(dist, '404.html'), pageHtml('en', seoTags(undefined, { title: '404 - Page Not Found | TubeSavely' }), notFound))
  process.stdout.write(`Prerendered ${seoPages.length} public pages, ${sitemap.length} listed in the sitemap\n`)
} finally {
  await server.close()
}
