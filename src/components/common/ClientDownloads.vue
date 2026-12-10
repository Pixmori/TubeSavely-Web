<template>
  <section id="client-downloads" aria-labelledby="client-downloads-title"
    class="mt-10 rounded-2xl border border-white/20 bg-white/40 p-6 backdrop-blur-xl dark:border-gray-700/30 dark:bg-gray-800/40 lg:p-8">
    <div class="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 id="client-downloads-title" class="text-xl font-bold text-gray-800 dark:text-white">
          {{ t('Download TubeSavely') }}
        </h2>
        <p class="mt-1 text-sm text-gray-600 dark:text-gray-300">
          {{ t('Get native mobile and desktop builds for Android, iOS, Windows, macOS, and Linux to download, compress, and convert videos.') }}
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-3 text-sm font-medium">
        <router-link v-if="showGuideLink" :to="localizedPath('/download')"
          class="text-gray-700 hover:text-[#f32b2b] hover:underline dark:text-gray-200">
          {{ t('Download guide') }}
        </router-link>
        <a :href="releasesUrl" target="_blank" rel="noopener noreferrer"
          class="text-red-700 hover:underline dark:text-red-300">
          {{ t('All releases on GitHub') }}
        </a>
      </div>
    </div>
    <div class="grid gap-4 sm:grid-cols-2">
      <div v-for="group in groups" :key="group.title"
        class="rounded-xl border border-gray-200/60 bg-white/50 p-4 dark:border-gray-700/40 dark:bg-gray-900/40">
        <h3 class="mb-2 flex items-center gap-2 font-semibold text-gray-800 dark:text-white">
          <Icon :icon="group.icon" aria-hidden="true" class="size-5 text-[#f32b2b]" />
          {{ t(group.title) }}
        </h3>
        <ul class="space-y-1">
          <li v-for="asset in group.assets" :key="asset.file">
            <a :href="`${releasesUrl}/latest/download/${asset.file}`"
              class="flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-red-500/10 dark:text-gray-200">
              <span class="flex items-center gap-2">
                <Icon :icon="asset.icon" aria-hidden="true" class="size-4 shrink-0 text-gray-500 dark:text-gray-400" />
                <span>{{ t(asset.label) }}</span>
              </span>
              <Icon icon="ri:download-line" aria-hidden="true" class="size-4 shrink-0 text-[#f32b2b]" />
            </a>
            <p v-if="asset.note" class="px-3 text-xs text-gray-600 dark:text-gray-400">{{ t(asset.note) }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { t, localizedPath } from '@/i18n'

withDefaults(defineProps<{ showGuideLink?: boolean }>(), {
  showGuideLink: true,
})

const releasesUrl = 'https://github.com/Pixmori/TubeSavely/releases'

const groups = [
  {
    title: 'Mobile apps',
    icon: 'ri:smartphone-line',
    assets: [
      { label: 'Android · ARM64 APK', file: 'app-arm64-v8a-release.apk', icon: 'ri:android-line' },
      { label: 'Android · ARMv7 APK', file: 'app-armeabi-v7a-release.apk', icon: 'ri:android-line' },
      { label: 'iOS · unsigned build', file: 'TubeSavely-iOS-unsigned.ipa', icon: 'ri:apple-line', note: 'Requires signing before installation.' },
    ],
  },
  {
    title: 'Desktop apps',
    icon: 'ri:computer-line',
    assets: [
      { label: 'Windows · x64 EXE', file: 'TubeSavely-windows-x64-setup.exe', icon: 'ri:windows-line' },
      { label: 'macOS · DMG', file: 'TubeSavely-macOS.dmg', icon: 'ri:apple-line' },
      { label: 'Linux · x64 TAR.GZ', file: 'TubeSavely-linux-x64.tar.gz', icon: 'ri:terminal-box-line' },
    ],
  },
]
</script>
