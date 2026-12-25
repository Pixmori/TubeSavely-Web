import { computed, reactive, ref, watch } from 'vue'
import { getSeoPage, type Locale } from '@/seo/pages'

const storageKey = 'tubesavely-locale'

type Catalog = Readonly<Partial<Record<string, string>>>

const localeLoaders: Partial<Record<Locale, () => Promise<{ default: Catalog }>>> = {
  'zh-CN': () => import('./zh-CN'),
  'zh-TW': () => import('./zh-TW'),
  es: () => import('./es'),
  fr: () => import('./fr'),
  ja: () => import('./ja'),
}

// Reactive map of lazily loaded UI message catalogs. English falls back to the source strings.
const loadedCatalogs = reactive<Partial<Record<Locale, Catalog>>>({})
const pendingLoads = new Map<Locale, Promise<void>>()

// Locales with a usable UI today; the selector offers exactly these.
export const uiLocales: Locale[] = ['en', 'zh-CN', 'zh-TW', 'es', 'fr', 'ja']

export async function loadLocale(target: Locale): Promise<void> {
  const loader = localeLoaders[target]
  if (!loader) return
  if (loadedCatalogs[target]) return

  const existing = pendingLoads.get(target)
  if (existing) return existing

  const promise = (async () => {
    const mod = await loader()
    loadedCatalogs[target] = mod.default
  })().finally(() => {
    pendingLoads.delete(target)
  })

  pendingLoads.set(target, promise)
  return promise
}

export function getLoadedCatalog(target?: Locale): Catalog | undefined {
  if (!target) return undefined
  return loadedCatalogs[target]
}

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

  const preferred = globalThis.navigator?.languages.find(language => /^(en|es|fr|ja|zh)(-|$)/i.test(language))
  if (preferred && /^zh-(tw|hk|mo|hant)(-|$)/i.test(preferred)) return 'zh-TW'
  if (preferred && /^zh(-|$)/i.test(preferred)) return 'zh-CN'
  if (preferred && /^es(-|$)/i.test(preferred)) return 'es'
  if (preferred && /^fr(-|$)/i.test(preferred)) return 'fr'
  if (preferred && /^ja(-|$)/i.test(preferred)) return 'ja'
  return 'en'
}

const preferredLocale = ref<Locale>(getInitialLocale())
export const routeLocale = ref<Locale>()

export const locale = computed({
  get: () => routeLocale.value ?? preferredLocale.value,
  set: (value: Locale) => {
    preferredLocale.value = value
    void loadLocale(value)
  },
})

export function localizedPath(path: string) {
  return getSeoPage(path)?.alternates[locale.value] ?? path
}

// Home path per locale, for language switching from pages that have no
// version in the target locale.
export function localeHomePath(target: Locale) {
  return getSeoPage('/')?.alternates[target] ?? '/'
}

void loadLocale(preferredLocale.value)

watch(preferredLocale, value => {
  void loadLocale(value)
  try {
    globalThis.localStorage?.setItem(storageKey, value)
  } catch {
    // Keep using the current language for this session.
  }
})

export function t(source: string | null | undefined, ...values: (string | number)[]): string {
  if (source == null) return ''

  const messages = loadedCatalogs[locale.value]
  const message = messages && Object.prototype.hasOwnProperty.call(messages, source)
    ? messages[source] ?? source
    : source

  return values.length ? message.replace(/\{(\d+)\}/g, (placeholder, index) => String(values[index] ?? placeholder)) : message
}
