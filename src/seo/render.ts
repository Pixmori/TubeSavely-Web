import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createPinia } from 'pinia'
import { RouterView } from 'vue-router'
import { loadLocale, locale } from '@/i18n'
import { createAppRouter } from '@/router'
import { loadLandingPage } from '@/seo/landing/loader'
import { getSeoPage } from '@/seo/pages'

export async function renderPage(path: string) {
  const page = getSeoPage(path)
  if (page) {
    await Promise.all([
      loadLocale(page.locale),
      page.platform ? loadLandingPage(page.platform, page.locale) : Promise.resolve(),
    ])
  }
  const router = createAppRouter()
  const app = createSSRApp(RouterView)
  app.use(createPinia())
  app.use(router)
  await router.push(path)
  await router.isReady()
  if (!page) locale.value = 'en'
  return renderToString(app)
}

export { seoTags } from './head'
export { getIndexAlternates, seoPages, siteOrigin } from './pages'
