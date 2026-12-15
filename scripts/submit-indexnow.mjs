import { readFile } from 'node:fs/promises'
import path from 'node:path'

const host = 'tubesavely.com'
const key = 'eab107f3605e2428a361c647d0cbecc2'
const keyLocation = `https://${host}/${key}.txt`
const sitemapPath = path.resolve('dist/sitemap.xml')

const sitemap = await readFile(sitemapPath, 'utf8')
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])

if (urlList.length === 0) {
  throw new Error(`No URLs found in ${sitemapPath}. Run "pnpm run build" first.`)
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host,
    key,
    keyLocation,
    urlList,
  }),
})

const body = await response.text()
console.log(`IndexNow response: ${response.status} ${response.statusText}${body ? ` - ${body}` : ''}`)
console.log(`Submitted ${urlList.length} URLs with keyLocation ${keyLocation}`)

if (!response.ok) {
  process.exitCode = 1
}
