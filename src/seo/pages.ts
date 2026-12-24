export type Locale = 'en' | 'zh-CN' | 'es' | 'fr' | 'ja' | 'zh-TW'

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
  alternates: Partial<Record<Locale, string>>
}

// One entry per locale that actually exists for the page. Locales without a
// version are absent from alternates, hreflang, and the sitemap; en is the
// x-default and must always be present.
function pageVersions(
  name: string,
  versions: { en: PageVersion } & Partial<Record<Exclude<Locale, 'en'>, PageVersion>>,
): SeoPage[] {
  const alternates = Object.fromEntries(
    Object.entries(versions).map(([locale, version]) => [locale, version.path]),
  ) as Partial<Record<Locale, string>>
  return Object.entries(versions).map(([locale, version]) => ({
    ...version,
    name,
    locale: locale as Locale,
    alternates,
  }))
}

export const seoPages: SeoPage[] = [
  ...pageVersions('home', {
    en: {
      path: '/', title: 'TubeSavely - Free Online Video Downloader & MP3/MP4',
      description: 'Free online video downloader for YouTube, TikTok, Instagram, Facebook, X, and Pinterest. Save HD/4K MP4 or audio, or get the open-source app.',
    },
    'zh-CN': {
      path: '/zh-CN', title: 'TubeSavely - 免费在线视频下载网站（MP4/MP3/4K）',
      description: '免费在线视频下载网站，支持 YouTube、推特/X、TikTok、Instagram、Facebook、Pinterest、B站、抖音与小红书公开视频解析下载，并提供开源客户端支持压缩与格式转换。',
    },
    es: {
      path: '/es', title: 'TubeSavely - Descargar videos gratis online MP3/MP4',
      description: 'Descarga videos gratis online de YouTube, TikTok, Instagram, Facebook, X y Pinterest. Guarda MP4 en HD/4K o audio, o instala la app de código abierto.',
    },
  }),
  ...pageVersions('download', {
    en: {
      path: '/download', title: 'Download TubeSavely App - Free Video Downloader APK',
      description: 'Download the open-source TubeSavely app from GitHub for Android APK, iOS, Windows, macOS, and Linux. Save HD/4K videos, extract MP3, and compress.',
    },
    'zh-CN': {
      path: '/zh-CN/download', title: '下载 TubeSavely 开源客户端 - Android APK 视频下载与转换工具',
      description: '从 GitHub 下载开源 TubeSavely 客户端，提供 Android APK、iOS、Windows、macOS 与 Linux 安装包，支持公开视频下载、MP3 音频提取、视频压缩与格式转换。',
    },
    es: {
      path: '/es/download', title: 'Descargar la app TubeSavely - APK gratis | TubeSavely',
      description: 'Descarga la app de código abierto TubeSavely desde GitHub para Android, iOS, Windows, macOS y Linux. Guarda videos HD/4K, extrae MP3 y comprime.',
    },
  }),
  ...pageVersions('platforms', {
    en: {
      path: '/platforms', title: 'Supported Video Download Platforms | TubeSavely',
      description: 'Browse supported platforms on TubeSavely: YouTube (MP3/MP4/Shorts), Pinterest, TikTok, Instagram, Facebook, X/Twitter, Reddit, Bilibili, Douyin, RedNote.',
    },
    'zh-CN': {
      path: '/zh-CN/platforms', title: '支持的视频下载平台 | TubeSavely',
      description: '查看 TubeSavely 支持的视频下载平台，包含 YouTube（MP3/MP4/Shorts）、Pinterest、推特/X、TikTok、Instagram、Facebook、Reddit、B站、抖音与小红书下载网站指南。',
    },
    es: {
      path: '/es/platforms', title: 'Plataformas compatibles para descargar videos | TubeSavely',
      description: 'Plataformas compatibles en TubeSavely: YouTube (MP3/MP4/Shorts), TikTok, Instagram, Facebook, X/Twitter, Pinterest, Reddit, Bilibili y más.',
    },
  }),
  ...pageVersions('about', {
    en: {
      path: '/about', title: 'About TubeSavely | Video Downloader',
      description: 'Learn how TubeSavely works and explore its web client, mobile app, and media processing service.',
    },
    'zh-CN': {
      path: '/zh-CN/about', title: '关于 TubeSavely | 视频下载工具',
      description: '了解 TubeSavely 在线视频下载工具的工作原理，以及网页端、移动客户端和媒体处理服务的架构与使用规范。',
    },
  }),
  ...pageVersions('contact', {
    en: {
      path: '/contact', title: 'Contact TubeSavely Support',
      description: 'Contact TubeSavely about download problems, account questions, or product feedback.',
    },
    'zh-CN': {
      path: '/zh-CN/contact', title: '联系 TubeSavely 支持',
      description: '通过官方反馈表单联系 TubeSavely 支持团队，咨询视频下载故障、账户与积分问题或提交产品改进建议。',
    },
  }),
  ...pageVersions('terms', {
    en: {
      path: '/terms', title: 'Terms and Ethics of Use | TubeSavely',
      description: 'Read the TubeSavely terms of use for permitted downloads, user responsibilities, and service limits.',
    },
    'zh-CN': {
      path: '/zh-CN/terms', title: '使用条款与规范 | TubeSavely',
      description: '查阅 TubeSavely 使用条款与道德规范，了解允许的公开视频下载用途、版权责任、合理使用政策与服务限制。',
    },
  }),
  ...pageVersions('privacy', {
    en: {
      path: '/privacy', title: 'Privacy Policy | TubeSavely',
      description: 'Read how TubeSavely collects, uses, and retains account information and service records.',
    },
    'zh-CN': {
      path: '/zh-CN/privacy', title: '隐私政策 | TubeSavely',
      description: '了解 TubeSavely 如何收集、使用、保护和保留账户信息与视频解析服务记录，以及你的隐私选择权。',
    },
  }),
  ...pageVersions('data-deletion', {
    en: {
      path: '/data-deletion', title: 'Delete Your Account and Data | TubeSavely',
      description: 'Find out how to request deletion of your TubeSavely account and associated personal data.',
    },
    'zh-CN': {
      path: '/zh-CN/data-deletion', title: '删除账户和数据 | TubeSavely',
      description: '查看如何申请永久删除 TubeSavely 账户及关联个人数据，了解删除范围、处理周期与保留说明。',
    },
  }),
  ...pageVersions('youtube-video-downloader', {
    en: {
      path: '/youtube-video-downloader', platform: 'youtube', title: 'YouTube Video Downloader - Free Online 4K & MP4',
      description: 'Free online YouTube video downloader. Paste a public link to inspect MP4, HD, 4K, and audio formats and save directly in your browser without software.',
    },
    'zh-CN': {
      path: '/youtube-shipin-xiazai', platform: 'youtube-zh', title: 'YouTube视频下载网站 - 免费在线高清 4K MP4 下载 | TubeSavely',
      description: '免费在线 YouTube 视频下载网站，粘贴公开视频链接即可解析下载 MP4、HD/4K 或纯音频，无需安装软件或浏览器扩展。',
    },
  }),
  ...pageVersions('youtube-to-mp3', {
    en: {
      path: '/youtube-to-mp3', platform: 'youtube-to-mp3', title: 'YouTube to MP3 Converter - Free Online Audio Downloader',
      description: 'Convert public YouTube videos to MP3 online for free. Paste a link and download a 192kbps MP3 in your browser — no sign-in or app required.',
    },
    'zh-CN': {
      path: '/zh-CN/youtube-to-mp3', platform: 'youtube-to-mp3-zh', title: 'YouTube 转 MP3 - 免费在线音频提取下载 | TubeSavely',
      description: '免费在线把公开 YouTube 视频转成 MP3：粘贴链接、选择音频轨道，即可在浏览器直接下载 192kbps MP3 文件，无需登录或安装客户端。',
    },
    es: {
      path: '/es/youtube-to-mp3', platform: 'youtube-to-mp3-es', title: 'YouTube a MP3 - Convertidor gratis online | TubeSavely',
      description: 'Convierte videos públicos de YouTube a MP3 gratis online. Pega el enlace y descarga música de YouTube en MP3 de 192 kbps, sin registrarte ni instalar nada.',
    },
  }),
  ...pageVersions('youtube-to-mp4', {
    en: {
      path: '/youtube-to-mp4', platform: 'youtube-to-mp4', title: 'YouTube to MP4 Converter - Free Online HD & 4K',
      description: 'Free online YouTube to MP4 converter and downloader. Paste a public link to inspect MP4, 1080p HD, and 4K formats and save directly in your browser.',
    },
    'zh-CN': {
      path: '/zh-CN/youtube-to-mp4', platform: 'youtube-to-mp4-zh', title: 'YouTube 转 MP4 - 免费在线高清 1080p/4K 下载 | TubeSavely',
      description: '免费在线 YouTube 转 MP4 下载网站，粘贴公开视频链接即可查看可用的 MP4、1080p 高清与 4K 格式并直接保存。',
    },
    es: {
      path: '/es/youtube-to-mp4', platform: 'youtube-to-mp4-es', title: 'YouTube a MP4 - Descargar videos en HD y 4K | TubeSavely',
      description: 'Convertidor de YouTube a MP4 gratis online. Pega un enlace público, revisa los formatos MP4 en 1080p HD y 4K disponibles y guarda el video en tu navegador.',
    },
  }),
  ...pageVersions('youtube-shorts-downloader', {
    en: {
      path: '/youtube-shorts-downloader', platform: 'youtube-shorts', title: 'YouTube Shorts Downloader - Free Online HD & MP3',
      description: 'Free online YouTube Shorts downloader. Paste a public Shorts link to inspect HD MP4, watermark-free source formats, or audio tracks in your browser.',
    },
    'zh-CN': {
      path: '/zh-CN/youtube-shorts-downloader', platform: 'youtube-shorts-zh', title: 'YouTube Shorts 短视频下载 - 免费在线高清保存 | TubeSavely',
      description: '免费在线下载公开 YouTube Shorts 短视频，粘贴链接即可查看高清 MP4、无水印源格式或音频轨道并直接保存。',
    },
  }),
  ...pageVersions('tiktok-video-downloader', {
    en: {
      path: '/tiktok-video-downloader', platform: 'tiktok', title: 'TikTok Video Downloader - Free Online HD & Audio',
      description: 'Free online TikTok video downloader. Paste a public link to check HD, 4K, no-watermark video, or audio formats returned by the source.',
    },
    'zh-CN': {
      path: '/zh-CN/tiktok-video-downloader', platform: 'tiktok-zh', title: 'TikTok 视频下载网站 - 免费在线高清与音频保存 | TubeSavely',
      description: '免费在线 TikTok 视频下载网站，粘贴公开视频链接即可查看 HD/4K、无水印或音频格式并保存，无需安装软件。',
    },
    es: {
      path: '/es/tiktok-video-downloader', platform: 'tiktok-es', title: 'Descargar video de TikTok gratis en HD | TubeSavely',
      description: 'Descarga videos públicos de TikTok gratis online. Pega el enlace y revisa los formatos en HD, 4K, sin marca de agua o solo audio que ofrece la fuente.',
    },
  }),
  ...pageVersions('instagram-video-downloader', {
    en: {
      path: '/instagram-video-downloader', platform: 'instagram', title: 'Instagram Reels & Video Downloader - Free HD Online',
      description: 'Free online Instagram Reels, video, and audio downloader. Paste a public share link to check HD and watermark-free formats provided by Instagram.',
    },
    'zh-CN': {
      path: '/zh-CN/instagram-video-downloader', platform: 'instagram-zh', title: 'Instagram Reels 和视频下载网站 - 免费高清无水印检查 | TubeSavely',
      description: '免费在线解析公开的 Instagram Reels、视频与音频。结果取决于来源提供的格式，可先检查高清与无水印选项。',
    },
    es: {
      path: '/es/instagram-video-downloader', platform: 'instagram-es', title: 'Descargar Reels y videos de Instagram en HD | TubeSavely',
      description: 'Descarga Reels y videos públicos de Instagram gratis online. Pega el enlace y revisa los formatos en HD y sin marca de agua que ofrece la fuente.',
    },
  }),
  ...pageVersions('instagram-story-downloader', {
    en: {
      path: '/instagram-story-downloader', platform: 'instagram-story', title: 'Instagram Story Downloader - Free Online Saver',
      description: 'Check and save publicly accessible Instagram Stories online for free. Paste a public Story link to inspect available HD video and audio formats.',
    },
    'zh-CN': {
      path: '/zh-CN/instagram-story-downloader', platform: 'instagram-story-zh', title: 'Instagram Story 下载 - 免费在线公开快拍保存 | TubeSavely',
      description: '免费在线查看并保存可公开访问的 Instagram Story 快拍，粘贴公开链接即可检查来源返回的高清视频与音频格式。',
    },
  }),
  ...pageVersions('pinterest-video-downloader', {
    en: {
      path: '/pinterest-video-downloader', platform: 'pinterest', title: 'Pinterest Video Downloader - Free Online HD & 4K',
      description: 'Free online Pinterest video downloader. Paste a public Pin link to inspect HD, 4K, and watermark-free MP4 formats and save directly in your browser.',
    },
    'zh-CN': {
      path: '/zh-CN/pinterest-video-downloader', platform: 'pinterest-zh', title: 'Pinterest 视频下载网站 - 免费在线高清 4K 保存 | TubeSavely',
      description: '免费在线 Pinterest 视频下载网站，粘贴公开 Pin 链接即可解析高清 HD/4K 与无水印 MP4 格式并保存，无需安装软件。',
    },
  }),
  ...pageVersions('reddit-video-downloader', {
    en: {
      path: '/reddit-video-downloader', platform: 'reddit', title: 'Reddit Video Downloader with Sound - Free Online',
      description: 'Free online Reddit video downloader. Paste a public Reddit post URL to inspect video and audio streams and save Reddit videos with sound when available.',
    },
    'zh-CN': {
      path: '/zh-CN/reddit-video-downloader', platform: 'reddit-zh', title: 'Reddit 视频下载（支持带声音） - 免费在线 | TubeSavely',
      description: '免费在线 Reddit 视频下载工具，粘贴公开帖子链接即可查看视频与音频流，在来源支持时保存带声音的 Reddit 视频。',
    },
  }),
  ...pageVersions('download-youtube-video', {
    en: {
      path: '/download-youtube-video', platform: 'download-youtube-video',
      title: 'Download YouTube Video Online Free in HD | TubeSavely',
      description: 'Download YouTube videos online for free. Paste a public link and choose MP4 or an HD format when the source offers it.',
    },
    'zh-CN': {
      path: '/zh-CN/download-youtube-video', platform: 'youtube-mp4-zh', title: '免费在线下载 YouTube 视频，支持高清 MP4 | TubeSavely',
      description: '在浏览器中将支持的 YouTube 视频下载为 MP4。查看可用的清晰度和格式，无需安装软件。',
    },
    es: {
      path: '/es/download-youtube-video', platform: 'download-youtube-video-es',
      title: 'Descargar videos de YouTube gratis en HD | TubeSavely',
      description: 'Descarga videos de YouTube gratis online. Pega un enlace público y elige MP4 o la calidad HD que ofrezca la fuente, sin instalar programas.',
    },
  }),
  ...pageVersions('tiktok-no-watermark', {
    en: {
      path: '/tiktok-no-watermark', platform: 'tiktok-no-watermark', title: 'TikTok No Watermark Downloader - Free Online | TubeSavely',
      description: 'Check which formats are available for a public TikTok link. Watermark-free downloads depend on the formats the source provides.',
    },
    'zh-CN': {
      path: '/zh-CN/tiktok-no-watermark', platform: 'tiktok-no-watermark-zh', title: '查看 TikTok 无水印下载格式 | TubeSavely',
      description: '解析公开 TikTok 链接并检查来源提供的格式。只有来源提供无水印版本时，才能下载对应文件。',
    },
  }),
  ...pageVersions('video-downloader-no-watermark', {
    en: {
      path: '/video-downloader-no-watermark', platform: 'watermark-formats',
      title: 'Video Downloader No Watermark - Source Formats | TubeSavely',
      description: 'Check for watermark-free video formats from public TikTok, Instagram, Threads, or Facebook links. Availability depends on the source.',
    },
    'zh-CN': {
      path: '/zh-CN/video-downloader-no-watermark', platform: 'watermark-formats-zh',
      title: '查看视频的无水印下载格式 | TubeSavely',
      description: '检查 TikTok、Instagram、Threads 或 Facebook 公开视频是否提供无水印下载格式，可用性取决于来源。',
    },
  }),
  ...pageVersions('tiktok-video-download-no-watermark', {
    en: {
      path: '/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide',
      title: 'How to Download TikTok Videos Without Watermark | TubeSavely',
      description: 'Step-by-step guide to copying a TikTok share link, inspecting returned source formats, and locating the saved video on your device.',
    },
    'zh-CN': {
      path: '/zh-CN/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide-zh',
      title: 'TikTok 无水印格式下载操作指南 | TubeSavely',
      description: '了解如何复制 TikTok 分享链接、检查可用格式，并在来源提供无水印版本时保存文件。',
    },
  }),
  ...pageVersions('twitter-video-downloader', {
    en: {
      path: '/twitter-video-downloader', platform: 'twitter',
      title: 'Twitter / X Video Downloader - Free Online HD & GIF',
      description: 'Free online Twitter and X video downloader. Paste a public post link to inspect HD MP4 or GIF formats and save X videos without watermark when available.',
    },
    'zh-CN': {
      path: '/zh-CN/twitter-video-downloader', platform: 'twitter-zh',
      title: '推特 / X 视频下载网站 - 免费在线解析下载 | TubeSavely',
      description: '免费在线推特（Twitter / X）视频下载网站与解析工具。粘贴公开推文链接，查看可用高清 MP4 或 GIF 格式并直接保存，无需安装软件。',
    },
  }),
  ...pageVersions('facebook-video-downloader', {
    en: {
      path: '/facebook-video-downloader', platform: 'facebook',
      title: 'Facebook Video Downloader - Free Online HD & 4K Reels',
      description: 'Free online Facebook video and Reels downloader. Paste a public link to check HD, 4K, and watermark-free source formats and save directly in your browser.',
    },
    'zh-CN': {
      path: '/zh-CN/facebook-video-downloader', platform: 'facebook-zh',
      title: 'Facebook 视频下载网站 - 免费在线高清 4K Reels 保存 | TubeSavely',
      description: '免费在线 Facebook 视频与 Reels 下载网站。粘贴公开分享链接，检查来源提供的 HD/4K 或无水印格式并直接保存到设备。',
    },
  }),
  ...pageVersions('bilibili-video-downloader', {
    en: {
      path: '/bilibili-video-downloader', platform: 'bilibili',
      title: 'Bilibili Video Downloader - Free Online HD & Audio',
      description: 'Free online Bilibili video downloader. Paste a public video link to inspect available HD, 4K, and audio formats and save directly in your browser.',
    },
    'zh-CN': {
      path: '/zh-CN/bilibili-video-downloader', platform: 'bilibili-zh',
      title: 'B站 / Bilibili 视频下载工具 - 免费在线解析 | TubeSavely',
      description: '免费在线 B站（Bilibili 哔哩哔哩）视频下载工具。粘贴公开视频链接，查看可用清晰度、4K 或纯音频格式并保存，无需安装软件。',
    },
  }),
  ...pageVersions('douyin-video-downloader', {
    en: {
      path: '/douyin-video-downloader', platform: 'douyin',
      title: 'Douyin Video Downloader - Free Online | TubeSavely',
      description: 'Parse public Douyin share links with TubeSavely, check available source formats, and save supported videos directly in your browser.',
    },
    'zh-CN': {
      path: '/zh-CN/douyin-video-downloader', platform: 'douyin-zh',
      title: '抖音 Douyin 视频下载网站 - 免费在线解析 | TubeSavely',
      description: '免费在线抖音视频下载网站，粘贴公开的抖音分享口令或视频链接，查看来源提供的格式并在线保存视频，无需安装软件。',
    },
  }),
  ...pageVersions('xiaohongshu-video-downloader', {
    en: {
      path: '/xiaohongshu-video-downloader', platform: 'xiaohongshu',
      title: 'RedNote / Xiaohongshu Video Downloader - Free HD 4K',
      description: 'Free online RedNote (Xiaohongshu) video downloader. Paste a public share link to check HD, 4K, and watermark-free source formats and save in your browser.',
    },
    'zh-CN': {
      path: '/zh-CN/xiaohongshu-video-downloader', platform: 'xiaohongshu-zh',
      title: '小红书视频下载网站 - 免费在线解析保存 | TubeSavely',
      description: '免费在线小红书（RedNote）视频下载网站。粘贴公开分享链接，查看来源返回的高清或无水印格式并直接在线保存，支持浏览器与客户端。',
    },
  }),
]

const pagesByPath = new Map(seoPages.map(page => [page.path, page]))

export function getSeoPage(path: string) {
  return pagesByPath.get(path.replace(/\/$/, '') || '/')
}

export function getIndexAlternates(page: SeoPage): Partial<Record<Locale | 'x-default', string>> {
  const entries = Object.entries(page.alternates).filter(
    ([, path]) => getSeoPage(path)?.indexable !== false,
  ) as [Locale, string][]
  const en = page.alternates.en
  if (!en || !entries.some(([locale]) => locale === 'en')) return {}
  return { ...Object.fromEntries(entries), 'x-default': en }
}
