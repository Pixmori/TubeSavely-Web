<template>
  <div class="relative min-h-screen overflow-x-clip">
    <BackgroundEffect />

    <div class="relative flex flex-col items-center min-h-screen max-w-4xl mx-auto px-4 py-16">
      <Navigation />

      <nav :aria-label="t('Breadcrumb')" class="w-full mt-5 text-sm text-gray-500 dark:text-gray-400">
        <ol class="flex flex-wrap items-center gap-1.5">
          <li>
            <router-link :to="localizedPath('/')" class="hover:text-[#f32b2b] transition-colors">TubeSavely</router-link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" class="text-gray-800 dark:text-gray-200 font-medium">{{ t('Download App') }}</li>
        </ol>
      </nav>

      <div class="w-full backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700/30 rounded-2xl p-6 sm:p-8 shadow-lg mt-4 space-y-10">
        <!-- Header -->
        <div class="flex flex-col gap-5 border-b border-gray-200/60 dark:border-gray-700/40 pb-8">
          <div class="flex items-start gap-4">
            <div class="hidden sm:flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f32b2b] to-[#ff4b4b] text-white shadow-md">
              <Icon icon="ri:download-cloud-2-line" aria-hidden="true" class="size-6" />
            </div>
            <div>
              <h1 class="text-3xl sm:text-4xl font-bold text-gray-800 dark:text-white mb-3">
                {{ t('Download TubeSavely App') }}
              </h1>
              <p class="text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {{ t('Install TubeSavely on Android, iOS, Windows, macOS, or Linux to download public videos, compress large files, and convert video formats—or use the online downloader in your browser.') }}
              </p>
            </div>
          </div>

          <div class="flex flex-wrap gap-2">
            <span v-for="badge in platformBadges" :key="badge.label"
              class="inline-flex items-center gap-1.5 rounded-full border border-gray-200/80 dark:border-gray-700/60 bg-white/60 dark:bg-gray-900/50 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-200">
              <Icon :icon="badge.icon" aria-hidden="true" class="size-3.5 text-[#f32b2b]" />
              {{ badge.label }}
            </span>
          </div>
          <a href="https://github.com/Pixmori/TubeSavely" target="_blank" rel="noopener noreferrer"
            class="inline-flex w-fit items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#f32b2b] hover:underline">
            <Icon icon="ri:github-line" aria-hidden="true" class="size-5" />
            TubeSavely — GitHub
          </a>
        </div>

        <!-- Download Cards -->
        <ClientDownloads :show-guide-link="false" class="!mt-0" />

        <!-- Core Features -->
        <section aria-labelledby="app-features-title">
          <h2 id="app-features-title" class="flex items-center gap-2 text-2xl font-semibold text-gray-800 dark:text-white mb-4">
            <Icon icon="ri:apps-2-line" aria-hidden="true" class="size-6 text-[#f32b2b]" />
            {{ t('What the TubeSavely App Includes') }}
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div v-for="feature in features" :key="feature.title"
              class="rounded-xl border border-gray-200/70 dark:border-gray-700/50 bg-white/60 dark:bg-gray-900/40 p-5 transition-colors hover:border-[#f32b2b]/40">
              <div class="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-[#f32b2b]/10 text-[#f32b2b]">
                <Icon :icon="feature.icon" aria-hidden="true" class="size-5" />
              </div>
              <h3 class="font-semibold text-gray-800 dark:text-white mb-1.5">{{ t(feature.title) }}</h3>
              <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {{ t(feature.description) }}
              </p>
            </div>
          </div>
        </section>

        <!-- Platform & Installation Notes -->
        <section aria-labelledby="install-notes-title">
          <h2 id="install-notes-title" class="flex items-center gap-2 text-2xl font-semibold text-gray-800 dark:text-white mb-4">
            <Icon icon="ri:install-line" aria-hidden="true" class="size-6 text-[#f32b2b]" />
            {{ t('Platform & Installation Notes') }}
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div v-for="note in installNotes" :key="note.title"
              class="flex items-start gap-3.5 rounded-xl border border-gray-200/70 dark:border-gray-700/50 bg-white/60 dark:bg-gray-900/40 p-5">
              <div class="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f32b2b]/10 text-[#f32b2b]">
                <Icon :icon="note.icon" aria-hidden="true" class="size-5" />
              </div>
              <div>
                <h3 class="font-semibold text-gray-800 dark:text-white mb-1">{{ t(note.title) }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {{ t(note.description) }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <!-- FAQ -->
        <section aria-labelledby="download-faq-title">
          <h2 id="download-faq-title" class="flex items-center gap-2 text-2xl font-semibold text-gray-800 dark:text-white mb-4">
            <Icon icon="ri:question-answer-line" aria-hidden="true" class="size-6 text-[#f32b2b]" />
            {{ t('Frequently asked questions') }}
          </h2>
          <div class="space-y-3">
            <div v-for="faq in downloadFaqs" :key="faq.question"
              class="rounded-xl border border-gray-200/70 dark:border-gray-700/50 bg-white/60 dark:bg-gray-900/40 p-4 sm:p-5">
              <h3 class="flex items-start gap-2.5 font-semibold text-gray-800 dark:text-white text-sm sm:text-base">
                <Icon icon="ri:question-line" aria-hidden="true" class="size-5 shrink-0 text-[#f32b2b] mt-0.5" />
                <span>{{ t(faq.question) }}</span>
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-300 mt-1.5 pl-7 leading-relaxed">{{ t(faq.answer) }}</p>
            </div>
          </div>
        </section>

        <!-- Bottom CTA -->
        <div class="flex flex-wrap items-center gap-3 border-t border-gray-200/60 dark:border-gray-700/40 pt-6">
          <router-link :to="localizedPath('/')" class="btn-primary inline-flex items-center gap-2">
            <Icon icon="ri:global-line" aria-hidden="true" class="size-4" />
            <span>{{ t('Open Online Downloader') }}</span>
          </router-link>
          <router-link :to="localizedPath('/platforms')"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
            <Icon icon="ri:play-list-2-line" aria-hidden="true" class="size-4" />
            <span>{{ t('Supported Platforms') }}</span>
          </router-link>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { t, localizedPath } from '@/i18n'
import { downloadFaqs } from '@/seo/faqs'
import Navigation from '../components/layout/Navigation.vue'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import Footer from '../components/layout/Footer.vue'
import ClientDownloads from '../components/common/ClientDownloads.vue'

const platformBadges = [
  { label: 'Android APK', icon: 'ri:android-line' },
  { label: 'iOS IPA', icon: 'ri:apple-line' },
  { label: 'Windows', icon: 'ri:windows-line' },
  { label: 'macOS', icon: 'ri:apple-line' },
  { label: 'Linux', icon: 'ri:terminal-box-line' },
]

const features = [
  {
    title: 'Video Downloader',
    icon: 'ri:download-cloud-2-line',
    description: 'Save public videos from supported platforms in available MP4, HD/4K, or audio-only formats.',
  },
  {
    title: 'Video Compression',
    icon: 'ri:equalizer-line',
    description: 'Compress large videos to reduce file size for easier sharing and storage while keeping clear playback quality.',
  },
  {
    title: 'Format Conversion',
    icon: 'ri:repeat-line',
    description: 'Convert videos between common container and audio formats to match your phone, tablet, or desktop player.',
  },
]

const installNotes = [
  {
    title: 'Android (ARM64 & ARMv7 APK)',
    icon: 'ri:android-line',
    description: 'Use ARM64 (arm64-v8a) for modern Android devices, or ARMv7 (armeabi-v7a) for older 32-bit devices. Allow installation from your browser when prompted.',
  },
  {
    title: 'iOS (Unsigned IPA)',
    icon: 'ri:apple-line',
    description: 'The iOS build is distributed as an unsigned IPA. Sign it with your own certificate or sideloading tool before installing on iPhone or iPad.',
  },
  {
    title: 'Desktop (Windows, macOS & Linux)',
    icon: 'ri:computer-line',
    description: 'Download the Windows x64 installer (.exe), macOS disk image (.dmg), or Linux x64 archive (.tar.gz) from the latest GitHub Release.',
  },
  {
    title: 'Prefer No Installation?',
    icon: 'ri:global-line',
    description: 'You can also parse and download public videos from YouTube, TikTok, and Instagram directly in your browser without installing anything.',
  },
]
</script>
