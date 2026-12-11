export type Locale = 'en' | 'zh-CN'

export const siteOrigin = 'https://tubesavely.com'

interface PageVersion {
  path: string
  title: string
  description: string
  platform?: string
  indexable?: boolean
}

export interface SeoPage extends PageVersion {
  name: string
  locale: Locale
  alternates: Record<Locale, string>
}

function pagePair(name: string, en: PageVersion, zh: PageVersion): SeoPage[] {
  const alternates = { en: en.path, 'zh-CN': zh.path }
  return [
    { ...en, name, locale: 'en', alternates },
    { ...zh, name, locale: 'zh-CN', alternates },
  ]
}

export const seoPages: SeoPage[] = [
  ...pagePair('home', {
    path: '/', title: 'TubeSavely - Free Online Video Downloader',
    description: 'Save supported public videos with TubeSavely. Parse links in your browser or download the app to save, compress, and convert videos.',
  }, {
    path: '/zh-CN', title: 'TubeSavely - 免费在线视频下载',
    description: '使用 TubeSavely 免费在线下载公开视频，支持 YouTube、TikTok、Instagram 等平台，并提供客户端支持视频下载、压缩与格式转换。',
  }),
  ...pagePair('download', {
    path: '/download', title: 'Download TubeSavely App - Video Downloader & Converter',
    description: 'Download TubeSavely for Android, iOS, Windows, macOS, and Linux to save public videos and compress or convert video formats locally.',
  }, {
    path: '/zh-CN/download', title: '下载 TubeSavely 客户端 - 视频下载、压缩与格式转换',
    description: '下载 TubeSavely 移动端与桌面客户端，支持 Android、iOS、Windows、macOS 和 Linux，提供公开视频下载、视频压缩与格式转换功能。',
  }),
  ...pagePair('platforms', {
    path: '/platforms', title: 'Supported Video Download Platforms | TubeSavely',
    description: 'Browse video platforms supported by TubeSavely, including guides for YouTube, TikTok, Instagram, X/Twitter, Facebook, Bilibili, Douyin, and Xiaohongshu.',
  }, {
    path: '/zh-CN/platforms', title: '支持的视频下载平台 | TubeSavely',
    description: '查看 TubeSavely 支持的平台，获取 YouTube、TikTok、Instagram、X/Twitter、Facebook、Bilibili、抖音与小红书公开视频下载指南。',
  }),
  ...pagePair('about', {
    path: '/about', title: 'About TubeSavely | Video Downloader',
    description: 'Learn how TubeSavely works and explore its web client, mobile app, and media processing service.',
  }, {
    path: '/zh-CN/about', title: '关于 TubeSavely | 视频下载工具',
    description: '了解 TubeSavely 在线视频下载工具的工作原理，以及网页端、移动客户端和媒体处理服务的架构与使用规范。',
  }),
  ...pagePair('contact', {
    path: '/contact', title: 'Contact TubeSavely Support',
    description: 'Contact TubeSavely about download problems, account questions, or product feedback.',
  }, {
    path: '/zh-CN/contact', title: '联系 TubeSavely 支持',
    description: '通过官方反馈表单联系 TubeSavely 支持团队，咨询视频下载故障、账户与积分问题或提交产品改进建议。',
  }),
  ...pagePair('terms', {
    path: '/terms', title: 'Terms and Ethics of Use | TubeSavely',
    description: 'Read the TubeSavely terms of use for permitted downloads, user responsibilities, and service limits.',
  }, {
    path: '/zh-CN/terms', title: '使用条款与规范 | TubeSavely',
    description: '查阅 TubeSavely 使用条款与道德规范，了解允许的公开视频下载用途、版权责任、合理使用政策与服务限制。',
  }),
  ...pagePair('privacy', {
    path: '/privacy', title: 'Privacy Policy | TubeSavely',
    description: 'Read how TubeSavely collects, uses, and retains account information and service records.',
  }, {
    path: '/zh-CN/privacy', title: '隐私政策 | TubeSavely',
    description: '了解 TubeSavely 如何收集、使用、保护和保留账户信息与视频解析服务记录，以及你的隐私选择权。',
  }),
  ...pagePair('data-deletion', {
    path: '/data-deletion', title: 'Delete Your Account and Data | TubeSavely',
    description: 'Find out how to request deletion of your TubeSavely account and associated personal data.',
  }, {
    path: '/zh-CN/data-deletion', title: '删除账户和数据 | TubeSavely',
    description: '查看如何申请永久删除 TubeSavely 账户及关联个人数据，了解删除范围、处理周期与保留说明。',
  }),
  ...pagePair('youtube-video-downloader', {
    path: '/youtube-video-downloader', platform: 'youtube', title: 'YouTube Video Downloader - Free Online | TubeSavely',
    description: 'Download supported YouTube videos for free with TubeSavely. Paste a public video link, inspect available formats, and save MP4 or HD.',
  }, {
    path: '/youtube-shipin-xiazai', platform: 'youtube-zh', title: 'YouTube视频下载 - 免费在线下载 | TubeSavely',
    description: '免费在线下载 YouTube 视频，粘贴公开视频链接即可选择可用格式保存。无需安装软件，支持 MP4。',
  }),
  ...pagePair('tiktok-video-downloader', {
    path: '/tiktok-video-downloader', platform: 'tiktok', title: 'TikTok Video Downloader - Free Online | TubeSavely',
    description: 'Download supported TikTok videos for free with TubeSavely. Paste a public video link, review available formats, and save your video.',
  }, {
    path: '/zh-CN/tiktok-video-downloader', platform: 'tiktok-zh', title: 'TikTok 视频下载 - 免费在线工具 | TubeSavely',
    description: '粘贴公开的 TikTok 视频链接，即可在 TubeSavely 查看可用格式并保存视频。',
  }),
  ...pagePair('instagram-video-downloader', {
    path: '/instagram-video-downloader', platform: 'instagram', title: 'Instagram Video Downloader Without Watermark | TubeSavely',
    description: 'Check whether a public Instagram Reel or video is available without a watermark. TubeSavely shows the formats returned by the source.',
  }, {
    path: '/zh-CN/instagram-video-downloader', platform: 'instagram-zh', title: 'Instagram 视频下载与无水印格式 | TubeSavely',
    description: '解析公开的 Instagram 视频和 Reels。结果取决于来源提供的格式，可先检查是否有无水印选项。',
  }),
  ...pagePair('download-youtube-video', {
    path: '/download-youtube-video', platform: 'download-youtube-video',
    title: 'Download YouTube Video - Online MP4 Downloader | TubeSavely',
    description: 'Download YouTube videos for free with TubeSavely. Paste a public YouTube link and choose an available MP4 or HD format.',
  }, {
    path: '/zh-CN/download-youtube-video', platform: 'youtube-mp4-zh', title: '下载 YouTube 视频为 MP4 | TubeSavely',
    description: '在浏览器中将支持的 YouTube 视频下载为 MP4。查看可用的清晰度和格式，无需安装软件。',
  }),
  ...pagePair('tiktok-no-watermark', {
    path: '/tiktok-no-watermark', platform: 'tiktok-no-watermark', title: 'TikTok No Watermark Downloader - Free Online | TubeSavely',
    description: 'Check which formats are available for a public TikTok link. Watermark-free downloads depend on the formats the source provides.',
  }, {
    path: '/zh-CN/tiktok-no-watermark', platform: 'tiktok-no-watermark-zh', title: '查看 TikTok 无水印下载格式 | TubeSavely',
    description: '解析公开 TikTok 链接并检查来源提供的格式。只有来源提供无水印版本时，才能下载对应文件。',
  }),
  ...pagePair('video-downloader-no-watermark', {
    path: '/video-downloader-no-watermark', platform: 'watermark-formats',
    title: 'Video Downloader No Watermark - Source Formats | TubeSavely',
    description: 'Check for watermark-free video formats from public TikTok, Instagram, Threads, or Facebook links. Availability depends on the source.',
  }, {
    path: '/zh-CN/video-downloader-no-watermark', platform: 'watermark-formats-zh',
    title: '查看视频的无水印下载格式 | TubeSavely',
    description: '检查 TikTok、Instagram、Threads 或 Facebook 公开视频是否提供无水印下载格式，可用性取决于来源。',
  }),
  ...pagePair('tiktok-video-download-no-watermark', {
    path: '/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide',
    title: 'How to Save TikTok Videos Without Watermark | TubeSavely',
    description: 'Step-by-step guide to copying a TikTok share link, inspecting returned source formats, and locating the saved video on your device.',
  }, {
    path: '/zh-CN/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide-zh',
    title: 'TikTok 无水印格式下载操作指南 | TubeSavely',
    description: '了解如何复制 TikTok 分享链接、检查可用格式，并在来源提供无水印版本时保存文件。',
  }),
  ...pagePair('twitter-video-downloader', {
    path: '/twitter-video-downloader', platform: 'twitter',
    title: 'Twitter / X Video Downloader - Free Online | TubeSavely',
    description: 'Download public videos from X (Twitter) with TubeSavely. Paste a post link, review available MP4 resolutions, and save in your browser.',
  }, {
    path: '/zh-CN/twitter-video-downloader', platform: 'twitter-zh',
    title: 'Twitter / X 视频下载 - 免费在线保存 | TubeSavely',
    description: '免费在线解析公开的 X（Twitter）视频推文链接，查看可用 MP4 清晰度并在浏览器中保存视频。',
  }),
  ...pagePair('facebook-video-downloader', {
    path: '/facebook-video-downloader', platform: 'facebook',
    title: 'Facebook Video Downloader - Free Online | TubeSavely',
    description: 'Save public Facebook videos and Reels with TubeSavely. Paste a share link, check available source formats, and download online.',
  }, {
    path: '/zh-CN/facebook-video-downloader', platform: 'facebook-zh',
    title: 'Facebook 视频下载 - 免费在线工具 | TubeSavely',
    description: '粘贴公开的 Facebook 视频或 Reels 分享链接，查看来源提供的格式与清晰度并在线下载。',
  }),
  ...pagePair('bilibili-video-downloader', {
    path: '/bilibili-video-downloader', platform: 'bilibili',
    title: 'Bilibili Video Downloader - Free Online | TubeSavely',
    description: 'Download supported public Bilibili videos online with TubeSavely. Paste a video link, inspect available formats, and save to your device.',
  }, {
    path: '/zh-CN/bilibili-video-downloader', platform: 'bilibili-zh',
    title: 'Bilibili 哔哩哔哩视频下载 - 免费在线 | TubeSavely',
    description: '在线解析公开的 Bilibili（B站）视频链接，查看可用格式和清晰度并保存视频，无需安装软件。',
  }),
  ...pagePair('douyin-video-downloader', {
    path: '/douyin-video-downloader', platform: 'douyin',
    title: 'Douyin Video Downloader - Free Online | TubeSavely',
    description: 'Parse public Douyin share links with TubeSavely, check available source formats, and save supported videos directly in your browser.',
  }, {
    path: '/zh-CN/douyin-video-downloader', platform: 'douyin-zh',
    title: '抖音 Douyin 视频下载 - 免费在线解析 | TubeSavely',
    description: '粘贴公开的抖音分享文本或视频链接，查看来源提供的格式并在线保存视频，无需安装额外软件。',
  }),
  ...pagePair('xiaohongshu-video-downloader', {
    path: '/xiaohongshu-video-downloader', platform: 'xiaohongshu',
    title: 'Xiaohongshu Video Downloader - Free Online | TubeSavely',
    description: 'Save supported public Xiaohongshu (RED) videos with TubeSavely. Paste a share link, review available formats, and download online.',
  }, {
    path: '/zh-CN/xiaohongshu-video-downloader', platform: 'xiaohongshu-zh',
    title: '小红书视频下载 - 免费在线保存 | TubeSavely',
    description: '粘贴公开的小红书分享链接，查看来源返回的可用视频格式并直接在线保存，支持浏览器与客户端。',
  }),
]

const pagesByPath = new Map(seoPages.map(page => [page.path, page]))

export function getSeoPage(path: string) {
  return pagesByPath.get(path.replace(/\/$/, '') || '/')
}

export function getIndexAlternates(page: SeoPage) {
  const { en, 'zh-CN': zh } = page.alternates
  if (getSeoPage(en)?.indexable === false || getSeoPage(zh)?.indexable === false) return {}
  return { en, 'zh-CN': zh, 'x-default': en }
}
