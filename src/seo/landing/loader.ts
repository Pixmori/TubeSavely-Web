import { reactive } from 'vue'
import type { Locale } from '@/seo/pages'
import type { PlatformPage } from './types'

const loadedPages = reactive<Record<string, PlatformPage>>({})
const localeLoads = new Map<Locale, Promise<void>>()

export async function loadLandingLocale(locale: Locale): Promise<void> {
  const existing = localeLoads.get(locale)
  if (existing) return existing

  const promise = (async () => {
    let pages: Record<string, PlatformPage>
    if (locale === 'zh-CN') {
      pages = (await import('./zh-CN')).zhCNLandingPages
    } else if (locale === 'zh-TW') {
      pages = (await import('./zh-TW')).zhTWLandingPages
    } else if (locale === 'es') {
      pages = (await import('./es')).esLandingPages
    } else if (locale === 'fr') {
      pages = (await import('./fr')).frLandingPages
    } else if (locale === 'ja') {
      pages = (await import('./ja')).jaLandingPages
    } else {
      pages = (await import('./en')).enLandingPages
    }
    Object.assign(loadedPages, pages)
  })().catch(err => {
    localeLoads.delete(locale)
    throw err
  })

  localeLoads.set(locale, promise)
  return promise
}

export async function loadLandingPage(platform: string, locale: Locale): Promise<PlatformPage | undefined> {
  if (loadedPages[platform]) return loadedPages[platform]
  await loadLandingLocale(locale)
  return loadedPages[platform]
}

export function getLoadedLandingPage(platform: string): PlatformPage | undefined {
  return loadedPages[platform]
}
