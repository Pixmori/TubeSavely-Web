<template>
  <div
    class="relative form-container bg-white/40 dark:bg-gray-800/40 border border-white/20 dark:border-gray-700/30 rounded-2xl backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.04),0_16px_64px_rgba(0,0,0,0.06)] p-4 sm:p-6 lg:p-8"
  >
    <!-- URL Input -->
    <div class="relative mb-6 sm:mb-8 lg:mb-10">
      <div class="relative flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-2">
        <div class="flex items-center gap-2 sm:contents">
          <!-- Format Selection -->
          <div class="relative w-24 shrink-0" ref="formatMenuRef">
            <button
              type="button"
              aria-haspopup="listbox"
              :aria-expanded="isFormatMenuOpen"
              @click="toggleFormatMenu"
              class="w-full flex items-center justify-between px-2 py-[0.75rem] min-h-[46px] bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-[#f32b2b]/30 transition-colors group shadow-sm"
            >
              <div class="flex items-center gap-1">
                <Icon
                  :icon="selectedOption.icon"
                  class="w-4 h-4 text-gray-600 dark:text-gray-300 group-hover:text-[#f32b2b] transition-colors"
                />
                <span class="text-xs font-medium text-gray-700 dark:text-gray-200">{{ t(selectedOption.label) }}</span>
              </div>
              <Icon
                :icon="isFormatMenuOpen ? 'ri:arrow-up-s-line' : 'ri:arrow-down-s-line'"
                class="w-4 h-4 text-gray-400 dark:text-gray-500"
              />
            </button>

            <Transition
              enter-active-class="transition duration-100 ease-out"
              enter-from-class="transform scale-95 opacity-0"
              enter-to-class="transform scale-100 opacity-100"
              leave-active-class="transition duration-75 ease-in"
              leave-from-class="transform scale-100 opacity-100"
              leave-to-class="transform scale-95 opacity-0"
            >
              <div
                v-if="isFormatMenuOpen"
                role="listbox"
                class="absolute z-20 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden"
              >
                <button
                  v-for="option in formatOptions"
                  :key="option.id"
                  type="button"
                  role="option"
                  :aria-selected="videoStore.format === option.id"
                  @click="selectFormatOption(option)"
                  class="w-full flex items-center gap-1.5 px-2 py-1.5 hover:bg-[#f32b2b]/5 transition-colors"
                  :class="[
                    videoStore.format === option.id
                      ? 'text-[#f32b2b] bg-[#f32b2b]/5'
                      : 'text-gray-700 dark:text-gray-200'
                  ]"
                >
                  <Icon :icon="option.icon" class="w-4 h-4" />
                  <span class="text-xs font-medium">{{ t(option.label) }}</span>
                </button>
              </div>
            </Transition>
          </div>

          <div class="relative flex-1 min-w-0 flex items-center">
            <input
              v-model="videoStore.videoUrl"
              type="text"
              inputmode="url"
              :placeholder="placeholder ?? t('Paste video URL here...')"
              :disabled="videoStore.isLoading || isBusy"
              @keyup.enter="handleParse"
              class="w-full min-w-0 form-input bg-white dark:bg-gray-800 text-gray-800 dark:text-white pr-11 sm:pr-[168px]"
            />
            <button
              v-if="videoStore.videoUrl"
              type="button"
              @click="videoStore.setVideoUrl('')"
              :aria-label="t('Clear video URL')"
              class="sm:hidden absolute right-2 p-2 hover:bg-[#f32b2b]/5 dark:hover:bg-[#f32b2b]/10 rounded-full transition-all duration-300 group"
            >
              <Icon :icon="clearIcon" class="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-[#f32b2b]" />
            </button>
          </div>
        </div>

        <div class="flex sm:absolute sm:right-2 items-center space-x-2">
          <button
            v-if="videoStore.videoUrl"
            type="button"
            @click="videoStore.setVideoUrl('')"
            :aria-label="t('Clear video URL')"
            class="hidden sm:inline-flex p-2 hover:bg-[#f32b2b]/5 dark:hover:bg-[#f32b2b]/10 rounded-full transition-all duration-300 group"
          >
            <Icon :icon="clearIcon" class="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-[#f32b2b]" />
          </button>
          <button
            v-if="!videoStore.videoUrl"
            type="button"
            @click="handlePaste"
            class="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-1.5 bg-[#f32b2b]/5 dark:bg-[#f32b2b]/10 hover:bg-[#f32b2b]/10 dark:hover:bg-[#f32b2b]/20 text-[#f32b2b] rounded-lg transition-colors"
          >
            <Icon :icon="pasteIcon" class="w-4 h-4" />
            <span class="text-sm font-medium">{{ t('Paste') }}</span>
          </button>
          <button
            v-else
            type="button"
            @click="handleParse"
            :disabled="videoStore.isLoading || isBusy"
            class="w-full sm:w-auto flex items-center justify-center gap-1.5 px-3 py-2.5 sm:py-1.5 bg-[#f32b2b]/5 dark:bg-[#f32b2b]/10 hover:bg-[#f32b2b]/10 dark:hover:bg-[#f32b2b]/20 text-[#f32b2b] rounded-lg transition-colors disabled:opacity-50"
          >
            <Icon v-if="!videoStore.isLoading" :icon="parseIcon" class="w-4 h-4" />
            <div v-else class="w-4 h-4 border-2 border-[#f32b2b]/30 border-t-[#f32b2b] rounded-full animate-spin"></div>
            <span class="text-sm font-medium">{{ videoStore.isLoading ? t('Parsing...') : t('Parse') }}</span>
          </button>
        </div>
      </div>

      <!-- Error Message -->
      <Error v-if="videoStore.error" :message="videoStore.error" class="mt-2" />

      <!-- Video Info -->
      <div
        v-if="videoStore.videoInfo"
        class="mt-4 p-4 sm:p-6 bg-white/30 dark:bg-gray-800/30 rounded-xl border border-white/20 dark:border-gray-700/30 shadow-lg backdrop-blur-xl"
      >
        <div class="flex flex-col sm:flex-row items-stretch sm:items-start gap-4 sm:gap-6">
          <div class="relative group self-center sm:self-start w-full sm:w-auto">
            <div
              class="absolute -inset-2 bg-gradient-to-r from-[#f32b2b]/20 to-[#ff4b4b]/20 rounded-xl blur-xl group-hover:blur-2xl transition-all"
            ></div>
            <img
              v-if="videoStore.videoInfo.thumbnail && !thumbnailError"
              :src="videoStore.videoInfo.thumbnail"
              :alt="t('Video thumbnail')"
              class="relative w-full sm:w-32 h-44 sm:h-32 object-cover rounded-lg shadow-md group-hover:shadow-xl transition-all"
              @error="thumbnailError = true"
            />
            <div
              v-else
              class="relative w-full sm:w-32 h-36 sm:h-32 rounded-lg shadow-md bg-gray-200/60 dark:bg-gray-700/60 flex items-center justify-center"
            >
              <Icon icon="ri:video-line" class="w-10 h-10 text-gray-400 dark:text-gray-500" />
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white line-clamp-2 sm:truncate">
              {{ videoStore.videoInfo.title }}
            </h3>
            <div class="flex items-center gap-2 mt-2">
              <Icon icon="ri:time-line" class="w-4 h-4 text-[#f32b2b]" />
              <p class="text-sm text-gray-600 dark:text-gray-300">{{ formatDuration(videoStore.videoInfo.duration) }}</p>
            </div>
            <div class="flex items-center gap-2 mt-1">
              <Icon icon="ri:video-line" class="w-4 h-4 text-[#f32b2b]" />
              <p class="text-sm text-gray-600 dark:text-gray-300">{{ t('Available in multiple formats') }}</p>
            </div>
            <div v-if="videoStore.videoInfo.description" class="mt-3 text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
              {{ videoStore.videoInfo.description }}
            </div>
            <div class="flex items-center gap-4 mt-3">
              <div class="flex items-center gap-2">
                <Icon icon="ri:eye-line" class="w-4 h-4 text-[#f32b2b]" />
                <span class="text-sm text-gray-600 dark:text-gray-300">
                  {{ formatNumber(videoStore.videoInfo.view_count || '0') }} {{ t('views') }}
                </span>
              </div>
              <div class="flex items-center gap-2">
                <Icon icon="ri:thumb-up-line" class="w-4 h-4 text-[#f32b2b]" />
                <span class="text-sm text-gray-600 dark:text-gray-300">
                  {{ formatNumber(videoStore.videoInfo.like_count || '0') }} {{ t('likes') }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Available Formats -->
        <div class="mt-6 lg:mt-8 space-y-3 lg:space-y-4">
          <div class="flex items-center gap-2">
            <Icon icon="ri:download-cloud-line" class="w-4 h-4 text-[#f32b2b]" />
            <p class="text-sm font-medium text-gray-700 dark:text-gray-200">{{ t('Available Formats:') }}</p>
          </div>
          <div id="video-format-options" class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              v-for="format in visibleFormats"
              :key="format.format_id"
              type="button"
              @click="selectFormat(format)"
              :disabled="isBusy"
              :class="[
                'px-4 py-3 rounded-lg text-sm font-medium border-2 shadow-sm w-full',
                isBusy ? 'opacity-60 cursor-not-allowed' : '',
                selectedFormat?.format_id === format.format_id
                  ? 'bg-[#f32b2b]/10 text-[#f32b2b] border-[#f32b2b] shadow-[#f32b2b]/10'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#f32b2b] hover:bg-[#f32b2b]/5'
              ]"
            >
              <div class="flex flex-col items-start gap-1">
                <div class="flex items-center justify-between w-full">
                  <span class="font-semibold">{{ displayFormatLabel(format) }}</span>
                  <span class="text-xs opacity-75">{{ displayFormatExt(format) }}</span>
                </div>
                <div class="flex flex-col text-xs opacity-75 text-left">
                  <span v-if="format.width && format.height">{{ t('Resolution:') }} {{ format.width }}x{{ format.height }}</span>
                  <span v-if="format.vcodec || format.acodec">{{ t('Codec:') }} {{ displayFormatCodec(format) }}</span>
                  <span v-if="displayFormatSize(format)">{{ t('Size:') }} {{ formatBytes(displayFormatSize(format)) }}</span>
                  <span v-if="displayFormatBitrate(format)">{{ t('Bitrate:') }} {{ (displayFormatBitrate(format) / 1000).toFixed(1) }} Mbps</span>
                </div>
              </div>
            </button>
          </div>
          <button
            v-if="filteredFormats.length > 4"
            type="button"
            :aria-expanded="showAllFormats"
            aria-controls="video-format-options"
            class="text-sm font-medium text-[#f32b2b] hover:underline"
            @click="showAllFormats = !showAllFormats"
          >
            {{ showAllFormats ? t('Show fewer') : t('Show all {0} formats', filteredFormats.length) }}
          </button>
        </div>
      </div>
    </div>

    <!-- Real-time Download Progress Card -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isBusy"
        class="mb-4 p-4 rounded-xl bg-white/70 dark:bg-gray-800/70 border border-[#f32b2b]/20 dark:border-[#f32b2b]/30 backdrop-blur-md shadow-sm space-y-2.5"
      >
        <div class="flex items-center justify-between text-xs sm:text-sm text-gray-700 dark:text-gray-200 font-medium">
          <div class="flex items-center gap-2">
            <div class="w-4 h-4 border-2 border-[#f32b2b]/30 border-t-[#f32b2b] rounded-full animate-spin"></div>
            <span>{{ videoStore.downloadStatus === 'preparing' ? t(isAudioSelected ? 'Preparing audio stream...' : 'Preparing video stream...') : t(isAudioSelected ? 'Downloading audio...' : 'Downloading video...') }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span v-if="videoStore.downloadTotal > 0" class="text-xs opacity-75 font-mono">
              {{ formatBytes(videoStore.downloadLoaded) }} / {{ formatBytes(videoStore.downloadTotal) }}
            </span>
            <span v-else-if="videoStore.downloadLoaded > 0" class="text-xs opacity-75 font-mono">
              {{ t('{0} transferred', formatBytes(videoStore.downloadLoaded)) }}
            </span>
            <span v-if="videoStore.downloadSpeed > 0" class="text-xs opacity-75 font-mono">
              {{ formatBytes(videoStore.downloadSpeed) }}/s
            </span>
            <span v-if="formattedEta" class="text-xs opacity-75 font-mono">
              · {{ t('{0} left', formattedEta) }}
            </span>
            <button
              type="button"
              class="ml-1 px-2 py-1 rounded-md border border-[#f32b2b]/30 text-[#f32b2b] hover:bg-[#f32b2b]/10 transition-colors"
              @click="videoStore.cancelDownload"
            >
              {{ t('Cancel') }}
            </button>
          </div>
        </div>

        <!-- Track -->
        <div class="w-full h-2.5 bg-gray-200 dark:bg-gray-700/80 rounded-full overflow-hidden relative shadow-inner">
          <div
            class="h-full bg-gradient-to-r from-[#f32b2b] to-[#ff4b4b] rounded-full transition-all duration-200 ease-out relative"
            :style="{ width: `${videoStore.downloadProgress}%` }"
          >
            <div class="absolute inset-0 bg-white/30 animate-pulse"></div>
          </div>
        </div>

        <div class="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
          <span>{{ selectedFormat?.format_note || `${selectedFormat?.height || 720}p` }} · {{ displayExt }}</span>
          <span>{{ t('The file will be saved automatically once transfer finishes') }}</span>
        </div>
      </div>
    </Transition>

    <!-- Download Action Button with Interactive States -->
    <button
      type="button"
      @click="handleButtonClick"
      :disabled="isButtonDisabled"
      class="w-full py-3.5 px-6 rounded-xl font-medium relative overflow-hidden transition-all duration-300 shadow-md flex items-center justify-center gap-2 select-none group"
      :class="buttonThemeClass"
    >
      <!-- Progress Fill background inside Button -->
      <div
        v-if="isBusy"
        class="absolute inset-0 bg-white/20 dark:bg-white/25 transition-all duration-200 ease-out pointer-events-none"
        :style="{ width: `${videoStore.downloadProgress}%` }"
      ></div>

      <!-- Bottom Progress Line -->
      <div
        v-if="isBusy"
        class="absolute bottom-0 left-0 right-0 h-1 bg-black/10 dark:bg-black/20 pointer-events-none"
      >
        <div
          class="h-full bg-white dark:bg-gray-100 transition-all duration-200 ease-out"
          :style="{ width: `${videoStore.downloadProgress}%` }"
        ></div>
      </div>

      <!-- Content Container -->
      <div class="relative z-10 flex items-center justify-center gap-2">
        <!-- Case 1: Preparing -->
        <template v-if="videoStore.downloadStatus === 'preparing'">
          <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          <span>{{ t('Preparing download...') }}</span>
        </template>

        <!-- Case 2: Downloading with Progress -->
        <template v-else-if="videoStore.downloadStatus === 'downloading'">
          <Icon icon="ri:download-2-line" class="w-5 h-5 animate-bounce" />
          <span class="font-semibold">{{ t('Downloading...') }} {{ videoStore.downloadProgress }}%</span>
        </template>

        <!-- Case 3: Completed Success -->
        <template v-else-if="videoStore.downloadStatus === 'completed'">
          <Icon icon="ri:checkbox-circle-fill" class="w-5 h-5 text-emerald-200" />
          <span class="font-semibold">{{ t('Downloaded Successfully!') }}</span>
        </template>

        <!-- Case 4: Failed -->
        <template v-else-if="videoStore.downloadStatus === 'failed'">
          <Icon icon="ri:error-warning-fill" class="w-5 h-5 text-amber-200" />
          <span>{{ t('Download Failed — Click to Retry') }}</span>
        </template>

        <!-- Case 5: Parsing in progress -->
        <template v-else-if="videoStore.isLoading">
          <div class="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          <span>{{ t('Parsing Video...') }}</span>
        </template>

        <!-- Case 6: URL entered but not parsed -->
        <template v-else-if="videoStore.videoUrl && !videoStore.videoInfo">
          <Icon icon="ri:search-line" class="w-5 h-5" />
          <span>{{ t('Parse Video') }}</span>
        </template>

        <!-- Case 7: Parsed, but no format selected -->
        <template v-else-if="videoStore.videoInfo && !selectedFormat">
          <Icon icon="ri:file-list-3-line" class="w-5 h-5" />
          <span>{{ t('Select a Format') }}</span>
        </template>

        <!-- Case 8: Ready to Download -->
        <template v-else-if="selectedFormat">
          <Icon icon="ri:download-cloud-2-line" class="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
          <span>{{ t('Download {0}', displayFormatLabel(selectedFormat)) }}</span>
          <span v-if="displayFormatSize(selectedFormat)" class="text-xs bg-white/20 px-2 py-0.5 rounded-full font-normal opacity-90 hidden sm:inline">
            {{ formatBytes(displayFormatSize(selectedFormat)) }}
          </span>
        </template>

        <!-- Case 9: Empty URL initial state -->
        <template v-else>
          <Icon icon="ri:link" class="w-5 h-5 opacity-70" />
          <span>{{ t('Enter Video URL') }}</span>
        </template>
      </div>
    </button>

    <!-- Terms -->
    <div v-if="showTerms" class="text-center mt-6 lg:mt-8">
      <p class="text-gray-500 dark:text-gray-400 text-sm">
        {{ t('by continuing, you agree to our') }}
        <router-link :to="localizedPath('/terms')" class="text-[#f32b2b] hover:text-[#ff4b4b] transition-colors">
          {{ t('terms and ethics of use') }}
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { t, localizedPath } from '@/i18n'
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import { useVideoStore } from '@/stores/video'
import { useUserStore } from '@/stores/user'
import { useToastStore } from '@/stores/toast'
import type { VideoFormat } from '@/types/video'
import { isValidUrl, normalizeVideoUrl } from '@/utils/url'
import { formatBytes } from '@/utils/format'
import { deduplicateFormatsForMode } from '@/utils/video'
import Error from '@/components/common/Error.vue'

withDefaults(defineProps<{
  placeholder?: string
  showTerms?: boolean
}>(), {
  showTerms: true,
})

const route = useRoute()
const videoStore = useVideoStore()
const userStore = useUserStore()
const toastStore = useToastStore()

const formatDuration = (duration: string) => {
  const seconds = parseInt(duration)
  if (isNaN(seconds)) return duration

  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60

  const pad = (num: number) => num.toString().padStart(2, '0')

  if (hours > 0) {
    return `${pad(hours)}:${pad(minutes)}:${pad(remainingSeconds)}`
  }
  return `${pad(minutes)}:${pad(remainingSeconds)}`
}

const formatNumber = (num: number | string): string => {
  const n = typeof num === 'string' ? parseInt(num) : num
  if (isNaN(n)) return '0'

  if (n >= 1000000) {
    return (n / 1000000).toFixed(1) + 'M'
  } else if (n >= 1000) {
    return (n / 1000).toFixed(1) + 'K'
  }
  return n.toString()
}

const formatOptions = [
  { id: 'auto', icon: 'ri:cloud-line', label: 'AUTO' },
  { id: 'audio', icon: 'ri:headphone-line', label: 'AUDIO' },
  { id: 'mute', icon: 'ri:volume-off-vibrate-line', label: 'MUTE' },
]

const formattedEta = computed(() => {
  const remaining = videoStore.downloadTotal - videoStore.downloadLoaded
  const speed = videoStore.downloadSpeed
  if (remaining <= 0 || speed <= 0) return ''
  const totalSeconds = Math.ceil(remaining / speed)
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) return ''
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  if (hours > 0) return `${hours}h ${minutes}m`
  if (minutes > 0) return `${minutes}m ${seconds}s`
  return `${seconds}s`
})

const handlePaste = async () => {
  try {
    const text = await navigator.clipboard.readText()
    const realVideoUrl = normalizeVideoUrl(text)
    if (!isValidUrl(realVideoUrl)) {
      videoStore.error = 'Please enter a valid URL'
      return
    }

    videoStore.setVideoUrl(realVideoUrl)
  } catch {
    toastStore.showToast('Unable to read clipboard. Please paste manually.', 'error')
  }
}

const selectedFormat = ref<VideoFormat | null>(null)
const showAllFormats = ref(false)

const selectFormat = (format: VideoFormat) => {
  selectedFormat.value = format
}

const handleParse = async () => {
  if (videoStore.videoUrl) {
    const url = normalizeVideoUrl(videoStore.videoUrl)
    if (!isValidUrl(url)) {
      videoStore.error = 'Please enter a valid URL'
      return
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      videoStore.error = 'URL must start with http:// or https://'
      return
    }

    videoStore.videoUrl = url
    await videoStore.parseVideo()
  }
}

const isAudioSelected = computed(() => selectedFormat.value?.vcodec === 'none')

// YouTube audio-only tracks are transcoded to 192kbps MP3 on download, so
// the format card shows the MP3 size/bitrate the user actually receives,
// not the source track's.
const isYouTubeAudio = (format: VideoFormat) =>
  format.vcodec === 'none' && /(youtube\.com|youtu\.be)/i.test(videoStore.videoInfo?.url || '')
const displayFormatExt = (format: VideoFormat) =>
  isYouTubeAudio(format) ? 'MP3' : format.ext.toUpperCase()
const displayFormatLabel = (format: VideoFormat) => {
  const raw = format.label || format.format_note || 'Original'
  const normalized = isYouTubeAudio(format) ? raw.replace(/\b(m4a|webm|opus|mp4)\b/i, 'MP3') : raw
  return normalized.replace(/\b(Original|Audio|Preview)\b/g, token => t(token))
}
const displayFormatCodec = (format: VideoFormat) =>
  isYouTubeAudio(format) ? 'mp3' : (format.vcodec !== 'none' ? format.vcodec : format.acodec)
const displayFormatSize = (format: VideoFormat) => {
  if (isYouTubeAudio(format)) {
    const duration = parseInt(videoStore.videoInfo?.duration || '0')
    if (duration > 0) return duration * 192 * 1000 / 8
  }
  return format.filesize || 0
}
const displayFormatBitrate = (format: VideoFormat) =>
  isYouTubeAudio(format) ? 192 : (format.tbr || 0)

// YouTube audio-only downloads are transcoded to MP3 by the server.
const displayExt = computed(() => {
  const isYouTube = /(youtube\.com|youtu\.be)/i.test(videoStore.videoInfo?.url || '')
  if (isYouTube && isAudioSelected.value) return 'MP3'
  return selectedFormat.value?.ext?.toUpperCase()
})

const isBusy = computed(() => {
  return videoStore.downloadStatus === 'preparing' || videoStore.downloadStatus === 'downloading'
})

const isButtonDisabled = computed(() => {
  if (isBusy.value) return true
  if (videoStore.isLoading) return true
  if (!videoStore.videoUrl) return true
  if (videoStore.videoInfo && !selectedFormat.value) return true
  return false
})

const buttonThemeClass = computed(() => {
  if (videoStore.downloadStatus === 'completed') {
    return 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20'
  }
  if (videoStore.downloadStatus === 'failed') {
    return 'bg-red-700 hover:bg-red-800 text-white shadow-red-700/20 cursor-pointer'
  }
  if (isBusy.value) {
    return 'bg-gradient-to-r from-[#d92222] to-[#f32b2b] text-white cursor-wait'
  }
  if (videoStore.isLoading) {
    return 'bg-[#f32b2b]/70 text-white cursor-wait'
  }
  if (!videoStore.videoUrl) {
    return 'bg-gray-200 dark:bg-gray-800 text-gray-400 dark:text-gray-500 border border-gray-300 dark:border-gray-700 cursor-not-allowed shadow-none'
  }
  if (videoStore.videoInfo && !selectedFormat.value) {
    return 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed shadow-none'
  }
  return 'bg-gradient-to-r from-[#f32b2b] to-[#ff4b4b] hover:from-[#e02020] hover:to-[#f32b2b] text-white hover:shadow-lg hover:shadow-[#f32b2b]/25 cursor-pointer active:scale-[0.99]'
})

const handleButtonClick = async () => {
  if (isBusy.value || videoStore.isLoading) return

  if (videoStore.videoUrl && !videoStore.videoInfo) {
    await handleParse()
    return
  }

  await handleDownload()
}

const parseIcon = 'ri:search-line'
const clearIcon = 'ri:close-circle-fill'
const pasteIcon = 'ri:clipboard-line'

const formatMenuRef = ref<HTMLElement | null>(null)
const isFormatMenuOpen = ref(false)

const selectedOption = computed(() => {
  return formatOptions.find(option => option.id === videoStore.format) || formatOptions[0]
})

const toggleFormatMenu = () => {
  isFormatMenuOpen.value = !isFormatMenuOpen.value
}

const selectFormatOption = (option: typeof formatOptions[0]) => {
  videoStore.setFormat(option.id)
  isFormatMenuOpen.value = false
}

const handleClickOutside = (event: MouseEvent) => {
  if (formatMenuRef.value && !formatMenuRef.value.contains(event.target as Node)) {
    isFormatMenuOpen.value = false
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isFormatMenuOpen.value) {
    isFormatMenuOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)

  if (!import.meta.env.SSR) {
    const rawQueryUrl = route.query.url
    if (typeof rawQueryUrl === 'string' && rawQueryUrl.trim() && !videoStore.videoUrl) {
      const normalized = normalizeVideoUrl(rawQueryUrl)
      if (isValidUrl(normalized) && /^https?:\/\//i.test(normalized)) {
        videoStore.videoUrl = normalized
        void videoStore.parseVideo()
      }
    }
  }
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
})

const filteredFormats = computed(() => {
  if (!videoStore.videoInfo?.formats) return []

  const mode = videoStore.format as 'auto' | 'audio' | 'mute'
  const pick = (allowHls: boolean) => videoStore.videoInfo!.formats.filter(format => {
    if (mode === 'auto') {
      return format.vcodec !== 'none' &&
        format.ext === 'mp4' &&
        !!format.url &&
        (allowHls || !format.url.includes('.m3u8'))
    } else if (mode === 'audio') {
      return format.acodec !== 'none' &&
        format.vcodec === 'none' &&
        !!format.url
    } else if (mode === 'mute') {
      return format.vcodec !== 'none' &&
        format.acodec === 'none' &&
        !!format.url &&
        (allowHls || !format.url.includes('.m3u8'))
    }
    return false
  })
  // HLS-only platforms (e.g. Tencent Video) have no direct mp4 formats;
  // hiding .m3u8 unconditionally left them with an empty format list.
  let candidates = pick(false)
  if (!candidates.length) candidates = pick(true)
  if (!candidates.length && mode === 'auto') {
    candidates = videoStore.videoInfo!.formats.filter(format => format.vcodec !== 'none' && !!format.url)
  }

  return deduplicateFormatsForMode(candidates, mode)
    .sort((a, b) => {
      if (mode === 'audio') {
        return (b.tbr || 0) - (a.tbr || 0)
      }
      const resA = (a.height || 0) * (a.width || 0)
      const resB = (b.height || 0) * (b.width || 0)
      if (resB !== resA) return resB - resA
      return (b.fps || 0) - (a.fps || 0)
    })
})

const visibleFormats = computed(() => showAllFormats.value ? filteredFormats.value : filteredFormats.value.slice(0, 4))

const thumbnailError = ref(false)
watch([() => videoStore.videoInfo, () => videoStore.format], () => {
  showAllFormats.value = false
  thumbnailError.value = false
})

function pickPreferredFormat(formats: VideoFormat[]): VideoFormat | null {
  if (!formats.length) return null
  const pref = userStore.preferences.defaultQuality
  if (pref && pref !== 'best') {
    const targetHeight = parseInt(pref, 10)
    if (Number.isFinite(targetHeight)) {
      const matched = formats.find(f => {
        const displayH = f.width && f.height ? Math.min(f.width, f.height) : (f.height || 0)
        return displayH === targetHeight
      })
      if (matched) return matched
    }
  }
  return formats[0]
}

watch(filteredFormats, formats => {
  if (!formats.some(format => format.format_id === selectedFormat.value?.format_id)) {
    const preferred = pickPreferredFormat(formats)
    selectedFormat.value = preferred
    if (preferred && formats.indexOf(preferred) >= 4) {
      showAllFormats.value = true
    }
  }
}, { immediate: true })

const handleDownload = async () => {
  if (!selectedFormat.value || !videoStore.videoInfo) return
  await videoStore.downloadVideo(selectedFormat.value)
}
</script>

<style scoped>
.backdrop-blur-xl {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.form-container {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transform: translateZ(0);
}
</style>
