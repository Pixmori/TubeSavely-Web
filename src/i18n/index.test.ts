import { afterEach, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetModules()
})

it('uses the browser language and persists a manual switch', async () => {
  const setItem = vi.fn()
  vi.stubGlobal('localStorage', { getItem: () => null, setItem })
  vi.stubGlobal('navigator', { languages: ['fr-FR', 'zh-TW', 'en-US'] })

  const { loadLocale, locale, t } = await import('./index')
  await loadLocale(locale.value)
  expect(locale.value).toBe('fr')
  expect(t('Download {0}', '1080p')).toContain('1080p')
  expect(t('Download {0}', '1080p')).not.toBe('Download 1080p')
  expect(t('Untranslated server response')).toBe('Untranslated server response')

  locale.value = 'en'
  await nextTick()
  expect(t('Download {0}', '1080p')).toBe('Download 1080p')
  expect(setItem).toHaveBeenCalledWith('tubesavely-locale', 'en')
})

it('detects zh-TW, zh-CN, ja, es, and falls back to en', async () => {
  const cases: Array<[string[], string]> = [
    [['zh-TW', 'en-US'], 'zh-TW'],
    [['zh-HK', 'en-US'], 'zh-TW'],
    [['zh-Hant', 'en-US'], 'zh-TW'],
    [['zh-CN', 'en-US'], 'zh-CN'],
    [['ja-JP', 'en-US'], 'ja'],
    [['es-MX', 'en-US'], 'es'],
    [['de-DE', 'en-US'], 'en'],
  ]
  for (const [languages, expected] of cases) {
    vi.resetModules()
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: vi.fn() })
    vi.stubGlobal('navigator', { languages })
    const { locale } = await import('./index')
    expect(locale.value, languages.join(',')).toBe(expected)
  }
})

it('prioritizes a saved language over the browser language', async () => {
  vi.stubGlobal('localStorage', { getItem: () => 'zh-CN' })
  vi.stubGlobal('navigator', { languages: ['en-US'] })

  const { loadLocale, locale, t } = await import('./index')
  await loadLocale(locale.value)
  expect(locale.value).toBe('zh-CN')
  expect(t('Log out')).toBe('Log out')
})

it('keeps all non-English catalogs in exact key and placeholder parity', async () => {
  const [
    { default: zhCN },
    { default: zhTW },
    { default: es },
    { default: fr },
    { default: ja },
  ] = await Promise.all([
    import('./zh-CN'),
    import('./zh-TW'),
    import('./es'),
    import('./fr'),
    import('./ja'),
  ])

  const baseKeys = Object.keys(zhCN).sort()
  const extractPlaceholders = (text: string) => [...text.matchAll(/\{\d+\}/g)].map(m => m[0]).sort()

  for (const [name, dict] of [
    ['zh-CN', zhCN],
    ['zh-TW', zhTW],
    ['es', es],
    ['fr', fr],
    ['ja', ja],
  ] as const) {
    expect(Object.keys(dict).sort(), `${name} keys`).toEqual(baseKeys)
    for (const [key, value] of Object.entries(dict)) {
      expect(extractPlaceholders(String(value)), `${name}: ${key}`).toEqual(extractPlaceholders(key))
    }
  }
})
