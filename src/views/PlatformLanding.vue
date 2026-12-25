<template>
  <div class="relative min-h-screen overflow-x-clip">
    <BackgroundEffect />
    <div class="relative flex flex-col items-center min-h-screen max-w-5xl mx-auto px-4 py-16">
      <Navigation />

      <main v-if="page" class="w-full mt-5 space-y-10">
        <nav :aria-label="t('Breadcrumb')" class="text-sm text-gray-500 dark:text-gray-400">
          <ol class="flex flex-wrap items-center gap-1.5">
            <li>
              <router-link :to="localizedPath('/')" class="hover:text-[#f32b2b] transition-colors">TubeSavely</router-link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <router-link :to="localizedPath('/platforms')" class="hover:text-[#f32b2b] transition-colors">{{ t('Supported Platforms') }}</router-link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" class="text-gray-800 dark:text-gray-200 font-medium">{{ page.heading }}</li>
          </ol>
        </nav>

        <section class="rounded-2xl border border-white/20 dark:border-gray-700/30 bg-white/60 dark:bg-gray-800/60 p-6 sm:p-8 lg:p-10 shadow-lg">
          <p class="text-sm font-semibold uppercase tracking-wider text-[#f32b2b] mb-3">{{ page.eyebrow ?? t('Free online video downloader') }}</p>
          <h1 class="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">{{ page.heading }}</h1>
          <p class="text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-300 max-w-3xl">{{ page.intro }}</p>

          <div class="mt-6">
            <VideoDownloader :show-terms="false" />
          </div>

          <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm text-gray-500 dark:text-gray-400">{{ page.signInNote ?? t('Free to use. Sign in is optional for parsing and downloading.') }}</p>
            <router-link :to="localizedPath('/platforms')" class="text-sm font-semibold text-[#f32b2b] hover:underline">
              {{ page.ctaSecondary ?? t('View supported platforms') }}
            </router-link>
          </div>
          <p v-if="page.relatedLinks?.length" class="mt-3 text-sm text-gray-500 dark:text-gray-400">
            {{ page.relatedHeading ?? t('Related guides') }}:
            <template v-for="(link, index) in page.relatedLinks" :key="link.to">
              <span v-if="index > 0" aria-hidden="true"> · </span>
              <router-link :to="localizedPath(link.to)" class="font-semibold text-[#f32b2b] hover:underline">{{ t(link.label) }}</router-link>
            </template>
          </p>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-3 gap-5" :aria-label="page.stepsHeading ?? t('How to download')">
          <article v-for="(step, index) in page.steps" :key="step.title" class="rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 p-6">
            <span class="text-sm font-bold text-[#f32b2b]">{{ t('Step {0}', index + 1) }}</span>
            <h2 class="mt-3 text-lg font-semibold text-gray-900 dark:text-white">{{ step.title }}</h2>
            <p class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{{ step.description }}</p>
          </article>
        </section>

        <section class="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 p-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">{{ page.benefitsTitle }}</h2>
          <p class="text-gray-600 dark:text-gray-300 leading-relaxed">{{ page.benefitsIntro }}</p>
          <ul class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
            <li v-for="benefit in page.benefits" :key="benefit" class="flex items-start gap-3 text-gray-700 dark:text-gray-200">
              <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#f32b2b]"></span>
              <span>{{ benefit }}</span>
            </li>
          </ul>
        </section>

        <section v-if="page.crossPlatform" class="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 p-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">{{ page.crossPlatform.heading }}</h2>
          <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
            <template v-for="(segment, index) in page.crossPlatform.segments" :key="index">
              <router-link v-if="segment.to && segment.label" :to="localizedPath(segment.to)" class="font-semibold text-[#f32b2b] hover:underline">{{ segment.label }}</router-link>
              <template v-else>{{ segment.text }}</template>
            </template>
          </p>
        </section>

        <section class="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 p-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">{{ page.faqHeading ?? t('Frequently asked questions') }}</h2>
          <div class="space-y-6">
            <article v-for="faq in page.faqs" :key="faq.question">
              <h3 class="font-semibold text-gray-900 dark:text-white">{{ faq.question }}</h3>
              <p class="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">{{ faq.answer }}</p>
            </article>
          </div>
        </section>

        <section class="rounded-2xl border border-[#f32b2b]/20 bg-[#f32b2b]/5 p-8">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ page.responsibilityTitle ?? t('Use TubeSavely responsibly') }}</h2>
          <p class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {{ page.responsibilityText ?? t('Only download content when you have the right to do so. Respect creators\' rights and each platform\'s terms. Availability depends on the source platform, privacy settings, region, and access restrictions.') }}
          </p>
        </section>
      </main>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { localizedPath, t } from '@/i18n'
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getLoadedLandingPage, loadLandingPage } from '@/seo/landing/loader'
import type { SeoPage } from '@/seo/pages'
import { getSeoPage } from '@/seo/pages'
import Navigation from '../components/layout/Navigation.vue'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import Footer from '../components/layout/Footer.vue'
import VideoDownloader from '../components/video/VideoDownloader.vue'

const route = useRoute()
const platformKey = computed(() => String(route.meta.platform))
const page = computed(() => getLoadedLandingPage(platformKey.value))

watch(
  [platformKey, () => route.path],
  ([key, path]) => {
    if (!key || getLoadedLandingPage(key)) return
    const seoPage: SeoPage | undefined = getSeoPage(path)
    void loadLandingPage(key, seoPage?.locale ?? 'en')
  },
  { immediate: true },
)
</script>
