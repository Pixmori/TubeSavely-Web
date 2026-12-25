import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'
import Home from '../views/Home.vue'
import { updateSeo } from '../utils/seo'
import { getSeoPage, seoPages, type SeoPage } from '@/seo/pages'
import { locale, loadLocale, localizedPath, routeLocale } from '@/i18n'
import { loadLandingPage } from '@/seo/landing/loader'

const publicViews = {
  'home': Home,
  'download': () => import('../views/Download.vue'),
  'about': () => import('../views/About.vue'),
  'contact': () => import('../views/Contact.vue'),
  'terms': () => import('../views/Terms.vue'),
  'privacy': () => import('../views/Privacy.vue'),
  'data-deletion': () => import('../views/DataDeletion.vue'),
  'platforms': () => import('../views/Platforms.vue'),
}

const platformLanding = () => import('../views/PlatformLanding.vue')

export function createAppRouter() {
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL),
    routes: [
      ...seoPages.map((page: SeoPage) => ({
        path: page.path,
        name: page.locale === 'en' ? page.name : `${page.name}-${page.locale}`,
        component: page.platform ? platformLanding : publicViews[page.name as keyof typeof publicViews],
        meta: { platform: page.platform },
      })),
      {
        path: '/login',
        name: 'login',
        component: () => import('../views/Login.vue'),
        meta: { guest: true }
      },
      {
        path: '/register',
        name: 'register',
        component: () => import('../views/Register.vue'),
        meta: { guest: true }
      },
      {
        path: '/profile',
        name: 'profile',
        component: () => import('../views/Profile.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/settings',
        name: 'settings',
        component: () => import('../views/Settings.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/credits-history',
        name: 'credits-history',
        component: () => import('../views/CreditsHistory.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: '/download-history',
        name: 'download-history',
        component: () => import('../views/VideoHistory.vue'),
        meta: {
          requiresAuth: true
        }
      },
      {
        path: '/payment/result',
        redirect: () => localizedPath('/'),
        meta: { requiresAuth: true }
      },
      {
        path: '/auth/oauth/:provider/callback',
        redirect: to => {
          const { provider } = to.params
          const { code, state, error } = to.query
          return {
            path: '/login',
            query: { code, state, error, oauth_provider: provider }
          }
        }
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('../views/NotFound.vue')
      }
    ],
    scrollBehavior(to, _, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash === '#client-downloads' && getSeoPage(to.path)?.alternates.en === '/') {
        return { el: to.hash, top: 80 }
      }
      return { top: 0 }
    }
  })

  router.beforeEach(async to => {
    const page = getSeoPage(to.path)
    const targetLocale = page?.locale ?? locale.value
    await Promise.all([
      loadLocale(targetLocale),
      page?.platform ? loadLandingPage(page.platform, page.locale) : Promise.resolve(),
    ])

    if (!to.meta.requiresAuth && !to.meta.guest) return
    const userStore = useUserStore()
    if (!import.meta.env.SSR && to.meta.requiresAuth && !userStore.isLoggedIn) {
      await userStore.ensureSessionRestored()
    }
    if (to.meta.requiresAuth && !userStore.isLoggedIn) {
      return { path: '/login', query: { redirect: to.fullPath } }
    }
    if (to.meta.guest && userStore.isLoggedIn) return localizedPath('/')
  })

  router.afterEach((to, _from, failure) => {
    if (failure) return
    const page = getSeoPage(to.path)
    if (!import.meta.env.SSR && !page && routeLocale.value) locale.value = routeLocale.value
    routeLocale.value = page?.locale
    if (!import.meta.env.SSR) updateSeo(page)
  })

  return router
}
