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
    const ogLocales: Record<string, string> = {
      en: 'en_US',
      'zh-CN': 'zh_CN',
      'zh-TW': 'zh_TW',
      es: 'es_ES',
      fr: 'fr_FR',
      ja: 'ja_JP',
    }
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

it('gives the core YouTube pages in-body cross-platform links in all locales', () => {
  for (const path of [
    '/youtube-video-downloader', '/youtube-shipin-xiazai', '/zh-TW/youtube-video-downloader',
    '/es/youtube-video-downloader', '/fr/youtube-video-downloader', '/ja/youtube-video-downloader',
    '/youtube-to-mp3', '/zh-CN/youtube-to-mp3', '/zh-TW/youtube-to-mp3',
    '/es/youtube-to-mp3', '/fr/youtube-to-mp3', '/ja/youtube-to-mp3',
    '/youtube-to-mp4', '/zh-CN/youtube-to-mp4', '/zh-TW/youtube-to-mp4',
    '/es/youtube-to-mp4', '/fr/youtube-to-mp4', '/ja/youtube-to-mp4',
  ]) {
    const page = getSeoPage(path)!
    const links = landingPages[page.platform!].crossPlatform?.segments.filter(segment => segment.to) ?? []
    expect(links.length, path).toBeGreaterThanOrEqual(3)
  }
})

it('serves all 26 page groups in all 6 locales with full bidirectional hreflang', () => {
  const allLocales = ['en', 'es', 'fr', 'ja', 'zh-CN', 'zh-TW']
  const groups = new Map<string, typeof seoPages>()
  for (const page of seoPages) {
    const list = groups.get(page.name) ?? []
    list.push(page)
    groups.set(page.name, list)
  }
  expect(groups.size).toBe(26)

  for (const [name, versions] of groups) {
    const locales = versions.map(page => page.locale).sort()
    expect(locales, name).toEqual(allLocales)

    for (const page of versions) {
      const tags = seoTags(page)
      for (const hreflang of [...allLocales, 'x-default']) {
        expect(tags.find(tag => tag.attributes?.hreflang === hreflang), `${page.path} ${hreflang}`).toBeDefined()
      }
    }
  }

  for (const [path, expectedLocale] of [
    ['/fr/youtube-to-mp3', 'fr'],
    ['/ja/youtube-to-mp3', 'ja'],
    ['/zh-TW/youtube-to-mp3', 'zh-TW'],
    ['/fr/about', 'fr'],
    ['/ja/about', 'ja'],
    ['/zh-TW/about', 'zh-TW'],
  ] as const) {
    const page = getSeoPage(path)!
    expect(page.locale, path).toBe(expectedLocale)
  }

  const frHome = getSeoPage('/fr')!
  const frDownloadGraph = seoTags(getSeoPage('/fr/download')!)
    .filter(tag => tag.name === 'script')
    .map(tag => JSON.parse(tag.text!))
    .find(schema => Array.isArray(schema['@graph']))?.['@graph'] ?? []
  expect(frDownloadGraph.some((node: { featureList?: string[] }) => node.featureList?.includes('Compression vidéo'))).toBe(true)

  const jaHomeFaq = seoTags(getSeoPage('/ja')!)
    .filter(tag => tag.name === 'script')
    .map(tag => JSON.parse(tag.text!))
    .find(schema => schema['@type'] === 'FAQPage')
  expect(jaHomeFaq?.mainEntity[0].name).toContain('無料')

  const zhTwHomeFaq = seoTags(getSeoPage('/zh-TW')!)
    .filter(tag => tag.name === 'script')
    .map(tag => JSON.parse(tag.text!))
    .find(schema => schema['@type'] === 'FAQPage')
  expect(zhTwHomeFaq?.mainEntity[0].name).toContain('免費')

  expect(seoTags(frHome).filter(tag => tag.name === 'script').length).toBeGreaterThanOrEqual(2)
})

it('keeps the localized YouTube guide distinct from tool pages and dates only actual updates', () => {
  const guide = getSeoPage('/download-youtube-video')!
  const general = getSeoPage('/youtube-video-downloader')!
  const mp4 = getSeoPage('/youtube-to-mp4')!
  for (const [language, url] of Object.entries(guide.alternates)) {
    const page = getSeoPage(url)!
    expect(page.lastModified).toBe('2026-12-31')
    expect(page.title).not.toBe(getSeoPage(general.alternates[language as keyof typeof general.alternates]!)?.title)
    expect(page.title).not.toBe(getSeoPage(mp4.alternates[language as keyof typeof mp4.alternates]!)?.title)
    expect(landingPages[page.platform!].faqs.length).toBeGreaterThanOrEqual(5)
  }
  expect(getSeoPage('/privacy')?.lastModified).toBeUndefined()
  expect(getSeoPage('/download')?.lastModified).toBe('2026-12-31')
})
