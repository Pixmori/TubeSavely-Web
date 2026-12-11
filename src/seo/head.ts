import zhCN from '@/i18n/zh-CN'
import { downloadFaqs, homeFaqs, landingPages } from '@/seo/landing'
import { getIndexAlternates, siteOrigin, type SeoPage } from '@/seo/pages'

const zhMessages: Readonly<Partial<Record<string, string>>> = zhCN
const releasesLatestUrl = 'https://github.com/Pixmori/TubeSavely/releases/latest'

function localizeFaqs(faqs: { question: string; answer: string }[], locale: SeoPage['locale']) {
  if (locale !== 'zh-CN') return faqs
  return faqs.map(({ question, answer }) => ({
    question: zhMessages[question] ?? question,
    answer: zhMessages[answer] ?? answer,
  }))
}

function createClientSchemas(description: string, downloadPageUrl: string, locale: SeoPage['locale']) {
  const featureList = locale === 'zh-CN'
    ? ['视频下载', '视频压缩', '视频格式转换']
    : ['Video Downloading', 'Video Compression', 'Video Format Conversion']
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

export function seoTags(page?: SeoPage, options?: { title?: string }): SeoTag[] {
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
    { name: 'meta', attributes: { property: 'og:locale', content: page.locale === 'zh-CN' ? 'zh_CN' : 'en_US' } },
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
  const alternateLocale = page.locale === 'zh-CN' ? 'en' : 'zh-CN'
  if (indexAlternates[alternateLocale]) {
    tags.push({
      name: 'meta',
      attributes: {
        property: 'og:locale:alternate',
        content: alternateLocale === 'zh-CN' ? 'zh_CN' : 'en_US',
      },
    })
  }

  for (const [locale, path] of Object.entries(indexAlternates)) {
    tags.push({ name: 'link', attributes: {
      rel: 'alternate',
      hreflang: locale,
      href: new URL(path, siteOrigin).href,
    } })
  }

  if (page.platform) {
    tags.push({
      name: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify(createFaqSchema(landingPages[page.platform].faqs)),
    })

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(page.locale === 'zh-CN' ? '/zh-CN' : '/', siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: page.locale === 'zh-CN' ? '支持的平台' : 'Supported Platforms', item: new URL(page.locale === 'zh-CN' ? '/zh-CN/platforms' : '/platforms', siteOrigin).href },
        { '@type': 'ListItem', position: 3, name: landingPages[page.platform].heading, item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
  } else if (page.name === 'home') {
    const downloadUrl = new URL(page.locale === 'zh-CN' ? '/zh-CN/download' : '/download', siteOrigin).href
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
      text: JSON.stringify(createFaqSchema(localizeFaqs(homeFaqs, page.locale))),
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
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(page.locale === 'zh-CN' ? '/zh-CN' : '/', siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: page.locale === 'zh-CN' ? '下载客户端' : 'Download App', item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
    tags.push({
      name: 'script',
      attributes: { type: 'application/ld+json' },
      text: JSON.stringify(createFaqSchema(localizeFaqs(downloadFaqs, page.locale))),
    })
  } else if (page.name === 'platforms') {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(page.locale === 'zh-CN' ? '/zh-CN' : '/', siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: page.locale === 'zh-CN' ? '支持的平台' : 'Supported Platforms', item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
  }
  return tags
}
