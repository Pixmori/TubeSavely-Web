import es from '@/i18n/es'
import fr from '@/i18n/fr'
import ja from '@/i18n/ja'
import zhCN from '@/i18n/zh-CN'
import zhTW from '@/i18n/zh-TW'
import { landingPages } from '@/seo/landing'
import { buildSeoTags, type SeoTag } from '@/seo/tags'
import type { Locale, SeoPage } from '@/seo/pages'

const catalogs: Partial<Record<Locale, Readonly<Partial<Record<string, string>>>>> = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  es,
  fr,
  ja,
}

export type { SeoTag }

export function seoTags(page?: SeoPage, options?: { title?: string }): SeoTag[] {
  return buildSeoTags(page, {
    title: options?.title,
    catalog: page ? catalogs[page.locale] : undefined,
    landingPage: page?.platform ? landingPages[page.platform] : undefined,
  })
}
