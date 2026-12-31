export type Locale = 'en' | 'zh-CN' | 'es' | 'fr' | 'ja' | 'zh-TW'

export const siteOrigin = 'https://tubesavely.com'

interface PageVersion {
  path: string
  title: string
  description: string
  platform?: string
  indexable?: boolean
  /** YYYY-MM-DD of a verified, substantive update to this URL; omit if unknown. */
  lastModified?: string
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
    'zh-TW': {
      path: '/zh-TW', title: 'TubeSavely - 免費線上影片下載網站（MP4/MP3/4K）',
      description: '免費線上影片下載網站，支援 YouTube、X/Twitter、TikTok、Instagram、Facebook、Pinterest、B站、抖音與小紅書公開影片解析下載，並提供開源應用程式。',
    },
    es: {
      path: '/es', title: 'TubeSavely - Descargar videos gratis online MP3/MP4',
      description: 'Descarga videos gratis online de YouTube, TikTok, Instagram, Facebook, X y Pinterest. Guarda MP4 en HD/4K o audio, o instala la app de código abierto.',
    },
    fr: {
      path: '/fr', title: 'TubeSavely - Téléchargeur vidéo gratuit MP3/MP4',
      description: 'Téléchargez gratuitement des vidéos publiques de YouTube, TikTok, Instagram, Facebook, X et Pinterest en HD/4K MP4 ou audio, ou installez l\'app open source.',
    },
    ja: {
      path: '/ja', title: 'TubeSavely - 無料オンライン動画ダウンローダー (MP4/MP3)',
      description: 'YouTube・TikTok・Instagram・Facebook・X・Pinterest の公開動画を無料で HD/4K MP4 や音声として保存できるオンラインツール。オープンソースアプリも提供。',
    },
  }),
  ...pageVersions('download', {
    en: {
      path: '/download', title: 'Open-Source Video Downloader App | TubeSavely',
      description: 'Get TubeSavely for Android APK, iOS IPA, Windows, macOS and Linux. Browse GitHub releases, check installation notes, compress and convert videos.',
      lastModified: '2026-12-31',
    },
    'zh-CN': {
      path: '/zh-CN/download', title: '下载 TubeSavely 开源客户端 - Android APK 视频下载与转换工具',
      description: '从 GitHub 下载开源 TubeSavely 客户端，提供 Android APK、iOS、Windows、macOS 与 Linux 安装包，支持公开视频下载、MP3 音频提取、视频压缩与格式转换。',
    },
    'zh-TW': {
      path: '/zh-TW/download', title: '下載 TubeSavely 開源應用程式 - Android APK 影片下載工具',
      description: '從 GitHub 下載開源 TubeSavely 應用程式，提供 Android APK、iOS、Windows、macOS 與 Linux 安裝檔，支援公開影片下載、MP3 音訊擷取、壓縮與轉檔。',
    },
    es: {
      path: '/es/download', title: 'Descargar la app TubeSavely - APK gratis',
      description: 'Descarga la app de código abierto TubeSavely desde GitHub para Android, iOS, Windows, macOS y Linux. Guarda videos HD/4K, extrae MP3 y comprime.',
    },
    fr: {
      path: '/fr/download', title: 'Télécharger l\'app TubeSavely - APK gratuit',
      description: 'Téléchargez l\'application open source TubeSavely depuis GitHub pour Android APK, iOS, Windows, macOS et Linux. Téléchargez, compressez et convertissez.',
    },
    ja: {
      path: '/ja/download', title: 'TubeSavely アプリをダウンロード - 無料 APK',
      description: 'GitHub からオープンソースの TubeSavely アプリ（Android APK、iOS、Windows、macOS、Linux）をダウンロード。動画保存・MP3 抽出・圧縮・変換に対応。',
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
    'zh-TW': {
      path: '/zh-TW/platforms', title: '支援的影片下載平台 | TubeSavely',
      description: '瀏覽 TubeSavely 支援的影片下載平台，包含 YouTube（MP3/MP4/Shorts）、Pinterest、X/Twitter、TikTok、Instagram、Facebook、Reddit、B站、抖音與小紅書。',
    },
    es: {
      path: '/es/platforms', title: 'Plataformas compatibles para descargar videos | TubeSavely',
      description: 'Plataformas compatibles en TubeSavely: YouTube (MP3/MP4/Shorts), TikTok, Instagram, Facebook, X/Twitter, Pinterest, Reddit, Bilibili y más.',
    },
    fr: {
      path: '/fr/platforms', title: 'Plateformes compatibles | TubeSavely',
      description: 'Découvrez les plateformes prises en charge par TubeSavely : YouTube (MP3/MP4/Shorts), TikTok, Instagram, Facebook, X/Twitter, Pinterest, Reddit et plus.',
    },
    ja: {
      path: '/ja/platforms', title: '対応プラットフォーム一覧 | TubeSavely',
      description: 'TubeSavely が対応する動画サイト一覧：YouTube（MP3/MP4/Shorts）、TikTok、Instagram、Facebook、X/Twitter、Pinterest、Reddit、Bilibili など。',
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
    'zh-TW': {
      path: '/zh-TW/about', title: '關於 TubeSavely | 影片下載工具',
      description: '了解 TubeSavely 線上影片下載工具的運作方式，以及網頁版、行動應用程式與媒體處理服務的使用規範。',
    },
    es: {
      path: '/es/about', title: 'Acerca de TubeSavely | Descargador de videos',
      description: 'Conoce cómo funciona TubeSavely y explora su cliente web, la app móvil y de escritorio y el servicio de procesamiento multimedia.',
    },
    fr: {
      path: '/fr/about', title: 'À propos de TubeSavely | Téléchargeur vidéo',
      description: 'Découvrez comment fonctionne TubeSavely ainsi que son client web, son application mobile et bureau et son service multimédia.',
    },
    ja: {
      path: '/ja/about', title: 'TubeSavely について | 動画ダウンローダー',
      description: 'TubeSavely の仕組み、Web クライアント、モバイル・デスクトップアプリ、メディア処理サービスの概要をご紹介します。',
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
    'zh-TW': {
      path: '/zh-TW/contact', title: '聯絡 TubeSavely 支援團隊',
      description: '透過官方意見回饋表單聯絡 TubeSavely 支援團隊，詢問影片下載問題、帳戶相關疑問或提交功能建議。',
    },
    es: {
      path: '/es/contact', title: 'Contactar al soporte de TubeSavely',
      description: 'Contacta a TubeSavely sobre problemas de descarga, consultas de tu cuenta o sugerencias para mejorar el servicio.',
    },
    fr: {
      path: '/fr/contact', title: 'Contacter le support TubeSavely',
      description: 'Contactez TubeSavely pour tout problème de téléchargement, question liée à votre compte ou suggestion d\'amélioration.',
    },
    ja: {
      path: '/ja/contact', title: 'TubeSavely サポートへのお問い合わせ',
      description: 'ダウンロードの不具合、アカウントに関するご質問、機能改善のご要望を TubeSavely サポートチームにお送りください。',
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
    'zh-TW': {
      path: '/zh-TW/terms', title: '使用條款與規範 | TubeSavely',
      description: '查閱 TubeSavely 使用條款與道德規範，了解允許的公開影片下載用途、著作權責任、合理使用原則與服務限制。',
    },
    es: {
      path: '/es/terms', title: 'Términos y ética de uso | TubeSavely',
      description: 'Consulta los términos de uso de TubeSavely sobre descargas permitidas, responsabilidades del usuario y límites del servicio.',
    },
    fr: {
      path: '/fr/terms', title: 'Conditions et éthique d\'utilisation | TubeSavely',
      description: 'Consultez les conditions d\'utilisation de TubeSavely concernant les téléchargements autorisés, vos responsabilités et les limites du service.',
    },
    ja: {
      path: '/ja/terms', title: '利用規約と倫理規定 | TubeSavely',
      description: 'TubeSavely の利用規約と倫理規定をご確認いただけます。許可される利用範囲、著作権に関する責任、サービスの制限について案内しています。',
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
    'zh-TW': {
      path: '/zh-TW/privacy', title: '隱私權政策 | TubeSavely',
      description: '了解 TubeSavely 如何收集、使用、保護與保留帳戶資訊及影片解析服務紀錄，以及您的隱私權選擇。',
    },
    es: {
      path: '/es/privacy', title: 'Política de privacidad | TubeSavely',
      description: 'Lee cómo TubeSavely recopila, utiliza, protege y conserva la información de tu cuenta y los registros del servicio.',
    },
    fr: {
      path: '/fr/privacy', title: 'Politique de confidentialité | TubeSavely',
      description: 'Découvrez comment TubeSavely collecte, utilise, protège et conserve les données de votre compte et les journaux du service.',
    },
    ja: {
      path: '/ja/privacy', title: 'プライバシーポリシー | TubeSavely',
      description: 'TubeSavely におけるアカウント情報およびサービス利用記録の収集・利用・保護・保管方針をご確認いただけます。',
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
    'zh-TW': {
      path: '/zh-TW/data-deletion', title: '刪除帳戶與資料 | TubeSavely',
      description: '查看如何申請永久刪除 TubeSavely 帳戶及相關個人資料，了解刪除範圍與保留說明。',
    },
    es: {
      path: '/es/data-deletion', title: 'Eliminar tu cuenta y datos | TubeSavely',
      description: 'Descubre cómo solicitar la eliminación de tu cuenta de TubeSavely y de tus datos personales asociados.',
    },
    fr: {
      path: '/fr/data-deletion', title: 'Supprimer votre compte et vos données | TubeSavely',
      description: 'Découvrez comment demander la suppression de votre compte TubeSavely et de vos données personnelles associées.',
    },
    ja: {
      path: '/ja/data-deletion', title: 'アカウントとデータの削除 | TubeSavely',
      description: 'TubeSavely のアカウントおよび関連する個人データの削除申請方法と、削除・保持される情報の範囲をご案内します。',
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
    'zh-TW': {
      path: '/zh-TW/youtube-video-downloader', platform: 'youtube-zh-tw', title: 'YouTube 影片下載 - 免費線上 4K MP4 | TubeSavely',
      description: '免費線上 YouTube 影片下載工具，貼上公開連結即可解析 MP4、HD/4K 與純音訊格式並於瀏覽器直接儲存。',
    },
    es: {
      path: '/es/youtube-video-downloader', platform: 'youtube-es', title: 'Descargar videos de YouTube - 4K y MP4 gratis',
      description: 'Descargador de videos de YouTube gratis online. Pega un enlace público para revisar formatos MP4, HD, 4K y audio y guardarlos en tu navegador.',
    },
    fr: {
      path: '/fr/youtube-video-downloader', platform: 'youtube-fr', title: 'Télécharger vidéo YouTube - 4K et MP4 gratuit',
      description: 'Téléchargeur vidéo YouTube gratuit en ligne. Collez un lien public pour inspecter les formats MP4, HD, 4K et audio directement dans le navigateur.',
    },
    ja: {
      path: '/ja/youtube-video-downloader', platform: 'youtube-ja', title: 'YouTube 動画ダウンロード - 無料 4K/MP4 保存 | TubeSavely',
      description: '無料のオンライン YouTube 動画ダウンローダー。公開リンクを貼るだけで MP4・HD/4K・音声形式を確認し、ブラウザで直接保存できます。',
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
    'zh-TW': {
      path: '/zh-TW/youtube-to-mp3', platform: 'youtube-to-mp3-zh-tw', title: 'YouTube 轉 MP3 - 免費線上音訊下載 | TubeSavely',
      description: '免費線上將公開 YouTube 影片轉成 MP3：貼上連結並選擇音訊軌，即可在瀏覽器下載 192kbps MP3 檔案。',
    },
    es: {
      path: '/es/youtube-to-mp3', platform: 'youtube-to-mp3-es', title: 'YouTube a MP3 - Convertidor gratis online | TubeSavely',
      description: 'Convierte videos públicos de YouTube a MP3 gratis online. Pega el enlace y descarga música de YouTube en MP3 de 192 kbps, sin registrarte ni instalar nada.',
    },
    fr: {
      path: '/fr/youtube-to-mp3', platform: 'youtube-to-mp3-fr', title: 'YouTube en MP3 - Convertisseur gratuit | TubeSavely',
      description: 'Convertissez gratuitement des vidéos YouTube publiques en MP3 en ligne. Collez le lien et téléchargez un fichier MP3 192 kbps sans inscription.',
    },
    ja: {
      path: '/ja/youtube-to-mp3', platform: 'youtube-to-mp3-ja', title: 'YouTube MP3 変換 - 無料音声ダウンロード | TubeSavely',
      description: '公開 YouTube 動画を無料で MP3 に変換。リンクを貼って音声トラックを選ぶだけで、ブラウザから 192kbps MP3 を保存できます。',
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
    'zh-TW': {
      path: '/zh-TW/youtube-to-mp4', platform: 'youtube-to-mp4-zh-tw', title: 'YouTube 轉 MP4 - 免費 1080p/4K 下載 | TubeSavely',
      description: '免費線上 YouTube 轉 MP4 工具，貼上公開連結即可檢視可用的 MP4、1080p HD 與 4K 格式並直接下載。',
    },
    es: {
      path: '/es/youtube-to-mp4', platform: 'youtube-to-mp4-es', title: 'YouTube a MP4 - Descargar videos en HD y 4K | TubeSavely',
      description: 'Convertidor de YouTube a MP4 gratis online. Pega un enlace público, revisa los formatos MP4 en 1080p HD y 4K disponibles y guarda el video en tu navegador.',
    },
    fr: {
      path: '/fr/youtube-to-mp4', platform: 'youtube-to-mp4-fr', title: 'YouTube en MP4 - Télécharger en HD et 4K | TubeSavely',
      description: 'Convertisseur YouTube en MP4 gratuit en ligne. Collez un lien public pour vérifier les formats MP4 1080p HD et 4K disponibles dans votre navigateur.',
    },
    ja: {
      path: '/ja/youtube-to-mp4', platform: 'youtube-to-mp4-ja', title: 'YouTube MP4 変換 - HD/4K 無料保存 | TubeSavely',
      description: '無料の YouTube MP4 変換・ダウンローダー。公開リンクを貼って 1080p HD や 4K の MP4 形式を確認し、そのまま保存できます。',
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
    'zh-TW': {
      path: '/zh-TW/youtube-shorts-downloader', platform: 'youtube-shorts-zh-tw', title: 'YouTube Shorts 下載 - 免費高畫質保存 | TubeSavely',
      description: '免費線上下載公開 YouTube Shorts 短影片，貼上連結即可檢視 HD MP4 或音訊軌並於瀏覽器直接儲存。',
    },
    es: {
      path: '/es/youtube-shorts-downloader', platform: 'youtube-shorts-es', title: 'Descargar YouTube Shorts gratis en HD | TubeSavely',
      description: 'Descarga YouTube Shorts públicos gratis online. Pega el enlace para revisar formatos MP4 en HD o pistas de audio y guardarlo en tu navegador.',
    },
    fr: {
      path: '/fr/youtube-shorts-downloader', platform: 'youtube-shorts-fr', title: 'Télécharger YouTube Shorts en HD | TubeSavely',
      description: 'Téléchargez gratuitement des YouTube Shorts publics en ligne. Collez le lien pour vérifier les formats MP4 HD ou pistes audio disponibles.',
    },
    ja: {
      path: '/ja/youtube-shorts-downloader', platform: 'youtube-shorts-ja', title: 'YouTube Shorts ダウンロード - HD/MP3 | TubeSavely',
      description: '公開 YouTube Shorts を無料で保存。リンクを貼るだけで HD MP4 や音声トラックを確認し、ブラウザからダウンロードできます。',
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
    'zh-TW': {
      path: '/zh-TW/tiktok-video-downloader', platform: 'tiktok-zh-tw', title: 'TikTok 影片下載 - 免費高畫質與音訊 | TubeSavely',
      description: '免費線上 TikTok 影片下載工具，貼上公開連結即可檢視 HD/4K、無浮水印或音訊格式並儲存。',
    },
    es: {
      path: '/es/tiktok-video-downloader', platform: 'tiktok-es', title: 'Descargar video de TikTok gratis en HD | TubeSavely',
      description: 'Descarga videos públicos de TikTok gratis online. Pega el enlace y revisa los formatos en HD, 4K, sin marca de agua o solo audio que ofrece la fuente.',
    },
    fr: {
      path: '/fr/tiktok-video-downloader', platform: 'tiktok-fr', title: 'Télécharger vidéo TikTok en HD gratuit | TubeSavely',
      description: 'Téléchargez gratuitement des vidéos publiques TikTok en ligne. Collez le lien pour vérifier les formats HD, 4K, sans filigrane ou audio disponibles.',
    },
    ja: {
      path: '/ja/tiktok-video-downloader', platform: 'tiktok-ja', title: 'TikTok 動画ダウンロード - 無料 HD/音声 | TubeSavely',
      description: '無料のオンライン TikTok 動画ダウンローダー。公開リンクを貼って HD・4K・透かしなし・音声形式を確認し保存できます。',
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
    'zh-TW': {
      path: '/zh-TW/instagram-video-downloader', platform: 'instagram-zh-tw', title: 'Instagram Reels 影片下載 - 免費高畫質 | TubeSavely',
      description: '免費線上解析公開 Instagram Reels、影片與音訊，依來源格式檢視高畫質與無浮水印選項。',
    },
    es: {
      path: '/es/instagram-video-downloader', platform: 'instagram-es', title: 'Descargar Reels y videos de Instagram en HD | TubeSavely',
      description: 'Descarga Reels y videos públicos de Instagram gratis online. Pega el enlace y revisa los formatos en HD y sin marca de agua que ofrece la fuente.',
    },
    fr: {
      path: '/fr/instagram-video-downloader', platform: 'instagram-fr', title: 'Télécharger Reels et vidéos Instagram HD | TubeSavely',
      description: 'Téléchargez gratuitement des Reels et vidéos publiques Instagram. Collez le lien pour vérifier les formats HD et sans filigrane fournis par la source.',
    },
    ja: {
      path: '/ja/instagram-video-downloader', platform: 'instagram-ja', title: 'Instagram リール・動画ダウンロード HD | TubeSavely',
      description: '公開 Instagram リール・動画・音声を無料で確認・保存。リンクを貼って HD や透かしなし形式の利用可否をチェックできます。',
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
    'zh-TW': {
      path: '/zh-TW/instagram-story-downloader', platform: 'instagram-story-zh-tw', title: 'Instagram 限時動態下載 - 免費線上保存 | TubeSavely',
      description: '免費線上檢視並儲存可公開存取的 Instagram 限時動態，貼上連結即可確認高畫質影片與音訊格式。',
    },
    es: {
      path: '/es/instagram-story-downloader', platform: 'instagram-story-es', title: 'Descargar historias de Instagram gratis | TubeSavely',
      description: 'Consulta y guarda historias públicas de Instagram gratis online. Pega el enlace para revisar los formatos de video HD y audio disponibles.',
    },
    fr: {
      path: '/fr/instagram-story-downloader', platform: 'instagram-story-fr', title: 'Télécharger Stories Instagram gratuit | TubeSavely',
      description: 'Consultez et enregistrez gratuitement des Stories publiques Instagram. Collez le lien pour vérifier les formats vidéo HD et audio disponibles.',
    },
    ja: {
      path: '/ja/instagram-story-downloader', platform: 'instagram-story-ja', title: 'Instagram ストーリー保存 - 無料ツール | TubeSavely',
      description: '公開設定の Instagram ストーリーを無料で確認・保存。リンクを貼って利用可能な HD 動画・音声形式をチェックできます。',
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
    'zh-TW': {
      path: '/zh-TW/pinterest-video-downloader', platform: 'pinterest-zh-tw', title: 'Pinterest 影片下載 - 免費 HD/4K 保存 | TubeSavely',
      description: '免費線上 Pinterest 影片下載工具，貼上公開 Pin 連結即可解析 HD/4K 與無浮水印 MP4 格式並儲存。',
    },
    es: {
      path: '/es/pinterest-video-downloader', platform: 'pinterest-es', title: 'Descargar videos de Pinterest en HD y 4K | TubeSavely',
      description: 'Descarga videos públicos de Pinterest gratis online. Pega el enlace del Pin para revisar formatos MP4 en HD, 4K o sin marca de agua.',
    },
    fr: {
      path: '/fr/pinterest-video-downloader', platform: 'pinterest-fr', title: 'Télécharger vidéo Pinterest HD et 4K | TubeSavely',
      description: 'Téléchargez gratuitement des vidéos publiques Pinterest. Collez le lien du Pin pour inspecter les formats MP4 HD, 4K ou sans filigrane.',
    },
    ja: {
      path: '/ja/pinterest-video-downloader', platform: 'pinterest-ja', title: 'Pinterest 動画ダウンロード HD/4K 無料 | TubeSavely',
      description: '公開 Pinterest 動画ピンを無料で保存。リンクを貼るだけで HD・4K・透かしなし MP4 形式を確認し保存できます。',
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
    'zh-TW': {
      path: '/zh-TW/reddit-video-downloader', platform: 'reddit-zh-tw', title: 'Reddit 影片下載（含聲音） - 免費線上 | TubeSavely',
      description: '免費線上 Reddit 影片下載工具，貼上公開貼文連結即可檢視影片與音訊串流，並儲存有聲影片。',
    },
    es: {
      path: '/es/reddit-video-downloader', platform: 'reddit-es', title: 'Descargar videos de Reddit con sonido | TubeSavely',
      description: 'Descarga videos públicos de Reddit gratis online. Pega el enlace de la publicación para revisar flujos de video y audio y guardarlos con sonido.',
    },
    fr: {
      path: '/fr/reddit-video-downloader', platform: 'reddit-fr', title: 'Télécharger vidéo Reddit avec son | TubeSavely',
      description: 'Téléchargez gratuitement des vidéos publiques Reddit. Collez le lien du post pour inspecter les flux vidéo et audio et les sauvegarder avec le son.',
    },
    ja: {
      path: '/ja/reddit-video-downloader', platform: 'reddit-ja', title: 'Reddit 動画ダウンロード（音声付き）無料 | TubeSavely',
      description: '公開 Reddit 投稿の動画を無料で保存。URL を貼って映像・音声ストリームを確認し、対応時は音声付きで保存できます。',
    },
  }),
  ...pageVersions('download-youtube-video', {
    en: {
      path: '/download-youtube-video', platform: 'download-youtube-video',
      title: 'How to Save a YouTube Video: Format Guide | TubeSavely',
      description: 'Learn to save authorized videos, check available formats, troubleshoot missing audio and locate the saved file on your device.',
      lastModified: '2026-12-31',
    },
    'zh-CN': {
      path: '/zh-CN/download-youtube-video', platform: 'youtube-mp4-zh', title: 'YouTube 视频保存指南：格式、音频和文件检查 | TubeSavely',
      description: '保存有权下载的视频时，检查可用格式、缺失音频、存储空间及下载完成后的播放情况。',
      lastModified: '2026-12-31',
    },
    'zh-TW': {
      path: '/zh-TW/download-youtube-video', platform: 'download-youtube-video-zh-tw', title: 'YouTube 影片儲存指南：格式、音訊與檔案檢查 | TubeSavely',
      description: '儲存有權下載的影片時，檢查可用格式、缺少音訊、儲存空間及下載後的播放情況。',
      lastModified: '2026-12-31',
    },
    es: {
      path: '/es/download-youtube-video', platform: 'download-youtube-video-es',
      title: 'Cómo guardar un video de YouTube: guía de formatos | TubeSavely',
      description: 'Guía para guardar videos autorizados: revisa los formatos disponibles, resuelve problemas de audio y encuentra el archivo guardado.',
      lastModified: '2026-12-31',
    },
    fr: {
      path: '/fr/download-youtube-video', platform: 'download-youtube-video-fr',
      title: 'Enregistrer une vidéo YouTube : guide des formats | TubeSavely',
      description: 'Guide pour enregistrer les vidéos autorisées : vérifiez les formats, résolvez les problèmes audio et retrouvez le fichier enregistré.',
      lastModified: '2026-12-31',
    },
    ja: {
      path: '/ja/download-youtube-video', platform: 'download-youtube-video-ja',
      title: 'YouTube 動画の保存ガイド：形式・音声・ファイル確認 | TubeSavely',
      description: '保存する権利がある動画について、利用可能な形式や音声を確認し、保存したファイルを再生する手順を紹介します。',
      lastModified: '2026-12-31',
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
    'zh-TW': {
      path: '/zh-TW/tiktok-no-watermark', platform: 'tiktok-no-watermark-zh-tw', title: '檢視 TikTok 無浮水印下載格式 | TubeSavely',
      description: '解析公開 TikTok 連結並檢查來源提供的格式，僅在來源提供無浮水印版本時才能下載對應檔案。',
    },
    es: {
      path: '/es/tiktok-no-watermark', platform: 'tiktok-no-watermark-es', title: 'TikTok sin marca de agua - Ver formatos | TubeSavely',
      description: 'Analiza un enlace público de TikTok y comprueba los formatos disponibles. Las descargas sin marca de agua dependen de lo que ofrezca la fuente.',
    },
    fr: {
      path: '/fr/tiktok-no-watermark', platform: 'tiktok-no-watermark-fr', title: 'TikTok sans filigrane - Voir les formats | TubeSavely',
      description: 'Analysez un lien TikTok public pour vérifier les formats disponibles. Le téléchargement sans filigrane dépend de ce que fournit la source.',
    },
    ja: {
      path: '/ja/tiktok-no-watermark', platform: 'tiktok-no-watermark-ja', title: 'TikTok 透かしなし形式を確認 | TubeSavely',
      description: '公開 TikTok リンクの利用可能な形式を確認できます。透かしなし保存の可否はソース側の提供形式に依存します。',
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
    'zh-TW': {
      path: '/zh-TW/video-downloader-no-watermark', platform: 'watermark-formats-zh-tw',
      title: '檢視影片的無浮水印下載格式 | TubeSavely',
      description: '檢查 TikTok、Instagram、Threads 或 Facebook 公開影片是否提供無浮水印格式，實際可用性依來源而定。',
    },
    es: {
      path: '/es/video-downloader-no-watermark', platform: 'watermark-formats-es',
      title: 'Descargar videos sin marca de agua | TubeSavely',
      description: 'Comprueba si un video público de TikTok, Instagram, Threads o Facebook ofrece formatos sin marca de agua. La disponibilidad depende de la fuente.',
    },
    fr: {
      path: '/fr/video-downloader-no-watermark', platform: 'watermark-formats-fr',
      title: 'Télécharger vidéo sans filigrane | TubeSavely',
      description: 'Vérifiez si une vidéo publique TikTok, Instagram, Threads ou Facebook propose un format sans filigrane selon la source.',
    },
    ja: {
      path: '/ja/video-downloader-no-watermark', platform: 'watermark-formats-ja',
      title: '透かしなし動画形式をチェック | TubeSavely',
      description: 'TikTok・Instagram・Threads・Facebook の公開動画に透かしなし形式があるか確認できます。利用可否は配信元によります。',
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
    'zh-TW': {
      path: '/zh-TW/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide-zh-tw',
      title: 'TikTok 無浮水印格式下載教學 | TubeSavely',
      description: '了解如何複製 TikTok 分享連結、檢視可用格式，並在來源提供無浮水印版本時儲存檔案。',
    },
    es: {
      path: '/es/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide-es',
      title: 'Cómo descargar TikTok sin marca de agua | TubeSavely',
      description: 'Guía paso a paso para copiar un enlace de TikTok, revisar los formatos devueltos por la fuente y guardar el video en tu dispositivo.',
    },
    fr: {
      path: '/fr/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide-fr',
      title: 'Comment télécharger TikTok sans filigrane | TubeSavely',
      description: 'Guide étape par étape pour copier un lien TikTok, inspecter les formats fournis par la source et retrouver la vidéo enregistrée.',
    },
    ja: {
      path: '/ja/tiktok-video-download-no-watermark', platform: 'tiktok-watermark-guide-ja',
      title: 'TikTok を透かしなしで保存する手順ガイド | TubeSavely',
      description: 'TikTok の共有リンクをコピーし、取得した形式を確認して端末に保存するまでの手順を解説します。',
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
    'zh-TW': {
      path: '/zh-TW/twitter-video-downloader', platform: 'twitter-zh-tw',
      title: 'Twitter / X 影片下載 - 免費 HD 與 GIF | TubeSavely',
      description: '免費線上 Twitter / X 影片下載工具，貼上公開貼文連結即可檢視 HD MP4 或 GIF 格式並直接儲存。',
    },
    es: {
      path: '/es/twitter-video-downloader', platform: 'twitter-es',
      title: 'Descargar videos de Twitter / X en HD | TubeSavely',
      description: 'Descarga videos y GIF públicos de Twitter y X gratis online. Pega el enlace de la publicación para revisar formatos MP4 en HD y guardarlos.',
    },
    fr: {
      path: '/fr/twitter-video-downloader', platform: 'twitter-fr',
      title: 'Télécharger vidéo Twitter / X en HD | TubeSavely',
      description: 'Téléchargez gratuitement des vidéos et GIF publics de Twitter / X. Collez le lien du post pour vérifier les formats MP4 HD disponibles.',
    },
    ja: {
      path: '/ja/twitter-video-downloader', platform: 'twitter-ja',
      title: 'Twitter / X 動画・GIF ダウンロード HD | TubeSavely',
      description: '公開 Twitter / X 投稿の動画や GIF を無料で保存。リンクを貼って HD MP4 形式を確認しそのままダウンロードできます。',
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
    'zh-TW': {
      path: '/zh-TW/facebook-video-downloader', platform: 'facebook-zh-tw',
      title: 'Facebook 影片與 Reels 下載 - HD/4K | TubeSavely',
      description: '免費線上 Facebook 影片與 Reels 下載工具，貼上公開分享連結即可檢視 HD/4K 或無浮水印格式。',
    },
    es: {
      path: '/es/facebook-video-downloader', platform: 'facebook-es',
      title: 'Descargar videos y Reels de Facebook | TubeSavely',
      description: 'Descarga videos y Reels públicos de Facebook gratis online. Pega el enlace para revisar formatos HD, 4K o sin marca de agua desde tu navegador.',
    },
    fr: {
      path: '/fr/facebook-video-downloader', platform: 'facebook-fr',
      title: 'Télécharger vidéos et Reels Facebook | TubeSavely',
      description: 'Téléchargez gratuitement des vidéos et Reels publics Facebook. Collez le lien pour inspecter les formats HD, 4K ou sans filigrane.',
    },
    ja: {
      path: '/ja/facebook-video-downloader', platform: 'facebook-ja',
      title: 'Facebook 動画・リールダウンロード HD/4K | TubeSavely',
      description: '公開 Facebook 動画やリールを無料で保存。共有リンクを貼って HD/4K や透かしなし形式を確認できます。',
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
    'zh-TW': {
      path: '/zh-TW/bilibili-video-downloader', platform: 'bilibili-zh-tw',
      title: 'B站 / Bilibili 影片下載 - 免費線上解析 | TubeSavely',
      description: '免費線上 B站（Bilibili）影片下載工具，貼上公開連結即可檢視 HD、4K 或純音訊格式並儲存。',
    },
    es: {
      path: '/es/bilibili-video-downloader', platform: 'bilibili-es',
      title: 'Descargar videos de Bilibili gratis | TubeSavely',
      description: 'Descarga videos públicos de Bilibili gratis online. Pega el enlace para revisar los formatos HD, 4K y de audio disponibles en tu navegador.',
    },
    fr: {
      path: '/fr/bilibili-video-downloader', platform: 'bilibili-fr',
      title: 'Télécharger vidéo Bilibili gratuit | TubeSavely',
      description: 'Téléchargez gratuitement des vidéos publiques Bilibili. Collez le lien pour inspecter les formats HD, 4K et audio disponibles dans votre navigateur.',
    },
    ja: {
      path: '/ja/bilibili-video-downloader', platform: 'bilibili-ja',
      title: 'Bilibili 動画ダウンロード - 無料 HD/音声 | TubeSavely',
      description: '公開 Bilibili 動画を無料で保存。リンクを貼るだけで HD・4K・音声形式を確認しブラウザで保存できます。',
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
    'zh-TW': {
      path: '/zh-TW/douyin-video-downloader', platform: 'douyin-zh-tw',
      title: '抖音 Douyin 影片下載 - 免費線上解析 | TubeSavely',
      description: '免費線上抖音影片下載工具，貼上公開分享文字或連結即可檢視來源格式並直接儲存影片。',
    },
    es: {
      path: '/es/douyin-video-downloader', platform: 'douyin-es',
      title: 'Descargar videos de Douyin gratis | TubeSavely',
      description: 'Analiza enlaces públicos de Douyin con TubeSavely, revisa los formatos disponibles de la fuente y guarda los videos compatibles en tu navegador.',
    },
    fr: {
      path: '/fr/douyin-video-downloader', platform: 'douyin-fr',
      title: 'Télécharger vidéo Douyin gratuit | TubeSavely',
      description: 'Analysez des liens publics Douyin avec TubeSavely, vérifiez les formats de la source et enregistrez les vidéos compatibles dans votre navigateur.',
    },
    ja: {
      path: '/ja/douyin-video-downloader', platform: 'douyin-ja',
      title: 'Douyin 動画ダウンロード - 無料解析 | TubeSavely',
      description: '公開 Douyin の共有リンクを解析し、配信元が提供する形式を確認してブラウザ上で保存できます。',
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
    'zh-TW': {
      path: '/zh-TW/xiaohongshu-video-downloader', platform: 'xiaohongshu-zh-tw',
      title: '小紅書 / RedNote 影片下載 - 免費 HD | TubeSavely',
      description: '免費線上小紅書（RedNote）影片下載工具，貼上公開分享連結即可檢視高畫質或無浮水印格式並儲存。',
    },
    es: {
      path: '/es/xiaohongshu-video-downloader', platform: 'xiaohongshu-es',
      title: 'Descargar videos de RedNote / Xiaohongshu | TubeSavely',
      description: 'Descarga videos públicos de RedNote (Xiaohongshu) gratis online. Pega el enlace para revisar formatos HD, 4K o sin marca de agua.',
    },
    fr: {
      path: '/fr/xiaohongshu-video-downloader', platform: 'xiaohongshu-fr',
      title: 'Télécharger vidéo RedNote / Xiaohongshu | TubeSavely',
      description: 'Téléchargez gratuitement des vidéos publiques RedNote (Xiaohongshu). Collez le lien pour vérifier les formats HD, 4K ou sans filigrane.',
    },
    ja: {
      path: '/ja/xiaohongshu-video-downloader', platform: 'xiaohongshu-ja',
      title: 'REDNote / 小紅書 動画ダウンロード | TubeSavely',
      description: '公開 RedNote（小紅書）動画を無料で保存。共有リンクを貼って HD・4K・透かしなし形式を確認し保存できます。',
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
