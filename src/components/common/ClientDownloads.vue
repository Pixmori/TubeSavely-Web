<template>
  <section id="client-downloads" aria-labelledby="client-downloads-title"
    class="mt-10 rounded-2xl border border-white/20 bg-white/40 p-6 backdrop-blur-xl dark:border-gray-700/30 dark:bg-gray-800/40 lg:p-8">
    <div class="mb-5 flex flex-wrap items-center justify-between gap-2">
      <h2 id="client-downloads-title" class="text-xl font-bold text-gray-800 dark:text-white">
        {{ t('Download TubeSavely') }}
      </h2>
      <a :href="releasesUrl" target="_blank" rel="noopener noreferrer"
        class="text-sm font-medium text-red-700 hover:underline dark:text-red-300">
        {{ t('All releases on GitHub') }}
      </a>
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
              {{ t(asset.label) }}
              <Icon icon="ri:download-line" aria-hidden="true" class="size-4 shrink-0" />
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
import { t } from '@/i18n'

const releasesUrl = 'https://github.com/Pixmori/TubeSavely/releases'

const groups = [
  {
    title: 'Mobile apps',
    icon: 'ri:smartphone-line',
    assets: [
      { label: 'Android · ARM64 APK', file: 'app-arm64-v8a-release.apk' },
      { label: 'Android · ARMv7 APK', file: 'app-armeabi-v7a-release.apk' },
      { label: 'iOS · unsigned build', file: 'TubeSavely-iOS-unsigned.ipa', note: 'Requires signing before installation.' },
    ],
  },
  {
    title: 'Desktop apps',
    icon: 'ri:computer-line',
    assets: [
      { label: 'Windows · x64 EXE', file: 'TubeSavely-windows-x64-setup.exe' },
      { label: 'macOS · DMG', file: 'TubeSavely-macOS.dmg' },
      { label: 'Linux · x64 TAR.GZ', file: 'TubeSavely-linux-x64.tar.gz' },
    ],
  },
]
</script>
