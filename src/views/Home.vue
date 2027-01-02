<template>
  <div class="relative min-h-screen overflow-x-clip">
    <!-- 背景效果 -->
    <BackgroundEffect />

    <!-- Main Content -->
    <div class="relative flex flex-col items-center min-h-screen max-w-7xl mx-auto px-4 pt-20 pb-12">
      <Navigation />

      <!-- Logo Section -->
      <div class="mb-8 lg:mb-10 text-center animate-fade-in">
        <div class="relative w-20 h-20 lg:w-24 lg:h-24 mx-auto mb-4 lg:mb-6">
          <!-- 增强光晕效果 -->
          <div class="absolute inset-0 rounded-full bg-gradient-to-r from-[#f32b2b]/20 to-[#ff4b4b]/20 blur-[50px]">
          </div>
          <div class="absolute inset-0 rounded-full bg-gradient-to-r from-[#f32b2b]/30 to-[#ff4b4b]/30 blur-2xl"></div>
          <div class="absolute inset-0 rounded-full bg-gradient-to-r from-[#f32b2b]/50 to-[#ff4b4b]/50 blur-xl"></div>
          <div
            class="relative w-full h-full rounded-full bg-gradient-to-br from-[#f32b2b] to-[#ff4b4b] flex items-center justify-center shadow-lg backdrop-blur-sm">
            <Logo class="w-10 h-10 lg:w-12 lg:h-12 text-white" />
          </div>
        </div>
        <h1 class="text-4xl lg:text-5xl font-bold mb-2 lg:mb-3 text-gray-800 dark:text-white">
          TubeSavely<span class="sr-only"> - {{ t('Free Online Video Downloader') }}</span>
        </h1>
        <p class="text-base lg:text-lg text-gray-600 dark:text-gray-300">{{ t('Free online video downloader. Paste a link and save in your preferred format.') }}</p>
      </div>

      <!-- Main Input Section -->
      <div class="w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl">
        <VideoDownloader />

        <ClientDownloads />

        <!-- SEO & Product Overview Sections -->
        <section class="mt-10 space-y-6 text-left">
          <div class="bg-white/40 dark:bg-gray-800/40 border border-white/20 dark:border-gray-700/30 rounded-2xl backdrop-blur-xl p-6 lg:p-8">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">{{ t('How TubeSavely Works') }}</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="p-4 rounded-xl bg-white/50 dark:bg-gray-900/40 border border-gray-200/60 dark:border-gray-700/40">
                <h3 class="font-semibold text-gray-800 dark:text-white mb-1">{{ t('1. Paste a Public Video Link') }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-300">{{ t('Copy the URL of a public video or Reel from a supported platform and paste it into the input box above.') }}</p>
              </div>
              <div class="p-4 rounded-xl bg-white/50 dark:bg-gray-900/40 border border-gray-200/60 dark:border-gray-700/40">
                <h3 class="font-semibold text-gray-800 dark:text-white mb-1">{{ t('2. Parse Available Formats') }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-300">{{ t('Click Parse to inspect every resolution, codec, and audio or muted format returned by the source.') }}</p>
              </div>
              <div class="p-4 rounded-xl bg-white/50 dark:bg-gray-900/40 border border-gray-200/60 dark:border-gray-700/40">
                <h3 class="font-semibold text-gray-800 dark:text-white mb-1">{{ t('3. Save to Your Device') }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-300">{{ t('Pick your preferred MP4, HD, or audio option and download directly in your browser with no extra software.') }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white/40 dark:bg-gray-800/40 border border-white/20 dark:border-gray-700/30 rounded-2xl backdrop-blur-xl p-6 lg:p-8">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-2">{{ t('Supported Platforms and Formats') }}</h2>
            <p class="text-sm text-gray-600 dark:text-gray-300 mb-4">
              {{ t('TubeSavely supports public videos across major social and video platforms, showing original resolutions, MP4 video streams, and audio tracks when provided by the source.') }}
            </p>
            <p v-if="locale === 'zh-CN'" class="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              以 YouTube 为例，你可以<router-link :to="localizedPath('/youtube-to-mp3')" class="font-semibold text-[#f32b2b] hover:underline">把 YouTube 视频转成 MP3</router-link>、<router-link :to="localizedPath('/youtube-to-mp4')" class="font-semibold text-[#f32b2b] hover:underline">把 YouTube 视频下载为 MP4</router-link>，或用<router-link :to="localizedPath('/youtube-shorts-downloader')" class="font-semibold text-[#f32b2b] hover:underline">YouTube Shorts 短视频下载</router-link>保存公开短视频。其他平台也是同样的流程，比如<router-link :to="localizedPath('/pinterest-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Pinterest 视频下载</router-link>、<router-link :to="localizedPath('/reddit-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Reddit 视频下载</router-link>，以及检查公开链接的<router-link :to="localizedPath('/instagram-story-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Instagram Story 快拍下载</router-link>。
            </p>
            <p v-else-if="locale === 'zh-TW'" class="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              以 YouTube 為例，你可以<router-link :to="localizedPath('/youtube-to-mp3')" class="font-semibold text-[#f32b2b] hover:underline">把 YouTube 影片轉成 MP3</router-link>、<router-link :to="localizedPath('/youtube-to-mp4')" class="font-semibold text-[#f32b2b] hover:underline">把 YouTube 影片下載為 MP4</router-link>，或使用<router-link :to="localizedPath('/youtube-shorts-downloader')" class="font-semibold text-[#f32b2b] hover:underline">YouTube Shorts 下載工具</router-link>儲存公開短影片。其他平台也是相同流程，包含<router-link :to="localizedPath('/pinterest-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Pinterest 影片下載</router-link>、<router-link :to="localizedPath('/reddit-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Reddit 影片下載</router-link>，以及檢查公開連結的<router-link :to="localizedPath('/instagram-story-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Instagram 限時動態下載</router-link>。
            </p>
            <p v-else-if="locale === 'es'" class="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              Con YouTube puedes <router-link :to="localizedPath('/youtube-to-mp3')" class="font-semibold text-[#f32b2b] hover:underline">convertir videos de YouTube a MP3</router-link> para descargar música, <router-link :to="localizedPath('/youtube-to-mp4')" class="font-semibold text-[#f32b2b] hover:underline">descargar videos de YouTube en MP4</router-link> o guardar un clip con el <router-link :to="localizedPath('/youtube-shorts-downloader')" class="font-semibold text-[#f32b2b] hover:underline">descargador de YouTube Shorts</router-link>. El mismo proceso sirve para otras plataformas: <router-link :to="localizedPath('/pinterest-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">descargar videos de Pinterest</router-link>, <router-link :to="localizedPath('/reddit-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">descargar videos de Reddit</router-link> con sonido o revisar enlaces públicos con el <router-link :to="localizedPath('/instagram-story-downloader')" class="font-semibold text-[#f32b2b] hover:underline">descargador de historias de Instagram</router-link>.
            </p>
            <p v-else-if="locale === 'fr'" class="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              Pour YouTube, vous pouvez <router-link :to="localizedPath('/youtube-to-mp3')" class="font-semibold text-[#f32b2b] hover:underline">convertir des vidéos YouTube en MP3</router-link>, <router-link :to="localizedPath('/youtube-to-mp4')" class="font-semibold text-[#f32b2b] hover:underline">télécharger des vidéos YouTube en MP4</router-link> ou enregistrer un clip avec le <router-link :to="localizedPath('/youtube-shorts-downloader')" class="font-semibold text-[#f32b2b] hover:underline">téléchargeur YouTube Shorts</router-link>. Le même principe s'applique aux autres plateformes : <router-link :to="localizedPath('/pinterest-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">téléchargeur vidéo Pinterest</router-link>, <router-link :to="localizedPath('/reddit-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">téléchargeur vidéo Reddit</router-link> avec son et vérification des liens publics via le <router-link :to="localizedPath('/instagram-story-downloader')" class="font-semibold text-[#f32b2b] hover:underline">téléchargeur de Stories Instagram</router-link>.
            </p>
            <p v-else-if="locale === 'ja'" class="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              YouTube の場合は、<router-link :to="localizedPath('/youtube-to-mp3')" class="font-semibold text-[#f32b2b] hover:underline">YouTube 動画を MP3 に変換</router-link>したり、<router-link :to="localizedPath('/youtube-to-mp4')" class="font-semibold text-[#f32b2b] hover:underline">MP4 形式で保存</router-link>したり、<router-link :to="localizedPath('/youtube-shorts-downloader')" class="font-semibold text-[#f32b2b] hover:underline">YouTube Shorts ダウンローダー</router-link>でショート動画を保存できます。同じ手順で <router-link :to="localizedPath('/pinterest-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Pinterest 動画ダウンロード</router-link>、<router-link :to="localizedPath('/reddit-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Reddit 動画ダウンロード</router-link>、<router-link :to="localizedPath('/instagram-story-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Instagram ストーリー保存</router-link>にも対応しています。
            </p>
            <p v-else class="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              For YouTube specifically, you can <router-link :to="localizedPath('/youtube-to-mp3')" class="font-semibold text-[#f32b2b] hover:underline">convert YouTube videos to MP3</router-link>, <router-link :to="localizedPath('/youtube-to-mp4')" class="font-semibold text-[#f32b2b] hover:underline">download YouTube videos as MP4</router-link>, or save a public clip with the <router-link :to="localizedPath('/youtube-shorts-downloader')" class="font-semibold text-[#f32b2b] hover:underline">YouTube Shorts downloader</router-link>. The same flow covers other platforms too, from the <router-link :to="localizedPath('/pinterest-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Pinterest video downloader</router-link> and <router-link :to="localizedPath('/reddit-video-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Reddit video downloader</router-link> to checking public links with the <router-link :to="localizedPath('/instagram-story-downloader')" class="font-semibold text-[#f32b2b] hover:underline">Instagram Story downloader</router-link>.
            </p>
            <div class="flex flex-wrap gap-2">
              <router-link :to="localizedPath('/platforms')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Supported Platforms') }}
              </router-link>
              <router-link :to="localizedPath('/youtube-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('YouTube Video Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/youtube-to-mp3')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('YouTube to MP3 Converter') }}
              </router-link>
              <router-link :to="localizedPath('/youtube-shorts-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('YouTube Shorts Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/download-youtube-video')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Download YouTube Video as MP4') }}
              </router-link>
              <router-link :to="localizedPath('/tiktok-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('TikTok Video Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/tiktok-no-watermark')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('TikTok No Watermark Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/instagram-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Instagram Video Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/video-downloader-no-watermark')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Video Downloader No Watermark') }}
              </router-link>
              <router-link :to="localizedPath('/twitter-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Twitter / X Video Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/facebook-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Facebook Video Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/bilibili-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Bilibili Video Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/douyin-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Douyin Video Downloader') }}
              </router-link>
              <router-link :to="localizedPath('/xiaohongshu-video-downloader')" class="px-3 py-1.5 rounded-lg text-sm font-medium bg-white/60 dark:bg-gray-900/50 border border-gray-200/70 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 hover:border-[#f32b2b]/50 hover:text-[#f32b2b] transition-colors">
                {{ t('Xiaohongshu Video Downloader') }}
              </router-link>
            </div>
          </div>

          <div class="bg-white/40 dark:bg-gray-800/40 border border-white/20 dark:border-gray-700/30 rounded-2xl backdrop-blur-xl p-6 lg:p-8">
            <h2 class="text-xl font-bold text-gray-800 dark:text-white mb-4">{{ t('Frequently asked questions') }}</h2>
            <div class="space-y-4">
              <div v-for="faq in homeFaqs" :key="faq.question">
                <h3 class="font-semibold text-gray-800 dark:text-white text-sm sm:text-base">{{ t(faq.question) }}</h3>
                <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">{{ t(faq.answer) }}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { locale, t, localizedPath } from '@/i18n'
import { homeFaqs } from '@/seo/faqs'
import Logo from '../components/logo.vue'
import Navigation from '../components/layout/Navigation.vue'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import Footer from '../components/layout/Footer.vue'
import ClientDownloads from '../components/common/ClientDownloads.vue'
import VideoDownloader from '../components/video/VideoDownloader.vue'
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 1s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.backdrop-blur-xl {
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
</style>
