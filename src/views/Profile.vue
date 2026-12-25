<template>
  <div class="relative min-h-screen overflow-x-clip bg-white dark:bg-gray-900">
    <BackgroundEffect />

    <div class="relative flex flex-col items-center min-h-screen max-w-4xl mx-auto px-4 py-16">
      <Navigation />

      <div
        class="w-full backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700/30 rounded-2xl p-8 shadow-lg mt-5">
        <!-- Profile Header -->
        <div class="flex items-center space-x-6 mb-8">
          <UserAvatar :username="userStore.localUser?.username || ''" :avatar="userStore.localUser?.avatar || ''"
            size="md" class="w-20 h-20" />
          <div class="flex-1">
            <div class="flex items-center justify-between">
              <div>
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white">{{ userStore.localUser?.username }}</h1>
                <p class="text-gray-600 dark:text-gray-300">{{ userStore.localUser?.email }}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">{{ t('Member since') }} {{
                  formatDate(userStore.localUser?.created_at) }}</p>
              </div>
              <button @click="openEditProfile" class="btn-secondary">
                <!-- Edit Profile -->
                {{ t('Change Password') }}
              </button>
            </div>
          </div>
        </div>

        <!-- Free plan notice -->
        <div class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-white/20 dark:border-gray-700/30 backdrop-blur-sm mb-8">
          <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">{{ t('Free downloads') }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-300">{{ t('Video parsing and downloads are free. Sign in to keep your extraction history synced to your account.') }}</p>
        </div>

        <!-- Profile Stats -->
        <!-- <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div
            class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-white/20 dark:border-gray-700/30 backdrop-blur-sm">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">Downloads</h3>
            <p class="text-3xl font-bold text-[#f32b2b]">{{ stats.downloads }}</p>
          </div>
          <div
            class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-white/20 dark:border-gray-700/30 backdrop-blur-sm">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">Saved Videos</h3>
            <p class="text-3xl font-bold text-[#f32b2b]">{{ stats.savedVideos }}</p>
          </div>
          <div
            class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-white/20 dark:border-gray-700/30 backdrop-blur-sm">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white mb-2">Total Size</h3>
            <p class="text-3xl font-bold text-[#f32b2b]">{{ formatSize(stats.totalSize) }}</p>
          </div>
        </div> -->

        <!-- Download History -->
        <div
          class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-white/20 dark:border-gray-700/30 backdrop-blur-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-800 dark:text-white">{{ t('Extraction History') }}</h3>
            <RouterLink to="/download-history" class="text-sm text-[#f32b2b] hover:underline">
              {{ t('View All') }}
            </RouterLink>
          </div>
          <div class="space-y-4">
            <template v-if="isLoadingVideos">
              <SkeletonLoader v-for="n in 5" :key="n" />
            </template>
            <div v-else v-for="video in recentVideoHistory" :key="video.id"
              class="flex items-center justify-between p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg border border-white/10 dark:border-gray-600/30">
              <div class="flex items-center space-x-4">
                <div class="w-10 h-10 rounded-lg bg-[#f32b2b]/10 flex items-center justify-center flex-shrink-0">
                  <Icon icon="ri:video-line" class="w-5 h-5 text-[#f32b2b]" />
                </div>
                <div>
                  <p class="text-gray-800 dark:text-white font-medium">
                    {{ video.title }}<span v-if="video.author" class="text-gray-500 dark:text-gray-400"> - {{ video.author }}</span>
                  </p>
                  <p class="text-sm text-gray-500 dark:text-gray-400">{{ formatDate(video.created_at) }}</p>
                </div>
              </div>
              <div class="text-right">
                <!-- <p class="text-sm font-medium text-gray-800 dark:text-white">{{ video.quality }}</p> -->
                <!-- <p class="text-xs text-gray-500 dark:text-gray-400">{{ formatSize(video.size) }}</p> -->
              </div>
            </div>

            <div v-if="recentVideoHistory.length === 0&&!isLoadingVideos" class="text-center py-8">
              <Icon icon="ri:inbox-line" class="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p class="text-gray-500 dark:text-gray-400">{{ t('No extraction history found yet') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Profile Dialog -->
    <EditProfileDialog :is-open="isEditProfileOpen" @close="closeEditProfile" @saved="handleProfileSaved" />

    <!-- Recharge Dialog -->
    

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { locale, t } from '@/i18n'
import { ref, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import { RouterLink } from 'vue-router'
import { useUserStore } from '../stores/user'
import { useVideoStore } from '@/stores/video'
import { useToastStore } from '../stores/toast'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import Navigation from '../components/layout/Navigation.vue'
import Footer from '../components/layout/Footer.vue'
import UserAvatar from '../components/user/UserAvatar.vue'
import EditProfileDialog from '../components/user/EditProfileDialog.vue'
import SkeletonLoader from '../components/ui/SkeletonLoader.vue'
import type { Video } from '@/types/video'

const toastStore = useToastStore()
const userStore = useUserStore()
const videoStore = useVideoStore()
const isEditProfileOpen = ref(false)

const recentVideoHistory = ref<Video[]>([])
const isLoadingVideos = ref(true)

const getRecentVideoHistory = async () => {
  try {
    isLoadingVideos.value = true
    const result = await videoStore.getVideoHistory(0, 5) // 只获取最近5条记录
    recentVideoHistory.value = result?.records ?? []
  } catch (error) {
    toastStore.showToast('Failed to load videos history', 'error')
  } finally {
    isLoadingVideos.value = false
  }
}

onMounted(async () => {
  await getRecentVideoHistory()
})

const openEditProfile = () => {
  isEditProfileOpen.value = true
}

const closeEditProfile = () => {
  isEditProfileOpen.value = false
}

const handleProfileSaved = () => {
  // Refresh user data if needed
}

const formatDate = (date: string | undefined) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString(locale.value, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>