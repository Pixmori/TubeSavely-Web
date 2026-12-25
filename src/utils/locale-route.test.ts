import { describe, expect, it } from 'vitest'
import { resolveLocaleSwitchPath } from './locale-route'

describe('resolveLocaleSwitchPath', () => {
  it('stays on non-SEO account routes instead of redirecting home', () => {
    for (const path of ['/login', '/register', '/profile', '/settings', '/download-history', '/credits-history']) {
      expect(resolveLocaleSwitchPath(path, 'en', 'zh-CN'), path).toBeUndefined()
      expect(resolveLocaleSwitchPath(path, 'en', 'es'), path).toBeUndefined()
    }
  })

  it('returns undefined when selecting the active locale', () => {
    expect(resolveLocaleSwitchPath('/', 'en', 'en')).toBeUndefined()
    expect(resolveLocaleSwitchPath('/zh-CN/youtube-to-mp3', 'zh-CN', 'zh-CN')).toBeUndefined()
  })

  it('switches SEO pages to their localized alternate or locale home fallback', () => {
    expect(resolveLocaleSwitchPath('/', 'en', 'zh-CN')).toBe('/zh-CN')
    expect(resolveLocaleSwitchPath('/youtube-to-mp3', 'en', 'es')).toBe('/es/youtube-to-mp3')
    expect(resolveLocaleSwitchPath('/youtube-to-mp3', 'en', 'fr')).toBe('/fr/youtube-to-mp3')
    expect(resolveLocaleSwitchPath('/youtube-video-downloader', 'en', 'zh-CN')).toBe('/youtube-shipin-xiazai')
    expect(resolveLocaleSwitchPath('/reddit-video-downloader', 'en', 'es')).toBe('/es/reddit-video-downloader')
    expect(resolveLocaleSwitchPath('/reddit-video-downloader', 'en', 'ja')).toBe('/ja/reddit-video-downloader')
    expect(resolveLocaleSwitchPath('/about', 'en', 'es')).toBe('/es/about')
    expect(resolveLocaleSwitchPath('/about', 'en', 'zh-TW')).toBe('/zh-TW/about')
  })
})
