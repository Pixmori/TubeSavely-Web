<template>
  <div class="relative min-h-screen overflow-x-clip bg-white dark:bg-gray-900">
    <BackgroundEffect />

    <div class="relative flex flex-col items-center min-h-screen max-w-4xl mx-auto px-4 py-16">
      <Navigation />

      <div
        class="w-full backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700/30 rounded-2xl p-8 shadow-lg mt-5">
        <div class="flex items-center justify-between mb-6">
          <h1 class="text-2xl font-bold text-gray-800 dark:text-white">{{ t('Credits History') }}</h1>
        </div>

        <!-- Credits Summary -->
        <div
          class="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6 rounded-xl border border-white/20 dark:border-gray-700/30 backdrop-blur-sm mb-8">
          <div class="flex items-end space-x-2">
            <span class="text-3xl font-bold text-[#f32b2b]">{{ userStore.localUser?.credits || 0 }}</span>
            <span class="text-2xl text-gray-500 dark:text-gray-400 mb-1">{{ t('credits available') }}</span>
          </div>
        </div>

        <!-- History List -->
        <div class="space-y-4">
          <template v-if="isLoading">
            <SkeletonLoader v-for="n in 5" :key="n" />
          </template>
          <template v-else>
            <div v-for="credit in paging.records" :key="credit.id"
              class="flex items-center justify-between p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg border border-white/10 dark:border-gray-600/30">
              <div class="flex items-center space-x-4">
                <div class="w-10 h-10 rounded-lg bg-[#f32b2b]/10 flex items-center justify-center flex-shrink-0">
                  <Icon :icon="credit.credits >= 0 ? 'ri:add-line' : 'ri:subtract-line'" :class="[
                    'w-5 h-5',
                    credit.credits >= 0 ? 'text-green-500' : 'text-[#f32b2b]'
                  ]" />
                </div>
                <div>
                  <p class="text-gray-800 dark:text-white font-medium">{{ t(credit.action) }}</p>
                  <p class="text-gray-800 dark:text-white text-sm">{{ t(credit.description) }}</p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ formatDate(credit.created_at) }}</p>
                </div>
              </div>
              <div class="text-right">
                <p :class="[
                  'text-lg font-semibold',
                  credit.credits >= 0 ? 'text-green-600' : 'text-[#f32b2b]'
                ]">
                  {{ credit.credits >= 0 ? '+' : '' }}{{ credit.credits }}
                </p>
                <p class="text-sm text-gray-500 whitespace-nowrap">{{ t('Balance:') }} {{ userStore.getCredits() }}</p>
              </div>
            </div>
          </template>

          <!-- Pagination -->
          <div v-if="paging.records.length > 0" class="mt-6 flex items-center justify-between">
            <p class="text-sm text-gray-500 dark:text-gray-400">
              {{ t('Showing {0}-{1} of {2} credits', rangeStart, rangeEnd, paging.total) }}
            </p>
            <div class="flex items-center space-x-2">
              <button @click="loadPage(currentPage - 1)" :aria-label="t('Previous page')" :disabled="currentPage === 1"
                class="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all disabled:opacity-50">
                <Icon icon="ri:arrow-left-s-line" class="w-5 h-5" />
              </button>
              <span class="text-sm text-gray-600 dark:text-gray-400">{{ t('Page {0}', currentPage) }}</span>
              <button @click="loadPage(currentPage + 1)" :aria-label="t('Next page')" :disabled="paging.current >= paging.pages"
                class="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all disabled:opacity-50">
                <Icon icon="ri:arrow-right-s-line" class="w-5 h-5" />
              </button>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="!paging?.total&&!isLoading" class="text-center py-8">
            <!-- <p class="text-gray-500 dark:text-gray-400">No credits transactions yet</p> -->
            <Icon icon="ri:inbox-line" class="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p class="text-gray-500 dark:text-gray-400 text-lg">{{ t('No credits transactions yet') }}</p>
            <p class="text-gray-400 dark:text-gray-500 text-sm mt-2">
              {{ t('Your credits history will appear here') }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { locale, t } from '@/i18n'
import { ref, computed, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import Navigation from '../components/layout/Navigation.vue'
import Footer from '../components/layout/Footer.vue'
import { useUserStore } from '@/stores/user'
import { useToastStore } from '@/stores/toast'
import type { CreditBase } from '@/types/credits'
import type { Paging } from '@/types/paging'
import SkeletonLoader from '../components/ui/SkeletonLoader.vue'
const userStore = useUserStore()
const toastStore = useToastStore()
const currentPage = ref(1)
const pageSize = 5
const paging = ref<Paging<CreditBase>>({
  current: 1,
  records: [],
  total: 0,
  size: pageSize,
  pages: 0
})

const rangeStart = computed(() => paging.value.total === 0 ? 0 : (paging.value.current - 1) * pageSize + 1)
const rangeEnd = computed(() => Math.min(paging.value.current * pageSize, paging.value.total))

const isLoading = ref(true)
const loadPage = async (page: number) => {
  try {
    isLoading.value = true
    const result = await userStore.getCreditHistory(page, pageSize)
    if (result) {
      paging.value = result
      currentPage.value = page
    }
  } catch (error) {
    toastStore.showToast('Failed to load credits history', 'error')
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadPage(currentPage.value)
})

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString(locale.value, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
