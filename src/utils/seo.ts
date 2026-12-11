import { locale } from '@/i18n'
import { seoTags } from '@/seo/head'
import type { SeoPage } from '@/seo/pages'

export function updateSeo(page?: SeoPage) {
  document.documentElement.lang = page?.locale ?? locale.value
  document.head.querySelectorAll('title, [data-seo]').forEach(element => element.remove())
  for (const { name, attributes, text } of seoTags(page)) {
    const element = document.createElement(name)
    element.setAttribute('data-seo', '')
    for (const [key, value] of Object.entries(attributes ?? {})) {
      element.setAttribute(key, value)
    }
    if (text) element.textContent = text
    document.head.appendChild(element)
  }
}
