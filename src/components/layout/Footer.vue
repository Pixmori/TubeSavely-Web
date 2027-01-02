<template>
  <footer class="relative z-10 w-full py-6 px-4 text-center text-sm text-gray-500 dark:text-gray-400">
    <nav class="mb-3 flex flex-wrap justify-center gap-x-5 gap-y-2" :aria-label="t('Video Downloaders')">
      <router-link :to="localizedPath('/download')" class="hover:text-[#f32b2b] transition-colors">{{ t('Download App') }}</router-link>
      <router-link :to="localizedPath('/platforms')" class="hover:text-[#f32b2b] transition-colors">{{ t('Supported Platforms') }}</router-link>
      <router-link :to="localizedPath('/youtube-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('YouTube Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/youtube-to-mp3')" class="hover:text-[#f32b2b] transition-colors">{{ t('YouTube to MP3 Converter') }}</router-link>
      <router-link :to="localizedPath('/youtube-to-mp4')" class="hover:text-[#f32b2b] transition-colors">{{ t('YouTube to MP4 Converter') }}</router-link>
      <router-link :to="localizedPath('/youtube-shorts-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('YouTube Shorts Downloader') }}</router-link>
      <router-link :to="localizedPath('/download-youtube-video')" class="hover:text-[#f32b2b] transition-colors">{{ t('Download YouTube Video as MP4') }}</router-link>
      <router-link :to="localizedPath('/tiktok-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('TikTok Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/tiktok-no-watermark')" class="hover:text-[#f32b2b] transition-colors">{{ t('TikTok No Watermark Downloader') }}</router-link>
      <router-link :to="localizedPath('/instagram-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Instagram Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/instagram-story-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Instagram Story Downloader') }}</router-link>
      <router-link :to="localizedPath('/pinterest-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Pinterest Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/reddit-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Reddit Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/twitter-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Twitter / X Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/facebook-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Facebook Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/bilibili-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Bilibili Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/douyin-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Douyin Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/xiaohongshu-video-downloader')" class="hover:text-[#f32b2b] transition-colors">{{ t('Xiaohongshu Video Downloader') }}</router-link>
      <router-link :to="localizedPath('/video-downloader-no-watermark')" class="hover:text-[#f32b2b] transition-colors">{{ t('Video Downloader No Watermark') }}</router-link>
    </nav>
    <p>&copy; {{ currentYear }} {{ t('TubeSavely. All rights reserved.') }}</p>
    <nav class="mt-2.5 flex flex-wrap justify-center gap-x-6 gap-y-2" :aria-label="t('Legal links')">
      <router-link :to="localizedPath('/terms')" class="hover:text-[#f32b2b] transition-colors">{{ t('Terms') }}</router-link>
      <router-link :to="localizedPath('/privacy')" class="hover:text-[#f32b2b] transition-colors">{{ t('Privacy') }}</router-link>
      <router-link :to="localizedPath('/data-deletion')" class="hover:text-[#f32b2b] transition-colors">{{ t('Data Deletion') }}</router-link>
      <a href="https://github.com/Pixmori/TubeSavely-Web" target="_blank" rel="noopener noreferrer" class="hover:text-[#f32b2b] transition-colors">GitHub</a>
    </nav>
    <div class="mt-4 flex flex-wrap items-center justify-center gap-3">
      <a href="https://twelve.tools" target="_blank" rel="noopener" title="Featured on Twelve Tools">
        <img src="https://twelve.tools/badge0-white.svg" alt="Featured on Twelve Tools" width="148" height="40" loading="lazy" />
      </a>
      <a href="https://startupfa.me" target="_blank" rel="noopener" title="Featured on Startup Fame">
        <img src="https://startupfa.me/badge?t=classic&theme=light" alt="TubeSavely - Featured on Startup Fame" width="127" height="40" loading="lazy" />
      </a>
      <a href="https://fazier.com" target="_blank" rel="noopener" title="Launched on Fazier">
        <img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light" alt="Launched on Fazier" height="40" loading="lazy" />
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { t, localizedPath } from '@/i18n'
const currentYear = new Date().getFullYear()
</script>
