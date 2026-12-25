import { getLoadedCatalog, locale } from '@/i18n'
import { getLoadedLandingPage } from '@/seo/landing/loader'
import { buildSeoTags } from '@/seo/tags'
import type { SeoPage } from '@/seo/pages'

export function updateSeo(page?: SeoPage) {
  document.documentElement.lang = page?.locale ?? locale.value
  document.head.querySelectorAll('title, [data-seo]').forEach(element => element.remove())
  for (const { name, attributes, text } of buildSeoTags(page, {
    catalog: getLoadedCatalog(page?.locale),
    landingPage: page?.platform ? getLoadedLandingPage(page.platform) : undefined,
  })) {
    const element = document.createElement(name)
    element.setAttribute('data-seo', '')
    for (const [key, value] of Object.entries(attributes ?? {})) {
      element.setAttribute(key, value)
    }
    if (text) element.textContent = text
    document.head.appendChild(element)
  }
}
