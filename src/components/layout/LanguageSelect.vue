<template>
  <div ref="menuRef" class="relative inline-block text-left">
    <button
      type="button"
      :aria-label="t('Language')"
      :aria-expanded="isOpen"
      aria-haspopup="menu"
      class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-100/70 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#f32b2b]/25 dark:text-gray-300 dark:hover:bg-gray-800/70 dark:hover:text-white cursor-pointer"
      @click="isOpen = !isOpen"
    >
      <Icon icon="ri:global-line" class="h-4 w-4 opacity-75" />
      <span>{{ currentShortLabel }}</span>
      <Icon
        :icon="isOpen ? 'ri:arrow-up-s-line' : 'ri:arrow-down-s-line'"
        class="h-3.5 w-3.5 opacity-50 transition-transform"
      />
    </button>

    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="transform scale-95 opacity-0 -translate-y-1"
      enter-to-class="transform scale-100 opacity-100 translate-y-0"
      leave-active-class="transition duration-100 ease-in"
      leave-from-class="transform scale-100 opacity-100 translate-y-0"
      leave-to-class="transform scale-95 opacity-0 -translate-y-1"
    >
      <div
        v-if="isOpen"
        role="menu"
        class="absolute right-0 z-50 mt-1.5 w-32 origin-top-right rounded-lg border border-gray-200/70 bg-white/95 p-1 shadow-lg backdrop-blur-xl focus:outline-none dark:border-gray-700/60 dark:bg-gray-900/95"
      >
        <template v-for="option in languageOptions" :key="option.value">
          <RouterLink
            v-if="alternatePathFor(option.value)"
            role="menuitem"
            :to="{ path: alternatePathFor(option.value)!, query: route.query, hash: route.hash }"
            :lang="option.value"
            :hreflang="option.value"
            :class="itemClass(option.value)"
            @click="selectLanguage(option.value)"
          >
            <span>{{ option.label }}</span>
            <Icon v-if="locale === option.value" icon="ri:check-line" class="h-3.5 w-3.5 text-[#f32b2b]" />
          </RouterLink>
          <button
            v-else
            type="button"
            role="menuitem"
            :lang="option.value"
            :class="itemClass(option.value)"
            @click="selectLanguage(option.value)"
          >
            <span>{{ option.label }}</span>
            <Icon v-if="locale === option.value" icon="ri:check-line" class="h-3.5 w-3.5 text-[#f32b2b]" />
          </button>
        </template>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import { locale, localeHomePath, t } from '@/i18n'
import { getSeoPage, type Locale } from '@/seo/pages'

const languageOptions: { value: Locale; label: string; shortLabel: string }[] = [
  { value: 'en', label: 'English', shortLabel: 'EN' },
  { value: 'zh-CN', label: '简体中文', shortLabel: '中文' },
  { value: 'es', label: 'Español', shortLabel: 'ES' },
]

const route = useRoute()
const isOpen = ref(false)
const menuRef = ref<HTMLElement | null>(null)

const currentShortLabel = computed(() => {
  return languageOptions.find(option => option.value === locale.value)?.shortLabel ?? 'EN'
})

const alternatePathFor = (targetLocale: Locale): string | undefined => {
  if (targetLocale === locale.value) return undefined
  // Pages without a version in the target locale land on that locale's
  // home page instead of a 404 or a language-only switch.
  return getSeoPage(route.path)?.alternates[targetLocale] ?? localeHomePath(targetLocale)
}

const selectLanguage = (targetLocale: Locale) => {
  locale.value = targetLocale
  isOpen.value = false
}

const itemClass = (targetLocale: Locale) => [
  'flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs transition-colors cursor-pointer',
  locale.value === targetLocale
    ? 'bg-[#f32b2b]/10 font-medium text-[#f32b2b]'
    : 'text-gray-700 hover:bg-gray-100/80 hover:text-gray-900 dark:text-gray-200 dark:hover:bg-gray-800/80 dark:hover:text-white',
]

const handleClickOutside = (event: MouseEvent) => {
  if (menuRef.value && !menuRef.value.contains(event.target as Node)) {
    isOpen.value = false
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    isOpen.value = false
  }
}

watch(() => route.fullPath, () => {
  isOpen.value = false
})

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
})
</script>
