import { computed, ref, watch } from 'vue'
import { getSeoPage, type Locale } from '@/seo/pages'
import es from './es'
import zhCN from './zh-CN'

const storageKey = 'tubesavely-locale'

// UI message catalogs by locale. Locales without a catalog (fr, ja, zh-TW
// until phase 2) fall back to the English source strings.
const catalogs: Partial<Record<Locale, Readonly<Partial<Record<string, string>>>>> = {
  'zh-CN': zhCN,
  es,
}

// Locales with a usable UI today; the selector offers exactly these.
export const uiLocales: Locale[] = ['en', 'zh-CN', 'es']

function isUiLocale(value: string | null | undefined): value is Locale {
  return value != null && (uiLocales as string[]).includes(value)
}

function getInitialLocale(): Locale {
  try {
    const saved = globalThis.localStorage?.getItem(storageKey)
    if (isUiLocale(saved)) return saved
  } catch {
    // The selector still works when the browser blocks storage.
  }

  const preferred = globalThis.navigator?.languages.find(language => /^(en|es|zh)(-|$)/i.test(language))
  if (preferred && /^zh(-|$)/i.test(preferred)) return 'zh-CN'
  if (preferred && /^es(-|$)/i.test(preferred)) return 'es'
  return 'en'
}

const preferredLocale = ref<Locale>(getInitialLocale())
export const routeLocale = ref<Locale>()

export const locale = computed({
  get: () => routeLocale.value ?? preferredLocale.value,
  set: (value: Locale) => { preferredLocale.value = value },
})

export function localizedPath(path: string) {
  return getSeoPage(path)?.alternates[locale.value] ?? path
}

// Home path per locale, for language switching from pages that have no
// version in the target locale.
export function localeHomePath(target: Locale) {
  return getSeoPage('/')?.alternates[target] ?? '/'
}

watch(preferredLocale, value => {
  try {
    globalThis.localStorage?.setItem(storageKey, value)
  } catch {
    // Keep using the current language for this session.
  }
})

export function t(source: string | null | undefined, ...values: (string | number)[]): string {
  if (source == null) return ''

  const messages = catalogs[locale.value]
  const message = messages && Object.prototype.hasOwnProperty.call(messages, source)
    ? messages[source] ?? source
    : source

  return values.length ? message.replace(/\{(\d+)\}/g, (placeholder, index) => String(values[index] ?? placeholder)) : message
}
