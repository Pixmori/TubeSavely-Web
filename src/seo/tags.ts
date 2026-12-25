import { downloadFaqs, homeFaqs } from '@/seo/faqs'
import type { PlatformPage } from '@/seo/landing/types'
import { getIndexAlternates, getSeoPage, siteOrigin, type Locale, type SeoPage } from '@/seo/pages'

const ogLocales: Record<Locale, string> = {
  en: 'en_US',
  'zh-CN': 'zh_CN',
  es: 'es_ES',
  fr: 'fr_FR',
  ja: 'ja_JP',
  'zh-TW': 'zh_TW',
}

const breadcrumbNames: Partial<Record<Locale, { platforms: string, download: string }>> = {
  'zh-CN': { platforms: '支持的平台', download: '下载客户端' },
  'zh-TW': { platforms: '支援的平台', download: '下載應用程式' },
  es: { platforms: 'Plataformas compatibles', download: 'Descargar la app' },
  fr: { platforms: 'Plateformes compatibles', download: "Télécharger l'app" },
  ja: { platforms: '対応プラットフォーム', download: 'アプリをダウンロード' },
}

const releasesLatestUrl = 'https://github.com/Pixmori/TubeSavely/releases/latest'

function localizedSeoPath(englishPath: string, locale: Locale) {
  return getSeoPage(englishPath)?.alternates[locale] ?? englishPath
}

function localizeFaqs(
  faqs: { question: string; answer: string }[],
  catalog?: Readonly<Partial<Record<string, string>>>,
) {
  if (!catalog) return faqs
  return faqs.map(({ question, answer }) => ({
    question: catalog[question] ?? question,
    answer: catalog[answer] ?? answer,
  }))
}

const clientFeatureLists: Partial<Record<Locale, string[]>> = {
  'zh-CN': ['视频下载', '视频压缩', '视频格式转换'],
  'zh-TW': ['影片下載', '影片壓縮', '影片格式轉換'],
  es: ['Descarga de videos', 'Compresión de video', 'Conversión de formatos'],
  fr: ['Téléchargement de vidéos', 'Compression vidéo', 'Conversion de formats'],
  ja: ['動画ダウンロード', '動画圧縮', '形式変換'],
}

function createClientSchemas(description: string, downloadPageUrl: string, locale: SeoPage['locale']) {
  const featureList = clientFeatureLists[locale] ?? ['Video Downloading', 'Video Compression', 'Video Format Conversion']
  return [
    {
      '@type': 'SoftwareApplication',
      name: 'TubeSavely Desktop',
      operatingSystem: 'Windows, macOS, Linux',
      applicationCategory: 'MultimediaApplication',
      featureList,
      downloadUrl: releasesLatestUrl,
      installUrl: downloadPageUrl,
      description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'MobileApplication',
      name: 'TubeSavely Mobile',
      operatingSystem: 'Android, iOS',
      applicationCategory: 'MultimediaApplication',
      featureList,
      downloadUrl: releasesLatestUrl,
      installUrl: downloadPageUrl,
      description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ]
}

function createFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

export type SeoTag = {
  name: 'title' | 'meta' | 'link' | 'script'
  attributes?: Record<string, string>
  text?: string
}

export interface BuildSeoTagsOptions {
  title?: string
  catalog?: Readonly<Partial<Record<string, string>>>
  landingPage?: PlatformPage
}

export function buildSeoTags(page?: SeoPage, options?: BuildSeoTagsOptions): SeoTag[] {
  const title = page?.title ?? options?.title ?? 'TubeSavely'
  const tags: SeoTag[] = [
    { name: 'title', text: title },
    { name: 'meta', attributes: { name: 'robots', content: page && page.indexable !== false ? 'index, follow' : 'noindex, follow' } },
  ]
  if (!page) return tags

  const url = new URL(page.path, siteOrigin).href
  const ogImage = new URL('/og-image.png', siteOrigin).href
  tags.push(
    { name: 'meta', attributes: { name: 'description', content: page.description } },
    { name: 'meta', attributes: { property: 'og:site_name', content: 'TubeSavely' } },
    { name: 'meta', attributes: { property: 'og:title', content: title } },
    { name: 'meta', attributes: { property: 'og:description', content: page.description } },
    { name: 'meta', attributes: { property: 'og:type', content: 'website' } },
    { name: 'meta', attributes: { property: 'og:url', content: url } },
    { name: 'meta', attributes: { property: 'og:locale', content: ogLocales[page.locale] } },
    { name: 'meta', attributes: { property: 'og:image', content: ogImage } },
    { name: 'meta', attributes: { property: 'og:image:width', content: '1200' } },
    { name: 'meta', attributes: { property: 'og:image:height', content: '630' } },
    { name: 'meta', attributes: { property: 'og:image:alt', content: title } },
    { name: 'meta', attributes: { name: 'twitter:card', content: 'summary_large_image' } },
    { name: 'meta', attributes: { name: 'twitter:title', content: title } },
    { name: 'meta', attributes: { name: 'twitter:description', content: page.description } },
    { name: 'meta', attributes: { name: 'twitter:image', content: ogImage } },
    { name: 'link', attributes: { rel: 'canonical', href: url } },
  )

  const indexAlternates = getIndexAlternates(page)
  for (const locale of Object.keys(indexAlternates) as (Locale | 'x-default')[]) {
    if (locale === 'x-default' || locale === page.locale) continue
    tags.push({
      name: 'meta',
      attributes: { property: 'og:locale:alternate', content: ogLocales[locale] },
    })
  }

  for (const [locale, path] of Object.entries(indexAlternates)) {
    tags.push({ name: 'link', attributes: {
      rel: 'alternate',
      hreflang: locale,
      href: new URL(path, siteOrigin).href,
    } })
  }

  if (page.platform && options?.landingPage) {
    tags.push({
      name: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify(createFaqSchema(options.landingPage.faqs)),
    })

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(localizedSeoPath('/', page.locale), siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: breadcrumbNames[page.locale]?.platforms ?? 'Supported Platforms', item: new URL(localizedSeoPath('/platforms', page.locale), siteOrigin).href },
        { '@type': 'ListItem', position: 3, name: options.landingPage.heading, item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
  } else if (page.name === 'home') {
    const downloadUrl = new URL(localizedSeoPath('/download', page.locale), siteOrigin).href
    const appSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'TubeSavely',
          url: siteOrigin,
          logo: new URL('/logo.svg', siteOrigin).href,
          sameAs: ['https://github.com/Pixmori'],
        },
        {
          '@type': 'WebSite',
          name: 'TubeSavely',
          url: siteOrigin,
          inLanguage: page.locale,
        },
        {
          '@type': 'WebApplication',
          name: 'TubeSavely',
          url,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Any',
          description: page.description,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
        ...createClientSchemas(page.description, downloadUrl, page.locale),
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(appSchema) })
    tags.push({
      name: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify(createFaqSchema(localizeFaqs(homeFaqs, options?.catalog))),
    })
  } else if (page.name === 'download') {
    const appSchema = {
      '@context': 'https://schema.org',
      '@graph': createClientSchemas(page.description, url, page.locale),
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(appSchema) })
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(localizedSeoPath('/', page.locale), siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: breadcrumbNames[page.locale]?.download ?? 'Download App', item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
    tags.push({
      name: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify(createFaqSchema(localizeFaqs(downloadFaqs, options?.catalog))),
    })
  } else if (page.name === 'platforms') {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(localizedSeoPath('/', page.locale), siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: breadcrumbNames[page.locale]?.platforms ?? 'Supported Platforms', item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
  }
  return tags
}
