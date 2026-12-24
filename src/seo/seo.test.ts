import { expect, it } from 'vitest'
import { seoTags } from './head'
import { landingPages } from './landing'
import { getIndexAlternates, getSeoPage, seoPages, siteOrigin } from './pages'

it('keeps every public URL paired with the corresponding locale and canonical', () => {
  for (const page of seoPages) {
    const tags = seoTags(page)
    const canonical = tags.find(tag => tag.attributes?.rel === 'canonical')
    expect(canonical?.attributes?.href).toBe(new URL(page.path, siteOrigin).href)

    for (const [language, path] of Object.entries(page.alternates)) {
      const alternate = getSeoPage(path)
      expect(alternate?.locale).toBe(language)
      expect(alternate?.alternates[page.locale]).toBe(page.path)
      const tag = tags.find(tag => tag.attributes?.hreflang === language)
      if (getIndexAlternates(page)[language as keyof ReturnType<typeof getIndexAlternates>]) {
        expect(tag?.attributes?.href).toBe(new URL(path, siteOrigin).href)
      } else {
        expect(tag).toBeUndefined()
      }
    }
  }
})

it('retains the published Chinese YouTube slug and emits Chinese FAQ data', () => {
  const en = getSeoPage('/youtube-video-downloader')
  expect(en?.alternates['zh-CN']).toBe('/youtube-shipin-xiazai')

  const zh = getSeoPage('/youtube-shipin-xiazai')
  const faq = seoTags(zh).find(tag => tag.name === 'script')
  expect(JSON.parse(faq?.text ?? '{}').mainEntity[0].name).toContain('免费')
})

it('excludes account and unknown URLs from the public metadata', () => {
  expect(getSeoPage('/login')).toBeUndefined()
  expect(getSeoPage('/unknown')).toBeUndefined()
  expect(seoTags().find(tag => tag.attributes?.name === 'robots')?.attributes?.content)
    .toBe('noindex, follow')
  expect(seoTags().some(tag => tag.attributes?.rel === 'canonical')).toBe(false)
  expect(seoTags(undefined, { title: '404 - Page Not Found | TubeSavely' }).find(tag => tag.name === 'title')?.text)
    .toBe('404 - Page Not Found | TubeSavely')
})

it('emits bidirectional hreflang and x-default across all public landing pages', () => {
  const en = getSeoPage('/tiktok-video-download-no-watermark')!
  const zh = getSeoPage(en.alternates['zh-CN']!)!
  expect(zh.alternates.en).toBe(en.path)
  expect(seoTags(zh).find(tag => tag.attributes?.name === 'robots')?.attributes?.content)
    .toBe('index, follow')
  expect(seoTags(en).find(tag => tag.attributes?.hreflang === 'zh-CN')?.attributes?.href)
    .toBe(new URL(zh.path, siteOrigin).href)
  expect(seoTags(zh).find(tag => tag.attributes?.hreflang === 'x-default')?.attributes?.href)
    .toBe(new URL(en.path, siteOrigin).href)
})

it('emits WebApplication and FAQPage schema on home and BreadcrumbList on landing pages', () => {
  const home = getSeoPage('/')!
  const homeScripts = seoTags(home).filter(tag => tag.name === 'script').map(tag => JSON.parse(tag.text!))
  const graph = homeScripts.find(schema => Array.isArray(schema['@graph']))?.['@graph'] ?? []
  expect(graph.some((node: { '@type': string }) => node['@type'] === 'Organization')).toBe(true)
  expect(graph.some((node: { '@type': string }) => node['@type'] === 'WebSite')).toBe(true)
  expect(graph.some((node: { '@type': string }) => node['@type'] === 'WebApplication')).toBe(true)
  expect(graph.some((node: { '@type': string }) => node['@type'] === 'SoftwareApplication')).toBe(true)
  expect(graph.some((node: { '@type': string }) => node['@type'] === 'MobileApplication')).toBe(true)
  expect(homeScripts.some(schema => schema['@type'] === 'FAQPage' && schema.mainEntity.length === 5)).toBe(true)

  const zhHome = getSeoPage('/zh-CN')!
  const zhHomeFaq = seoTags(zhHome)
    .filter(tag => tag.name === 'script')
    .map(tag => JSON.parse(tag.text!))
    .find(schema => schema['@type'] === 'FAQPage')
  expect(zhHomeFaq?.mainEntity[0].name).toContain('免费')

  const download = getSeoPage('/download')!
  const downloadScripts = seoTags(download).filter(tag => tag.name === 'script').map(tag => JSON.parse(tag.text!))
  const downloadGraph = downloadScripts.find(schema => Array.isArray(schema['@graph']))?.['@graph'] ?? []
  expect(downloadGraph.some((node: { '@type': string }) => node['@type'] === 'SoftwareApplication')).toBe(true)
  expect(downloadGraph.some((node: { '@type': string }) => node['@type'] === 'MobileApplication')).toBe(true)
  expect(downloadScripts.some(schema => schema['@type'] === 'BreadcrumbList')).toBe(true)
  expect(downloadScripts.some(schema => schema['@type'] === 'FAQPage' && schema.mainEntity.length === 5)).toBe(true)

  const zhDownload = getSeoPage('/zh-CN/download')!
  const zhDownloadScripts = seoTags(zhDownload).filter(tag => tag.name === 'script').map(tag => JSON.parse(tag.text!))
  const zhDownloadGraph = zhDownloadScripts.find(schema => Array.isArray(schema['@graph']))?.['@graph'] ?? []
  expect(zhDownloadGraph.some((node: { featureList?: string[] }) => node.featureList?.includes('视频下载'))).toBe(true)
  const zhDownloadFaq = zhDownloadScripts.find(schema => schema['@type'] === 'FAQPage')
  expect(zhDownloadFaq?.mainEntity[0].name).toContain('支持哪些平台')

  const landing = getSeoPage('/video-downloader-no-watermark')!
  const scripts = seoTags(landing).filter(tag => tag.name === 'script').map(tag => JSON.parse(tag.text!))
  expect(scripts.some(schema => schema['@type'] === 'FAQPage')).toBe(true)
  expect(scripts.some(schema => schema['@type'] === 'BreadcrumbList')).toBe(true)
})

it('includes og:image, summary_large_image, and keeps English titles and descriptions within limits', () => {
  for (const page of seoPages) {
    const tags = seoTags(page)
    expect(tags.find(tag => tag.attributes?.property === 'og:site_name')?.attributes?.content)
      .toBe('TubeSavely')
    const ogAlternates = tags
      .filter(tag => tag.attributes?.property === 'og:locale:alternate')
      .map(tag => tag.attributes?.content)
    const ogLocales: Record<string, string> = { en: 'en_US', 'zh-CN': 'zh_CN', es: 'es_ES' }
    for (const language of Object.keys(page.alternates)) {
      if (language === page.locale) continue
      expect(ogAlternates, page.path).toContain(ogLocales[language])
    }
    expect(tags.find(tag => tag.attributes?.property === 'og:image')?.attributes?.content)
      .toBe(`${siteOrigin}/og-image.png`)
    expect(tags.find(tag => tag.attributes?.name === 'twitter:card')?.attributes?.content)
      .toBe('summary_large_image')
    if (page.locale === 'en') {
      expect(page.title.length, page.path).toBeLessThanOrEqual(60)
      expect(page.description.length, page.path).toBeLessThanOrEqual(160)
    }
  }
})

it('backs every platform landing page with content, FAQs, and valid related links', () => {
  for (const page of seoPages) {
    if (!page.platform) continue
    const content = landingPages[page.platform]
    expect(content, page.path).toBeDefined()
    expect(content.heading.length, page.path).toBeGreaterThan(0)
    expect(content.faqs.length, page.path).toBeGreaterThanOrEqual(3)
    for (const link of content.relatedLinks ?? []) {
      expect(getSeoPage(link.to), `${page.path} -> ${link.to}`).toBeDefined()
    }
    for (const segment of content.crossPlatform?.segments ?? []) {
      if (!segment.to) continue
      expect(segment.label?.length, `${page.path} cross-platform anchor`).toBeGreaterThan(0)
      const target = getSeoPage(segment.to)
      expect(target, `${page.path} -> ${segment.to}`).toBeDefined()
      expect(target?.name, `${page.path} must not cross-link to itself`).not.toBe(page.name)
    }
  }
})

it('gives the core YouTube pages in-body cross-platform links in both locales', () => {
  for (const path of ['/youtube-video-downloader', '/youtube-shipin-xiazai', '/youtube-to-mp3', '/zh-CN/youtube-to-mp3', '/youtube-to-mp4', '/zh-CN/youtube-to-mp4']) {
    const page = getSeoPage(path)!
    const links = landingPages[page.platform!].crossPlatform?.segments.filter(segment => segment.to) ?? []
    expect(links.length, path).toBeGreaterThanOrEqual(3)
  }
})

it('serves the eight Spanish core pages with native-keyword titles and full hreflang', () => {
  const spanishPaths = [
    '/es', '/es/youtube-to-mp3', '/es/download-youtube-video', '/es/youtube-to-mp4',
    '/es/tiktok-video-downloader', '/es/instagram-video-downloader', '/es/platforms', '/es/download',
  ]
  for (const path of spanishPaths) {
    const page = getSeoPage(path)
    expect(page?.locale, path).toBe('es')
    expect(page?.alternates.en, path).toBeDefined()
    expect(page?.alternates['zh-CN'], path).toBeDefined()
    const tags = seoTags(page)
    expect(tags.find(tag => tag.attributes?.property === 'og:locale')?.attributes?.content, path).toBe('es_ES')
    for (const hreflang of ['en', 'zh-CN', 'es', 'x-default']) {
      expect(tags.find(tag => tag.attributes?.hreflang === hreflang), `${path} ${hreflang}`).toBeDefined()
    }
  }
  expect(getSeoPage('/es/youtube-to-mp3')?.title).toContain('YouTube a MP3')
  expect(getSeoPage('/es/download-youtube-video')?.title).toContain('Descargar videos de YouTube')
  expect(getSeoPage('/es/tiktok-video-downloader')?.title).toContain('Descargar video de TikTok')

  // Pages without a Spanish version must not claim one.
  const reddit = getSeoPage('/reddit-video-downloader')!
  expect(reddit.alternates.es).toBeUndefined()
  expect(seoTags(reddit).find(tag => tag.attributes?.hreflang === 'es')).toBeUndefined()

  const mp3 = getSeoPage('/es/youtube-to-mp3')!
  const faq = seoTags(mp3).filter(tag => tag.name === 'script')
    .map(tag => JSON.parse(tag.text!))
    .find(schema => schema['@type'] === 'FAQPage')
  expect(faq?.mainEntity[0].name).toContain('YouTube a MP3')

  const esHome = getSeoPage('/es')!
  const homeFaq = seoTags(esHome).filter(tag => tag.name === 'script')
    .map(tag => JSON.parse(tag.text!))
    .find(schema => schema['@type'] === 'FAQPage')
  expect(homeFaq?.mainEntity[0].name).toContain('gratis')
})
