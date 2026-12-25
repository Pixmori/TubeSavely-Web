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
          <li aria-current="page" class="text-gray-800 dark:text-gray-200 font-medium">{{ t('Supported Platforms') }}</li>
        </ol>
      </nav>

      <div class="w-full backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700/30 rounded-2xl p-8 shadow-lg mt-4">
        <!-- 标题部分 -->
        <div class="mb-12">
          <h1 class="text-4xl font-bold text-gray-800 dark:text-white mb-4">{{ t('Supported Platforms') }}</h1>
          <p class="text-lg text-gray-600 dark:text-gray-300">
            {{ t('Download videos from your favorite platforms with ease') }}
          </p>
        </div>
        
        <section class="mb-10">
          <h2 class="text-2xl font-semibold text-gray-800 dark:text-white mb-4">{{ t('Video Downloaders') }}</h2>
          <p class="text-gray-600 dark:text-gray-300 mb-5">{{ t('Go to a dedicated guide for the platforms you use most.') }}</p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <router-link :to="localizedPath('/youtube-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('YouTube Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported YouTube videos') }}</span>
            </router-link>
            <router-link :to="localizedPath('/youtube-to-mp3')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('YouTube to MP3 Converter') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Extract audio tracks from public YouTube videos') }}</span>
            </router-link>
            <router-link :to="localizedPath('/youtube-to-mp4')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('YouTube to MP4 Converter') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Save public YouTube videos in 1080p HD or 4K MP4') }}</span>
            </router-link>
            <router-link :to="localizedPath('/youtube-shorts-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('YouTube Shorts Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Save public YouTube Shorts in HD MP4 or audio') }}</span>
            </router-link>
            <router-link :to="localizedPath('/pinterest-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Pinterest Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Save public Pinterest Video Pins in HD and 4K') }}</span>
            </router-link>
            <router-link :to="localizedPath('/tiktok-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('TikTok Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported TikTok videos') }}</span>
            </router-link>
            <router-link :to="localizedPath('/instagram-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Instagram Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported Reels and videos') }}</span>
            </router-link>
            <router-link :to="localizedPath('/instagram-story-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Instagram Story Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Check and save publicly accessible Instagram Stories') }}</span>
            </router-link>
            <router-link :to="localizedPath('/reddit-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Reddit Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Save public Reddit videos with sound when available') }}</span>
            </router-link>
            <router-link :to="localizedPath('/download-youtube-video')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Download YouTube Video') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Save a YouTube video as MP4, in HD when available') }}</span>
            </router-link>
            <router-link :to="localizedPath('/tiktok-no-watermark')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('TikTok No Watermark Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Check the formats available for a TikTok video first') }}</span>
            </router-link>
            <router-link :to="localizedPath('/video-downloader-no-watermark')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Video Downloader No Watermark') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('Check source formats across platforms') }}</span>
            </router-link>
            <router-link :to="localizedPath('/tiktok-video-download-no-watermark')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('TikTok Watermark-Free Download Guide') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('From the TikTok share link to the saved file') }}</span>
            </router-link>
            <router-link :to="localizedPath('/twitter-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Twitter / X Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported X / Twitter videos') }}</span>
            </router-link>
            <router-link :to="localizedPath('/facebook-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Facebook Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported Facebook videos and Reels') }}</span>
            </router-link>
            <router-link :to="localizedPath('/bilibili-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Bilibili Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported Bilibili videos') }}</span>
            </router-link>
            <router-link :to="localizedPath('/douyin-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Douyin Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported Douyin videos') }}</span>
            </router-link>
            <router-link :to="localizedPath('/xiaohongshu-video-downloader')" class="rounded-xl border border-gray-200 dark:border-gray-700 p-5 hover:border-[#f32b2b]/50 hover:bg-[#f32b2b]/5 transition-colors">
              <span class="font-semibold text-gray-800 dark:text-white">{{ t('Xiaohongshu Video Downloader') }}</span>
              <span class="mt-2 block text-sm text-gray-500 dark:text-gray-400">{{ t('How to save supported Xiaohongshu videos') }}</span>
            </router-link>
          </div>
        </section>
        <!-- 平台列表 -->
        <div class="space-y-8">
          <!-- 当前支持的平台 -->
          <div>
            <h2 class="text-2xl font-semibold text-gray-800 dark:text-white mb-6">{{ t('Currently Supported') }}</h2>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              <component
                :is="platform.to ? 'router-link' : 'div'"
                v-for="platform in platforms"
                :key="platform.name"
                v-bind="platform.to ? { to: localizedPath(platform.to) } : {}"
                class="flex flex-col items-center p-4 rounded-xl backdrop-blur-sm border border-white/5
                       hover:bg-[#f32b2b]/10 transition-all duration-300 group">
                <Icon :icon="platform.icon" class="w-10 h-10 mb-2 text-gray-600 dark:text-gray-300 group-hover:text-[#f32b2b] transition-colors" />
                <span class="text-sm font-medium text-center text-gray-600 dark:text-gray-300 group-hover:text-[#f32b2b] transition-colors">{{ t(platform.name) }}</span>
              </component>
            </div>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { t, localizedPath } from '@/i18n'
import Navigation from '../components/layout/Navigation.vue'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import { Icon } from '@iconify/vue'
import Footer from '../components/layout/Footer.vue'

const platforms: { name: string; icon: string; to?: string }[] = [
  // 主流国际平台
  { name: 'YouTube', icon: 'mdi:youtube', to: '/youtube-video-downloader' },
  { name: 'TikTok', icon: 'ic:baseline-tiktok', to: '/tiktok-video-downloader' },
  { name: 'Instagram', icon: 'mdi:instagram', to: '/instagram-video-downloader' },
  { name: 'Twitter', icon: 'mdi:twitter', to: '/twitter-video-downloader' },
  { name: 'Facebook', icon: 'mdi:facebook', to: '/facebook-video-downloader' },
  { name: 'Twitch', icon: 'mdi:twitch' },
  
  // 中国平台
  { name: 'Bilibili', icon: 'ri:bilibili-fill', to: '/bilibili-video-downloader' },
  { name: 'Youku', icon: 'ri:video-fill' },
  { name: 'iQIYI', icon: 'ri:play-circle-fill' },
  { name: 'Douyin', icon: 'ic:baseline-tiktok', to: '/douyin-video-downloader' },
  { name: 'WeChat', icon: 'ri:wechat-fill' },
  { name: 'Weibo', icon: 'ri:weibo-fill' },
  { name: 'Xiaohongshu', icon: 'ri:book-2-fill', to: '/xiaohongshu-video-downloader' },
  { name: 'Zhihu', icon: 'ri:zhihu-fill' },
  
  // 视频平台
  { name: 'Vimeo', icon: 'mdi:vimeo' },
  { name: 'Dailymotion', icon: 'simple-icons:dailymotion' },
  { name: 'Niconico', icon: 'simple-icons:niconico' },
  { name: 'Rutube', icon: 'ri:play-circle-fill' },
  { name: 'Vevo', icon: 'ri:music-fill' },
  
  // 社交平台
  { name: 'Reddit', icon: 'mdi:reddit', to: '/reddit-video-downloader' },
  { name: 'LinkedIn', icon: 'mdi:linkedin' },
  { name: 'Pinterest', icon: 'mdi:pinterest', to: '/pinterest-video-downloader' },
  { name: 'Tumblr', icon: 'mdi:tumblr' },
  { name: 'VK', icon: 'ri:vk-fill' },
  
  // 音频平台
  { name: 'Soundcloud', icon: 'mdi:soundcloud' },
  { name: 'Spotify', icon: 'mdi:spotify' },
  { name: 'Bandcamp', icon: 'ri:music-fill' },
  { name: 'QQ Music', icon: 'ri:qq-fill' },
  { name: 'NetEase Music', icon: 'ri:netease-cloud-music-fill' },
  
  // 直播平台
  { name: 'Huya', icon: 'ri:live-fill' },
  { name: 'Douyu', icon: 'ri:game-fill' },
  { name: 'Kuaishou', icon: 'ri:camera-fill' }
]
</script>
