import { createApp, watchEffect } from 'vue'
import { createPinia } from 'pinia'
import { addCollection } from '@iconify/vue'
import riIcons from 'virtual:ri-icons'
import App from './App.vue'
import { createAppRouter } from './router'
import { loadLocale, locale } from './i18n'
import './assets/main.css'
import { inject } from '@vercel/analytics'

addCollection(riIcons)

const app = createApp(App)
const pinia = createPinia()
const router = createAppRouter()

app.use(pinia)
app.use(router)

watchEffect(() => {
  document.documentElement.lang = locale.value
})

inject()

Promise.all([loadLocale(locale.value), router.isReady()]).then(() => app.mount('#app'))
