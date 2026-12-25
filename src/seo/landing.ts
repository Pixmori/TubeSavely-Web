import { enLandingPages } from './landing/en'
import { zhCNLandingPages } from './landing/zh-CN'
import { zhTWLandingPages } from './landing/zh-TW'
import { esLandingPages } from './landing/es'
import { frLandingPages } from './landing/fr'
import { jaLandingPages } from './landing/ja'
import type { PlatformPage } from './landing/types'

export { homeFaqs, downloadFaqs } from './faqs'
export type { PlatformPage }

// Full aggregator used only by build-time SSR metadata generation (src/seo/head.ts)
// and unit tests (src/seo/seo.test.ts). Browser runtime code must use
// src/seo/landing/loader.ts and src/seo/faqs.ts instead.
export const landingPages: Record<string, PlatformPage> = {
  ...enLandingPages,
  ...zhCNLandingPages,
  ...zhTWLandingPages,
  ...esLandingPages,
  ...frLandingPages,
  ...jaLandingPages,
}
