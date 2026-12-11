import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createPinia } from 'pinia'
import { RouterView } from 'vue-router'
import { locale } from '@/i18n'
import { createAppRouter } from '@/router'
import { getSeoPage } from '@/seo/pages'

export async function renderPage(path: string) {
  const router = createAppRouter()
  const app = createSSRApp(RouterView)
  app.use(createPinia())
  app.use(router)
  await router.push(path)
  if (!getSeoPage(path)) locale.value = 'en'
  return renderToString(app)
}

export { seoTags } from './head'
export { getIndexAlternates, seoPages, siteOrigin } from './pages'
