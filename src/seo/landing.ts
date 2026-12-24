type PlatformPage = {
  heading: string
  intro: string
  benefitsTitle: string
  benefitsIntro: string
  steps: { title: string; description: string }[]
  benefits: string[]
  faqs: { question: string; answer: string }[]
  eyebrow?: string
  ctaPrimary?: string
  ctaSecondary?: string
  signInNote?: string
  stepsHeading?: string
  faqHeading?: string
  responsibilityTitle?: string
  responsibilityText?: string
  relatedHeading?: string
  relatedLinks?: { label: string; to: string }[]
  // In-body cross-platform paragraph, set only on core pages (home-adjacent
  // YouTube pages) with page-specific copy. Segments render in order;
  // a segment with `to`/`label` is a link, otherwise plain text. `to` is
  // the English path; localizedPath resolves the locale alternate.
  crossPlatform?: {
    heading: string
    segments: { text?: string; label?: string; to?: string }[]
  }
}

export const homeFaqs: { question: string; answer: string }[] = [
  {
    question: 'Is TubeSavely free to use?',
    answer: 'Yes. Parsing and downloading supported public videos is free, and sign-in is optional.',
  },
  {
    question: 'Which video formats and qualities are available?',
    answer: 'Available formats depend on the source video and may include MP4, HD/4K video streams, audio-only tracks, or muted video.',
  },
  {
    question: 'Can I download videos without a watermark?',
    answer: 'When the source platform provides a clean stream without a watermark, TubeSavely lists it among the available format options.',
  },
  {
    question: 'Does TubeSavely have mobile and desktop apps?',
    answer: 'Yes. You can download TubeSavely for Android (ARM64 and ARMv7 APK), iOS (unsigned IPA), Windows, macOS, and Linux from the Download page or GitHub Releases. The app also supports video compression and format conversion.',
  },
  {
    question: 'How do I install the Android APK or iOS IPA build?',
    answer: 'On Android, download the ARM64 or ARMv7 APK and allow installation from your browser. On iOS, the IPA is unsigned and requires signing with your own certificate or sideloading tool before installation.',
  },
]

export const downloadFaqs: { question: string; answer: string }[] = [
  {
    question: 'Which platforms does the TubeSavely app support?',
    answer: 'TubeSavely provides mobile builds for Android (ARM64 and ARMv7 APK) and iOS (unsigned IPA), plus desktop builds for Windows (x64 EXE), macOS (DMG), and Linux (x64 TAR.GZ).',
  },
  {
    question: 'Should I choose ARM64 or ARMv7 on Android?',
    answer: 'Most modern Android phones use ARM64 (arm64-v8a). Choose ARMv7 (armeabi-v7a) only for older 32-bit Android devices.',
  },
  {
    question: 'Why does the iOS IPA require signing?',
    answer: 'The iOS release is distributed as an unsigned IPA outside the App Store, so it must be signed with your own Apple developer certificate or sideloading tool before installing.',
  },
  {
    question: 'Where are the installation packages hosted?',
    answer: 'All official client packages are published on the Pixmori/TubeSavely GitHub Releases page, and every download link points directly to the latest release.',
  },
  {
    question: 'Can the TubeSavely app compress and convert videos?',
    answer: 'Yes. Besides downloading public videos, the TubeSavely app includes built-in video compression and format conversion so you can shrink file sizes or convert videos into compatible formats.',
  },
]

export const landingPages: Record<string, PlatformPage> = {
  'watermark-formats': {
    heading: 'Video Downloader No Watermark',
    intro: 'Check whether a public TikTok, Instagram, Threads, or Facebook video is available without a watermark. TubeSavely lists the formats the source returns, and availability can vary by link and platform.',
    benefitsTitle: 'Check the format before you download',
    benefitsIntro: 'Use the original public share link. A different upload of the same video may contain a watermark added by its creator or by the source platform.',
    steps: [
      { title: 'Copy the original public link', description: 'Open the post on TikTok, Instagram, Threads, or Facebook and copy its share link.' },
      { title: 'Review the available formats', description: 'Open TubeSavely and paste the link to check which source formats are available.' },
      { title: 'Choose a source version', description: 'Download a watermark-free version if the source offers it. If all available formats have a watermark, ask the creator for the original file.' },
    ],
    benefits: ['TikTok public video links', 'Instagram public Reels and videos', 'Threads public video links when available', 'Facebook public video links when available'],
    faqs: [
      { question: 'Will every platform have a watermark-free download?', answer: 'No. The result depends on the formats made available by the source. Some links may offer only a watermarked version or may be unavailable.' },
      { question: 'Can changing resolution remove a watermark?', answer: 'A different format can come from a different source version, but resizing a video does not remove a watermark that is already part of the picture.' },
      { question: 'What if a Threads or Facebook link has no formats?', answer: 'Check that the link opens a public video. Availability can also depend on the source platform, account restrictions, and region.' },
    ],
    relatedLinks: [
      { label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' },
      { label: 'Instagram Video Downloader', to: '/instagram-video-downloader' },
    ],
  },
  'watermark-formats-zh': {
    heading: '查看视频的无水印下载格式',
    intro: '提交公开的 TikTok、Instagram、Threads 或 Facebook 视频链接，查看来源是否提供无水印版本。支持情况会随链接和平台变化。',
    benefitsTitle: '下载前检查来源格式',
    benefitsIntro: '建议使用原帖分享链接。二次上传的视频可能已经包含上传者或平台添加的水印。',
    steps: [
      { title: '复制原帖链接', description: '打开你有权保存的公开视频，复制分享链接。' },
      { title: '提交解析', description: '将链接粘贴到 TubeSavely，查看返回的格式。' },
      { title: '选择可用版本', description: '如来源提供无水印版本，可选择下载，否则可以向创作者获取原始文件。' },
    ],
    benefits: ['TikTok 公开视频链接', 'Instagram 公开 Reels 和视频', '可用的 Threads 公开视频', '可用的 Facebook 公开视频'],
    faqs: [
      { question: '每个平台都能下载无水印版吗？', answer: '不能保证。可用性取决于来源提供的格式，有些链接只有带水印版本或暂时无法解析。' },
      { question: '调整画质就能去掉水印吗？', answer: '不能。调整画质不会移除已经嵌入画面的水印。' },
      { question: 'Threads 或 Facebook 链接无结果怎么办？', answer: '先确认链接可公开访问。平台限制、账号权限和地区也可能影响结果。' },
    ],
    relatedLinks: [
      { label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' },
      { label: 'Instagram Video Downloader', to: '/instagram-video-downloader' },
    ],
  },
  'tiktok-watermark-guide': {
    heading: 'How to Download TikTok Videos Without a Watermark',
    intro: 'Start with TikTok’s Share → Copy link on the original post. This guide walks through opening the shared link, checking the returned formats, and saving the available source version on your device.',
    benefitsTitle: 'From the Share menu to a saved file',
    benefitsIntro: 'If TikTok opens a shortened link, confirm it points to the original public post before pasting it into TubeSavely. You can review format and quality before saving a file.',
    steps: [
      { title: 'Open the original post and copy its link', description: 'In TikTok, tap Share and choose Copy link. Confirm the shared URL still opens the video you intend to save.' },
      { title: 'Paste and inspect the results', description: 'Paste the link into TubeSavely. Review all returned formats before choosing one.' },
      { title: 'Download and locate the file', description: 'If a watermark-free source format is available, choose it and save the file. Check your browser’s download list if it does not appear immediately.' },
    ],
    benefits: ['Start from the original TikTok share link', 'Check the returned formats before saving', 'Use the browser download list to find the file', 'Source availability determines the result'],
    faqs: [
      { question: 'Which TikTok link should I copy?', answer: 'Use the public link from the Share menu on the original post. A short share URL is fine when it still opens that post.' },
      { question: 'Where is the downloaded file?', answer: 'Check the browser’s download list or your device’s Downloads folder. The exact location depends on your browser and settings.' },
      { question: 'What if my only result has a watermark?', answer: 'TubeSavely cannot guarantee a watermark-free version. It can only offer the formats the source returns.' },
    ],
    relatedLinks: [
      { label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' },
    ],
  },
  'tiktok-watermark-guide-zh': {
    heading: 'TikTok 无水印格式下载操作指南',
    intro: '从 TikTok 原帖的分享菜单复制链接。确认链接能打开后，在 TubeSavely 查看来源提供的格式并保存可用版本。',
    benefitsTitle: '从复制链接到找到已下载的文件',
    benefitsIntro: '使用 TikTok 短链接时，可先打开链接确认它指向原始的公开帖子。',
    steps: [
      { title: '打开原帖并复制链接', description: '在 TikTok 点按分享，选择复制链接。' },
      { title: '提交并检查解析结果', description: '把链接粘贴到 TubeSavely，将来源返回的格式查看一遍。' },
      { title: '下载并找到文件', description: '如果来源提供无水印版本，可选择下载，并在浏览器的下载记录中查看保存位置。' },
    ],
    benefits: ['从原帖复制分享链接', '下载前检查格式', '通过浏览器查看文件位置', '结果取决于来源'],
    faqs: [
      { question: '应该复制哪个 TikTok 链接？', answer: '请复制原始公开帖子的分享链接。能正确打开原帖的短链接也可以提交。' },
      { question: '下载后去哪里找文件？', answer: '请查看浏览器的下载记录或设备的下载文件夹，具体位置取决于浏览器设置。' },
      { question: '只返回了带水印版本怎么办？', answer: 'TubeSavely 只能提供来源返回的格式，无法保证存在无水印版本。' },
    ],
    relatedLinks: [{ label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' }],
  },
  'tiktok-zh': {
    heading: 'TikTok 视频下载',
    intro: '复制公开视频的分享链接，粘贴到 TubeSavely 即可查看来源提供的下载格式。',
    benefitsTitle: '查看来源提供的视频格式',
    benefitsIntro: 'TubeSavely 会列出可以获取的格式和清晰度，你可以按播放设备的需要选择。',
    steps: [
      { title: '复制 TikTok 分享链接', description: '打开有权保存的公开视频，点击分享并复制链接。' },
      { title: '粘贴链接', description: '将链接粘贴到 TubeSavely，提交解析。' },
      { title: '选择格式并下载', description: '查看可用选项，选择适合设备的格式。' },
    ],
    benefits: ['支持公开分享链接', '在浏览器内解析', '显示来源提供的画质', '解析和下载免费'],
    faqs: [
      { question: '为什么公开 TikTok 链接解析失败？', answer: '视频可能已删除、存在地区限制，或平台暂时限制访问。请确认分享链接仍可打开。' },
      { question: '可以下载私密视频吗？', answer: '请使用公开且你有权保存的视频链接。TubeSavely 不绕过账户的隐私设置。' },
      { question: '下载后会带水印吗？', answer: '取决于来源提供的媒体格式。解析后可先检查返回选项。' },
    ],
    relatedLinks: [{ label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' }],
  },
  'instagram-zh': {
    heading: 'Instagram Reels 和视频下载',
    intro: '粘贴公开的 Instagram 视频或 Reels 链接，查看是否有无水印版本。TubeSavely 只提供来源返回的格式。',
    benefitsTitle: '保存公开 Reels 和视频',
    benefitsIntro: 'Reels 和普通视频都可以通过公开链接提交。可用清晰度会随原始内容变化。',
    steps: [
      { title: '复制 Reels 或视频链接', description: '在 Instagram 的分享菜单复制你有权下载的内容链接。' },
      { title: '提交链接', description: '将链接粘贴到 TubeSavely 首页的输入框并解析。' },
      { title: '检查格式与画质', description: '选择返回的可用格式，再保存视频。' },
    ],
    benefits: ['支持公开 Reels 和视频链接', '使用浏览器完成下载', '查看来源提供的画质', '解析和下载免费'],
    faqs: [
      { question: 'Instagram 视频一定能无水印下载吗？', answer: '不能保证。是否有无水印选项取决于来源返回的文件。' },
      { question: '能下载私密账户里的 Reels 吗？', answer: 'TubeSavely 面向公开内容，不绕过私密账户或访问权限。' },
      { question: '为什么链接可以打开但无法下载？', answer: 'Instagram 的地区、登录和访问限制可能影响解析，也可能是内容已被删除或分享方式发生变化。' },
      { question: '能选择视频清晰度吗？', answer: '解析结果会显示来源提供的格式和清晰度。可选画质因视频而异。' },
    ],
    relatedLinks: [{ label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' }],
  },
  'youtube-mp4-zh': {
    heading: '免费在线下载 YouTube 视频，支持高清 MP4',
    intro: '想在浏览器或设备上播放 YouTube 视频？解析你有权保存的公开视频，查看是否提供 MP4，再选择适合的画质。',
    benefitsTitle: '按设备选择 MP4 和清晰度',
    benefitsIntro: '先根据解析结果检查文件格式、画质和大小。较高画质通常需要更多存储空间，实际选项取决于原始视频。',
    steps: [
      { title: '复制 YouTube 视频链接', description: '在 YouTube 打开你有权保存的视频，复制公开链接。' },
      { title: '提交解析并筛选 MP4', description: '打开 TubeSavely 并粘贴链接，在结果中查找 MP4 选项。' },
      { title: '确认清晰度和文件大小', description: '根据播放设备与存储空间选择版本，再开始下载。' },
    ],
    benefits: ['解析后查看实际可用的 MP4', '按需选择画质', '兼顾清晰度与文件大小', '无需安装软件'],
    faqs: [
      { question: '每个 YouTube 视频都能下载为 MP4 吗？', answer: '可用格式取决于来源。若结果没有 MP4，可以查看当前返回的其他格式。' },
      { question: '为什么没有 1080p 或更高画质？', answer: '画质取决于来源提供的版本，解析结果会列出当前可用选项。' },
      { question: '可以免费在线下载 YouTube 视频吗？', answer: '可以。用浏览器粘贴链接即可免费解析和下载，无需安装软件或登录。' },
    ],
    relatedLinks: [{ label: 'YouTube Video Downloader', to: '/youtube-video-downloader' }],
  },
  'tiktok-no-watermark-zh': {
    heading: '查看 TikTok 无水印下载格式',
    intro: '想知道某条 TikTok 视频能否无水印保存？解析公开链接，检查来源是否返回无水印版本，再决定下载哪种格式。',
    benefitsTitle: '下载前先检查来源格式',
    benefitsIntro: '无水印选项取决于来源提供的文件。如果没有提供无水印版本，可以查看其他可用格式。',
    steps: [
      { title: '复制 TikTok 公开分享链接', description: '选择一条你有权保存的视频并复制其分享链接。' },
      { title: '提交解析', description: '打开 TubeSavely，粘贴链接并提交解析。' },
      { title: '查看来源是否提供无水印版本', description: '对照返回的可用格式，选择符合你需求的版本。' },
    ],
    benefits: ['先检查格式再下载', '仅下载来源可用的版本', '保留对格式和画质的选择', '无需安装软件'],
    faqs: [
      { question: '能保证下载的 TikTok 视频没有水印吗？', answer: '无法保证。只有来源提供无水印文件时才有对应的选项。' },
      { question: '如果结果只返回带水印格式呢？', answer: '可以按需选择现有格式，或在获得授权后向创作者获取原始文件。' },
      { question: '私密和地区受限视频可以用吗？', answer: '仅支持可访问的公开视频。地区或权限限制可能使视频无法解析。' },
    ],
    relatedLinks: [
      { label: 'TikTok Video Downloader', to: '/tiktok-video-downloader' },
      { label: 'TikTok Watermark-Free Download Guide', to: '/tiktok-video-download-no-watermark' },
    ],
  },
  youtube: {
    heading: 'YouTube Video Downloader',
    intro: 'Free online YouTube video downloader for publicly accessible links. Paste a YouTube URL to inspect MP4, HD, 4K, and audio-only formats returned by the source and save directly in your browser.',
    benefitsTitle: 'Save YouTube videos in MP4, HD, 4K, or audio',
    benefitsIntro: 'TubeSavely shows every format and resolution returned for your link before you download—no desktop software or browser extension required. Quality options depend on the original upload.',
    steps: [
      { title: 'Copy a YouTube link', description: 'Copy the URL of a public YouTube video that you are allowed to save.' },
      { title: 'Paste the link', description: 'Open TubeSavely and paste the link into the online downloader (sign-in is optional).' },
      { title: 'Choose MP4, 4K, or audio', description: 'Review the returned formats and select your preferred resolution or audio track to download.' }
    ],
    benefits: ['Free online YouTube video parsing and downloads', 'Supports MP4, HD, 4K, and audio tracks when provided by the source', 'No software or browser extension required', 'Optional open-source desktop and Android APK app for conversion'],
    faqs: [
      { question: 'Is TubeSavely free to use?', answer: 'Yes. Video parsing and downloads are free, and sign-in is optional.' },
      { question: 'Can I download YouTube videos in 4K or extract MP3 audio?', answer: 'TubeSavely displays all video resolutions (including 1080p HD and 4K) and audio-only tracks returned for the video. Pick an audio track and it downloads as a 192kbps MP3 file directly in your browser.' },
      { question: 'Can I download private or restricted videos?', answer: 'No guarantee is made for private, age-restricted, region-restricted, or otherwise inaccessible videos. Only use content you are authorized to access and save.' },
      { question: 'Why might a YouTube link fail?', answer: 'The video may be unavailable, restricted, or temporarily inaccessible, or the source platform may have changed its delivery methods.' }
    ],
    relatedLinks: [
      { label: 'YouTube to MP3 Converter', to: '/youtube-to-mp3' },
      { label: 'YouTube to MP4 Converter', to: '/youtube-to-mp4' },
      { label: 'YouTube Shorts Downloader', to: '/youtube-shorts-downloader' },
    ],
    crossPlatform: {
      heading: 'Saving videos from other platforms?',
      segments: [
        { text: 'TubeSavely works the same way for public links from other sites. Open the ' },
        { label: 'TikTok video downloader', to: '/tiktok-video-downloader' },
        { text: ' for TikTok share links, ' },
        { label: 'download Instagram Reels and videos', to: '/instagram-video-downloader' },
        { text: ' from public posts, or ' },
        { label: 'download Bilibili videos', to: '/bilibili-video-downloader' },
        { text: ' when you need a copy of a public Bilibili upload. In each case you see the formats the source returns before you save anything.' },
      ],
    },
  },
  tiktok: {
    heading: 'TikTok Video Downloader',
    intro: 'Free online TikTok video downloader for publicly accessible links. Paste a TikTok URL to inspect HD, 4K, watermark-free video formats, or audio tracks returned by the source.',
    benefitsTitle: 'Download supported TikTok videos in HD or audio',
    benefitsIntro: 'TubeSavely retrieves video information and available media formats directly in your browser. Watermark-free and HD availability depend on what TikTok returns for that link.',
    steps: [
      { title: 'Copy a TikTok video link', description: 'Use the share option on a public video you are permitted to download and copy its link.' },
      { title: 'Submit the link', description: 'Open TubeSavely and paste the TikTok URL into the input field.' },
      { title: 'Review and download', description: 'Choose from the HD, watermark-free, or audio formats returned for that video and start your download.' }
    ],
    benefits: ['Free online TikTok parsing and downloading', 'Check HD, 4K, and no-watermark source formats before saving', 'Extract audio tracks when provided by the source', 'Works in mobile and desktop browsers without installing an app'],
    faqs: [
      { question: 'Is the TikTok downloader free?', answer: 'Yes. TubeSavely provides video parsing and downloads for free, and sign-in is optional.' },
      { question: 'Does it work with every TikTok video?', answer: 'No. Private, removed, region-restricted, or otherwise inaccessible videos may not be available. Platform changes can also affect extraction.' },
      { question: 'Does TubeSavely remove the TikTok watermark?', answer: 'TubeSavely does not promise watermark removal. If the source provides a watermark-free or HD stream, it appears in the format list.' },
      { question: 'Can I download TikTok sound or audio?', answer: 'When TikTok returns an audio-only stream for the post, you can select it directly in the format list and save it in its source format, or convert the downloaded file to MP3 with the TubeSavely app.' }
    ],
    relatedLinks: [
      { label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' },
      { label: 'TikTok Watermark-Free Download Guide', to: '/tiktok-video-download-no-watermark' },
    ],
  },
  instagram: {
    heading: 'Instagram Reels & Video Downloader',
    intro: 'Free online Instagram Reels, video, and audio downloader. Paste the share link for a public Instagram Reel or video to check HD and watermark-free formats returned by Instagram.',
    benefitsTitle: 'Check HD and watermark-free formats for your Reel',
    benefitsIntro: 'TubeSavely processes publicly accessible Instagram Reels and video links in your browser. Private accounts, login-gated posts, and restricted content may not be available.',
    steps: [
      { title: 'Copy an Instagram link', description: 'Copy the link to a public Reel or video that you have permission to save.' },
      { title: 'Paste the link into TubeSavely', description: 'Open the online downloader and paste the Instagram link.' },
      { title: 'Select an available source format', description: 'Review the returned HD video, audio, or watermark-free formats and download to your device.' }
    ],
    benefits: ['Free online Instagram Reels and video parsing', 'Check HD quality and watermark-free source versions before saving', 'Inspect available audio tracks when provided by Instagram', 'No browser extension or account login required'],
    faqs: [
      { question: 'Can I download Instagram Reels without a watermark?', answer: 'Only if the source provides a watermark-free version. A watermark embedded in the original video stays in the file.' },
      { question: 'Can I download Instagram Stories or audio?', answer: 'Publicly accessible links can be checked for available video and audio streams. See our Instagram Story Downloader guide for Story-specific limitations.' },
      { question: 'Can I download videos from a private account?', answer: 'Private or login-restricted content is not guaranteed to work. TubeSavely does not bypass account privacy settings.' },
      { question: 'Is the Instagram downloader free?', answer: 'Yes. Parsing and downloading are free, and sign-in is optional.' }
    ],
    relatedLinks: [
      { label: 'Instagram Story Downloader', to: '/instagram-story-downloader' },
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
    ],
  },
  // Verb-phrase angle: "download a YouTube video" as an action (MP4 / HD /
  // no software to install), rather than the tool-noun angle of the
  // existing /youtube-video-downloader page. Copy is written to differ from
  // that page so the two YouTube pages do not compete on identical text.
  'download-youtube-video': {
    heading: 'Download YouTube Videos Online for Free',
    intro: 'Paste a public YouTube link you have permission to download, then choose MP4 and the quality you want. HD is available when the source offers it.',
    benefitsTitle: 'Download YouTube videos as MP4, in HD when available',
    benefitsIntro: 'TubeSavely lists the MP4 formats the source makes available for your link, so you can see the quality options before you save anything. HD options appear when the source provides them.',
    steps: [
      { title: 'Paste the YouTube link', description: 'Copy the URL from a YouTube video you are allowed to save and paste it into TubeSavely.' },
      { title: 'Submit and choose MP4', description: 'Submit the link and pick an MP4 format from the options returned for that video.' },
      { title: 'Save it — no software needed', description: 'Start the download right in your browser. There is nothing to install and no desktop app to set up.' }
    ],
    benefits: ['Free MP4 downloads from public YouTube links', 'HD quality when the source provides it', 'No software to install — works in the browser', 'See formats and quality before you download'],
    faqs: [
      { question: 'Can I download YouTube videos online for free?', answer: 'Yes. Paste a public YouTube link in your browser to check formats and download for free. Sign-in is optional.' },
      { question: 'Can I download a YouTube video as MP4?', answer: 'TubeSavely shows the formats returned for your link. MP4 is commonly available; the exact options depend on the video and the formats the source provides.' },
      { question: 'Can I download a YouTube video in HD?', answer: 'Yes, when the source offers an HD format such as 720p or 1080p. Check the available resolutions before downloading.' },
      { question: 'Do I need to install any software?', answer: 'No. TubeSavely runs in your browser. Paste a link and download — there is no desktop app to install.' },
      { question: 'What should I do if a YouTube link fails?', answer: 'Check that the link is public and the video is still available. Private, age-restricted, region-restricted, or removed videos may not work, and the source platform sometimes changes how it delivers videos.' }
    ],
    relatedLinks: [{ label: 'YouTube Video Downloader', to: '/youtube-video-downloader' }]
  },
  // Honesty rule for this page: TubeSavely does NOT promise watermark
  // removal. The intro and the first FAQ state this explicitly; the page
  // sells "check the formats first", never "guaranteed no watermark".
  'tiktok-no-watermark': {
    heading: 'TikTok No Watermark Downloader',
    intro: 'Looking for a TikTok video without the watermark? Paste a public TikTok link into TubeSavely and review the formats the source returns. Whether a watermark-free version is available depends on the formats provided by the source — TubeSavely does not guarantee watermark removal.',
    benefitsTitle: 'Check the available formats before you download',
    benefitsIntro: 'TubeSavely shows you what the source makes available for your TikTok link, so you can see the formats on offer before you save anything. A watermark-free format appears only when the source provides one.',
    steps: [
      { title: 'Copy the TikTok link', description: 'Use the share option on a public TikTok video you are allowed to save and copy its link.' },
      { title: 'Submit the link', description: 'Open TubeSavely and paste the TikTok URL into the downloader.' },
      { title: 'Review the formats first', description: 'Look at the formats returned for the video. If a watermark-free version is among them, choose it; if it is not, you will see what is available.' }
    ],
    benefits: ['Free parsing for public TikTok links', 'Formats are shown before you download', 'No software to install', 'Download history stays with your account'],
    faqs: [
      { question: 'Does TubeSavely guarantee a TikTok video without a watermark?', answer: 'No. TubeSavely does not promise watermark removal. Whether a watermark-free version is available depends on the media formats provided by the source — check the formats returned for your link before downloading.' },
      { question: 'How can I tell if a watermark-free version is available?', answer: 'Submit the link and review the format list. If the source provides a version without a watermark, it appears there; if it does not, only the watermarked formats will be listed.' },
      { question: 'Is the TikTok downloader free?', answer: 'Yes. Parsing and downloading are free, and no sign-in is required.' },
      { question: 'Does it work with every TikTok video?', answer: 'No. Private, removed, region-restricted, or otherwise inaccessible videos may not be available, and platform changes can affect extraction.' },
      { question: 'Can I download someone else’s TikTok video?', answer: 'Only download videos when you have permission or another lawful basis to do so. Respect the creator’s rights and TikTok’s terms.' }
    ],
    relatedLinks: [
      { label: 'TikTok Video Downloader', to: '/tiktok-video-downloader' },
      { label: 'TikTok Watermark-Free Download Guide', to: '/tiktok-video-download-no-watermark' },
    ]
  },
  // Chinese page. All copy is in Chinese; the template labels above are
  // overridden per page (eyebrow / buttons / FAQ heading / responsibility).
  'youtube-zh': {
    heading: 'YouTube视频下载网站',
    intro: '免费在线 YouTube 视频下载网站：粘贴公开视频链接，即可查看并下载来源提供的 MP4、HD/4K 高清或纯音频格式。无需安装软件或浏览器扩展。',
    eyebrow: '免费在线视频下载网站',
    ctaPrimary: '打开 TubeSavely',
    ctaSecondary: '查看支持的平台',
    signInNote: '免费使用，无需强制登录即可解析和下载。',
    stepsHeading: '如何下载',
    faqHeading: '常见问题',
    responsibilityTitle: '请合理使用 TubeSavely',
    responsibilityText: '仅在你有权保存内容时下载，并遵守创作者的权利和各平台的使用条款。可用性取决于来源平台、隐私设置、地区和访问限制。',
    relatedHeading: '相关指南',
    benefitsTitle: '免费在线下载 YouTube 高清 4K、MP4 与音频',
    benefitsIntro: 'TubeSavely 会列出来源为你的链接提供的 MP4、1080p/4K 视频流和独立音轨，下载前就能确认清晰度和文件大小。',
    steps: [
      { title: '复制 YouTube 视频链接', description: '复制你有权保存的公开 YouTube 视频链接。' },
      { title: '粘贴到在线下载网站', description: '打开 TubeSavely，把链接粘贴到解析框里（登录可选）。' },
      { title: '选择 MP4、4K 或音频保存', description: '查看返回的格式列表，选择所需的画质或音频轨道开始下载。' }
    ],
    benefits: ['免费在线解析下载公开 YouTube 视频', '支持 MP4、1080p 高清、4K 与纯音频（取决于来源）', '无需安装软件或 Chrome 扩展，浏览器里直接用', '开源客户端额外支持本地格式转换与压缩'],
    faqs: [
      { question: 'YouTube视频下载是免费的吗？', answer: '是的，TubeSavely 的解析和下载都是免费的，无需强制登录即可使用。' },
      { question: '怎么在线下载 YouTube 4K 视频或提取 MP3？', answer: '复制公开视频链接粘贴到 TubeSavely 即可查看来源返回的 4K 视频流与纯音频轨道；选择纯音频轨道下载，浏览器里直接得到 192kbps MP3 文件。' },
      { question: '能选画质和 MP4 格式吗？', answer: '可以。TubeSavely 会显示来源为该视频提供的格式和画质选项，MP4 通常都有；具体可选画质取决于视频和来源提供的格式。' },
      { question: '需要安装软件或浏览器扩展吗？', answer: '不需要。TubeSavely 直接在浏览器里运行，粘贴链接即可下载，不用装桌面软件或扩展。' },
      { question: '链接下载失败怎么办？', answer: '先确认链接是公开的、视频仍然可以观看。私有、年龄限制、地区限制或已删除的视频可能无法下载；来源平台的播放方式偶尔也会变化。' }
    ],
    relatedLinks: [
      { label: 'YouTube to MP3 Converter', to: '/youtube-to-mp3' },
      { label: 'YouTube to MP4 Converter', to: '/youtube-to-mp4' },
      { label: 'YouTube Shorts Downloader', to: '/youtube-shorts-downloader' },
    ],
    crossPlatform: {
      heading: '也要下载其他平台的视频？',
      segments: [
        { text: '同样的粘贴链接流程也适用于其他平台的公开视频：抖音分享口令可以直接用' },
        { label: '抖音视频下载', to: '/douyin-video-downloader' },
        { text: '解析，小红书公开视频笔记可以用' },
        { label: '小红书视频下载', to: '/xiaohongshu-video-downloader' },
        { text: '保存，B站公开视频则可以用' },
        { label: 'B站视频下载', to: '/bilibili-video-downloader' },
        { text: '查看可用清晰度。每个平台都会先展示来源返回的格式，再由你决定下载哪一种。' },
      ],
    },
  },
  twitter: {
    heading: 'Twitter / X Video Downloader',
    intro: 'Free online Twitter and X video downloader. Paste a public tweet or X post link into TubeSavely to inspect HD MP4 resolutions, GIF video streams, or watermark-free source formats and save directly in your browser.',
    benefitsTitle: 'Inspect X / Twitter HD video and GIF formats before saving',
    benefitsIntro: 'Public X (formerly Twitter) posts with embedded videos or GIFs often return multiple bitrates and HD resolutions. TubeSavely lists the options returned by the source so you can pick the quality you need.',
    steps: [
      { title: 'Copy the X / Twitter post link', description: 'Open the public post on X or Twitter, tap Share, and copy the post URL.' },
      { title: 'Paste and parse the link', description: 'Submit the URL in TubeSavely to inspect all available HD MP4 or GIF video streams.' },
      { title: 'Choose quality and save', description: 'Select your preferred resolution and download the X video directly to your device.' },
    ],
    benefits: ['Supports public X (Twitter) video posts and GIFs', 'Displays available HD MP4 resolutions and file sizes', 'Works online in your browser with no extension', 'Free parsing and downloading without forced login'],
    faqs: [
      { question: 'Can I download X (Twitter) videos in HD or without a watermark?', answer: 'TubeSavely lists every MP4 resolution returned by X for that post. Original X video streams normally do not include a platform watermark unless the uploader added one.' },
      { question: 'Can I download Twitter GIFs?', answer: 'Yes. On X/Twitter, animated GIFs are delivered as looping MP4 video streams, which you can parse and save directly.' },
      { question: 'Can I download videos from private or protected X accounts?', answer: 'No. TubeSavely only processes publicly accessible posts and does not bypass account privacy settings.' },
      { question: 'Is the Twitter / X video downloader free?', answer: 'Yes. Parsing and downloading supported public videos is free, and sign-in is optional.' },
    ],
    relatedLinks: [{ label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' }],
  },
  'twitter-zh': {
    heading: '推特 / X 视频下载网站',
    intro: '免费在线推特（Twitter / X）视频下载网站与解析工具。复制公开的推特视频或 GIF 推文链接粘贴到 TubeSavely，即可解析查看来源提供的高清 MP4 分辨率并直接保存。',
    benefitsTitle: '推特视频在线解析下载，支持高清 MP4 与 GIF',
    benefitsIntro: '包含视频或动图的公开推文通常会返回多种码率和清晰度。TubeSavely 会列出来源提供的所有 MP4 选项，无需安装软件即可在手机或电脑浏览器中下载。',
    steps: [
      { title: '复制推特 / X 推文链接', description: '打开公开的推特视频或 GIF 推文，点击分享并复制链接。' },
      { title: '粘贴并在线解析', description: '将推文链接粘贴到 TubeSavely 并点击解析，查看返回的高清 MP4 列表。' },
      { title: '选择清晰度并保存', description: '挑选合适的画质，直接在浏览器中完成推特视频下载。' },
    ],
    benefits: ['支持公开的推特（Twitter / X）视频与 GIF 推文', '在线解析展示可用的高清 MP4 分辨率与文件大小', '免安装软件与插件，手机和电脑浏览器通用', '免费推特视频下载工具，无需强制登录'],
    faqs: [
      { question: '怎么免费在线下载推特视频？', answer: '在推特（X）打开公开推文，点击分享复制链接，粘贴到 TubeSavely 解析框即可查看可选画质并免费下载。' },
      { question: '可以下载推特上的 GIF 动图吗？', answer: '可以。推特上的 GIF 实际以 MP4 视频流形式分发，粘贴推文链接即可解析保存。' },
      { question: '可以下载受保护或私密账号的推特视频吗？', answer: '不可以。TubeSavely 仅处理公开可访问的推文，不会绕过账号隐私保护。' },
      { question: '为什么同一条推特视频会显示多个 MP4 选项？', answer: 'X / 推特通常会提供多种码率和分辨率版本，你可以按需求选择高清画质或更小的文件体积。' },
    ],
    relatedLinks: [{ label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' }],
  },
  facebook: {
    heading: 'Facebook Video & Reels Downloader',
    intro: 'Free online Facebook video and Reels downloader. Paste a public Facebook share link to check HD, 4K, audio, and watermark-free formats returned by the source and save in your browser.',
    benefitsTitle: 'Review Facebook HD, 4K, and Reels formats before saving',
    benefitsIntro: 'Depending on the public post or Reel, Facebook may return standard MP4 streams, 4K/HD options, or separate video and audio tracks. TubeSavely displays what is available before you download.',
    steps: [
      { title: 'Copy a public Facebook video or Reel link', description: 'Open the public video or Reel on Facebook, click Share, and copy its link.' },
      { title: 'Paste into TubeSavely', description: 'Submit the URL on TubeSavely to inspect the formats returned by the source.' },
      { title: 'Select HD, 4K, or MP4 and download', description: 'Pick an available MP4, HD/4K, or watermark-free source stream and save it to your device.' },
    ],
    benefits: ['Supports public Facebook videos and Facebook Reels', 'Check HD, 4K, and watermark-free formats returned by the source', 'Works online on desktop and mobile browsers without extensions', 'Free to parse and download'],
    faqs: [
      { question: 'Can I download Facebook Reels without a watermark?', answer: 'Availability depends on the stream returned by Facebook. When the source provides a clean stream without an embedded watermark, it appears in the format list.' },
      { question: 'Are HD and 4K formats always available?', answer: 'HD and 4K availability depend on the original upload and what Facebook returns for that public link.' },
      { question: 'Can I download private Facebook group or friend-only videos?', answer: 'No. Only publicly accessible Facebook posts are supported. Private or login-restricted videos are not accessible.' },
      { question: 'Do I need to install a browser extension or APK?', answer: 'No. TubeSavely works directly in your browser, though an optional open-source Android APK and desktop app are available on our Download page.' },
    ],
    relatedLinks: [{ label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' }],
  },
  'facebook-zh': {
    heading: 'Facebook 视频与 Reels 下载网站',
    intro: '免费在线 Facebook 视频与 Reels 下载网站。粘贴公开分享链接即可检查来源返回的 HD/4K、MP4 或无水印格式并保存到本地设备。',
    benefitsTitle: '下载前确认 Facebook 高清、4K 与 Reels 格式',
    benefitsIntro: '根据公开帖子或 Reels 的不同，Facebook 可能返回标准 MP4 视频流、高清/4K 版本或独立音视频轨道，TubeSavely 会在下载前完整展示可选项。',
    steps: [
      { title: '复制公开 Facebook 视频或 Reels 链接', description: '在公开视频或 Reels 页面点击分享并复制链接。' },
      { title: '粘贴并在线解析', description: '将链接提交到 TubeSavely，查看来源返回的格式列表。' },
      { title: '选择画质并保存', description: '选择可用的 MP4、高清/4K 或无水印源格式，直接下载到设备。' },
    ],
    benefits: ['支持公开的 Facebook 视频与 Facebook Reels', '下载前展示可用 HD/4K、MP4 与无水印源格式', '适配桌面与移动端浏览器，免装插件', '免费在线解析与下载'],
    faqs: [
      { question: '可以下载无水印的 Facebook Reels 吗？', answer: '是否提供无水印版本取决于来源返回的媒体流。若原流未内嵌水印，即可在格式列表中直接选择保存。' },
      { question: '所有 Facebook 视频都有 HD 或 4K 画质吗？', answer: '是否提供高清或 4K 取决于原视频上传质量及来源返回的格式。' },
      { question: '能下载私密小组或仅好友可见的 Facebook 视频吗？', answer: '不能。仅支持公开可访问的帖子，私密或需要登录权限的视频无法解析。' },
      { question: '需要安装浏览器插件吗？', answer: '不需要。直接在浏览器中打开 TubeSavely 即可使用。' },
    ],
    relatedLinks: [{ label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' }],
  },
  bilibili: {
    heading: 'Bilibili Video Downloader',
    intro: 'Save supported public Bilibili videos with TubeSavely. Paste a Bilibili video URL to inspect available resolutions and formats directly in your browser.',
    benefitsTitle: 'Check Bilibili formats and quality options',
    benefitsIntro: 'TubeSavely displays the video and audio formats returned for a public Bilibili link so you can choose a compatible option for offline playback.',
    steps: [
      { title: 'Copy the Bilibili video URL', description: 'Open the public Bilibili video you have permission to save and copy its link.' },
      { title: 'Submit the link for parsing', description: 'Paste the URL into TubeSavely and inspect the returned formats.' },
      { title: 'Download your chosen format', description: 'Select an available resolution or audio track and save it to your device.' },
    ],
    benefits: ['Supports standard Bilibili public video links', 'Shows available resolutions and codecs', 'No desktop software required in the browser', 'Optional client app for compression and conversion'],
    faqs: [
      { question: 'Why are higher resolutions sometimes unavailable?', answer: 'Some Bilibili resolutions require platform login or regional access and may not be returned for public unauthenticated parsing.' },
      { question: 'Can I download Bilibili audio only?', answer: 'When the source returns an audio-only track, you can select the Audio option in TubeSavely.' },
      { question: 'Is TubeSavely free for Bilibili videos?', answer: 'Yes. Parsing and downloading supported public videos is free.' },
    ],
    relatedLinks: [{ label: 'YouTube Video Downloader', to: '/youtube-video-downloader' }],
  },
  'bilibili-zh': {
    heading: 'Bilibili 哔哩哔哩视频下载',
    intro: '使用 TubeSavely 在线保存支持的公开 Bilibili（B站）视频。粘贴 B 站视频链接，即可在浏览器中查看可用清晰度与格式。',
    benefitsTitle: '查看 Bilibili 可用格式与清晰度',
    benefitsIntro: 'TubeSavely 会列出来源为公开 B 站链接返回的音视频格式，方便你选择适合离线播放的版本。',
    steps: [
      { title: '复制 B 站视频链接', description: '打开你有权保存的公开 Bilibili 视频并复制链接。' },
      { title: '粘贴并解析', description: '在 TubeSavely 中粘贴链接，查看解析出的可用格式。' },
      { title: '选择画质并保存', description: '选择所需的清晰度或纯音频选项，保存到本地设备。' },
    ],
    benefits: ['支持公开的 Bilibili 视频链接', '展示可用的分辨率与编码信息', '浏览器内直接解析，无需安装软件', '可搭配客户端进行压缩与格式转换'],
    faqs: [
      { question: '为什么有时看不到更高清晰度？', answer: '部分高画质流受平台登录状态或地区策略限制，公开解析仅展示当前可获取的格式。' },
      { question: '可以只下载 B 站视频的音频吗？', answer: '当来源返回独立音轨时，你可以在格式列表中选择纯音频下载。' },
      { question: '解析和下载 B 站视频收费吗？', answer: '免费。公开视频解析和下载无需付费。' },
    ],
    relatedLinks: [{ label: 'YouTube Video Downloader', to: '/youtube-video-downloader' }],
  },
  douyin: {
    heading: 'Douyin Video Downloader',
    intro: 'Parse public Douyin share links with TubeSavely. Paste a copied Douyin share text or URL, review the formats returned by the source, and save supported videos.',
    benefitsTitle: 'Paste Douyin share text directly',
    benefitsIntro: 'You do not need to manually strip extra text from a Douyin share snippet—TubeSavely automatically extracts the video URL and lists available source formats.',
    steps: [
      { title: 'Copy the Douyin share link', description: 'In Douyin, tap Share on a public video you are allowed to save and choose Copy link.' },
      { title: 'Paste into TubeSavely', description: 'Paste the full share text or URL into the input box and click Parse.' },
      { title: 'Review formats and save', description: 'Check the returned video options and download the format provided by the source.' },
    ],
    benefits: ['Automatically extracts URLs from Douyin share text', 'Shows source-provided video formats before saving', 'Works in mobile and desktop browsers', 'Free to parse and download'],
    faqs: [
      { question: 'Can I paste the entire Douyin share message?', answer: 'Yes. TubeSavely automatically extracts the Douyin link from pasted share text.' },
      { question: 'Does TubeSavely guarantee watermark-free Douyin videos?', answer: 'No. Availability of watermark-free streams depends entirely on the formats returned by the source.' },
      { question: 'Can I download private or removed Douyin videos?', answer: 'No. Only publicly accessible videos can be parsed.' },
    ],
    relatedLinks: [{ label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' }],
  },
  'douyin-zh': {
    heading: '抖音 Douyin 视频下载',
    intro: '使用 TubeSavely 解析公开的抖音分享链接。直接粘贴复制的抖音分享口令或链接，即可查看来源提供的格式并保存视频。',
    benefitsTitle: '支持直接粘贴抖音分享文本',
    benefitsIntro: '无需手动删掉分享文案中的多余文字，TubeSavely 会自动识别其中的抖音视频链接并展示可用格式。',
    steps: [
      { title: '复制抖音分享链接', description: '在抖音打开你有权保存的公开视频，点击分享并复制链接。' },
      { title: '粘贴到 TubeSavely', description: '将完整分享文本或链接粘贴到输入框中并点击解析。' },
      { title: '查看格式并保存', description: '检查返回的可用视频格式，选择合适版本下载到本地。' },
    ],
    benefits: ['自动从抖音分享文本中提取链接', '下载前可查看来源提供的格式', '支持手机与电脑浏览器直接访问', '免费解析与下载'],
    faqs: [
      { question: '可以直接粘贴整段抖音分享口令吗？', answer: '可以。TubeSavely 会自动从分享文本中提取有效的抖音链接。' },
      { question: '能保证下载无水印抖音视频吗？', answer: '无法保证。是否有无水印版本取决于来源平台返回的媒体格式。' },
      { question: '私密或已删除的视频可以下载吗？', answer: '不能。仅支持当前公开可访问的视频内容。' },
    ],
    relatedLinks: [{ label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' }],
  },
  xiaohongshu: {
    heading: 'RedNote (Xiaohongshu) Video Downloader',
    intro: 'Free online RedNote (Xiaohongshu) video downloader. Paste a public RedNote share link to inspect HD, 4K, and watermark-free video formats returned by the source and save directly in your browser.',
    benefitsTitle: 'Check HD, 4K, and watermark-free formats for RedNote videos',
    benefitsIntro: 'TubeSavely parses public RedNote (Xiaohongshu / RED) video notes and lists the media streams returned by the source so you can pick the clearest available MP4 file.',
    steps: [
      { title: 'Copy the RedNote / Xiaohongshu link', description: 'Open a public video note on RedNote (Xiaohongshu), tap Share, and copy the link.' },
      { title: 'Paste and parse online', description: 'Paste the share link into TubeSavely and submit to check available HD or 4K formats.' },
      { title: 'Download the video', description: 'Choose an available format from the results—including a watermark-free version when the source provides one—and save it.' },
    ],
    benefits: ['Supports public RedNote (Xiaohongshu) video notes', 'Preview HD, 4K, and source format details before downloading', 'Works online in mobile and desktop browsers without extensions', 'Free parsing and downloading'],
    faqs: [
      { question: 'Does it work for RedNote image-only posts?', answer: 'TubeSavely is designed for video parsing. If a RedNote post does not contain a video stream, no video formats will be returned.' },
      { question: 'Can I download RedNote videos without a watermark or in 4K?', answer: 'Availability of 4K and watermark-free streams depends entirely on the media formats returned by the source. TubeSavely lists whatever the source provides.' },
      { question: 'Why did a RedNote / Xiaohongshu link fail to parse?', answer: 'The note may be private, deleted, region-restricted, or temporarily rate-limited by the source platform.' },
    ],
    relatedLinks: [
      { label: 'Douyin Video Downloader', to: '/douyin-video-downloader' },
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
    ],
  },
  'xiaohongshu-zh': {
    heading: '小红书视频下载网站',
    intro: '免费在线小红书（RedNote）视频下载网站。粘贴公开小红书分享链接，查看来源返回的高清、4K 或无水印视频格式，并在浏览器中直接下载。',
    benefitsTitle: '在线解析小红书公开视频，查看高清与无水印格式',
    benefitsIntro: 'TubeSavely 会解析公开的小红书视频笔记并展示来源提供的媒体流，无需安装插件即可保存兼容的 MP4 文件。',
    steps: [
      { title: '复制小红书分享链接', description: '在小红书打开你有权保存的公开视频笔记，点击分享并复制链接。' },
      { title: '粘贴并在线解析', description: '将分享链接粘贴到 TubeSavely 下载网站并提交解析。' },
      { title: '选择格式并保存', description: '在结果中选择可用的高清或无水印版本，将视频下载到设备。' },
    ],
    benefits: ['支持公开的小红书（RedNote）视频笔记在线解析', '下载前预览清晰度、码率与可用源格式', '无需安装浏览器插件，手机与电脑均可使用', '免费在线解析与下载'],
    faqs: [
      { question: '纯图文的小红书笔记可以使用吗？', answer: 'TubeSavely 主要用于视频解析。如果笔记中不包含视频流，将不会返回视频格式。' },
      { question: '下载的小红书视频一定无水印吗？', answer: '不能保证。TubeSavely 仅展示并提供来源返回的媒体格式，如来源提供无水印流则会显示在列表中。' },
      { question: '为什么某些小红书链接会解析失败？', answer: '可能是笔记已设为私密、已删除、存在地区限制，或来源平台暂时限制了访问。' },
    ],
    relatedLinks: [
      { label: 'Douyin Video Downloader', to: '/douyin-video-downloader' },
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
    ],
  },
  'youtube-to-mp3': {
    heading: 'YouTube to MP3 Audio Downloader',
    intro: 'Convert publicly accessible YouTube videos to MP3 online for free. Paste a YouTube link, pick an audio track, and download a 192kbps MP3 file directly in your browser — no app or sign-in required.',
    benefitsTitle: 'Convert YouTube to MP3 online, right in your browser',
    benefitsIntro: 'YouTube delivers standalone audio tracks alongside video streams. TubeSavely lists those tracks with their bitrates and converts the one you pick to a standard 192kbps MP3 file on download, so it plays everywhere.',
    steps: [
      { title: 'Copy a public YouTube link', description: 'Open the public YouTube video you have permission to save and copy its URL.' },
      { title: 'Paste and inspect audio tracks', description: 'Submit the link in TubeSavely to list all available audio-only streams and bitrates, then switch to the AUDIO filter.' },
      { title: 'Download your MP3', description: 'Click download on an audio track and TubeSavely converts it to a 192kbps MP3 file in your browser.' },
    ],
    benefits: ['Free online YouTube to MP3 conversion with no sign-in required', 'Real 192kbps MP3 files that play on any device', 'Inspect audio bitrate and file size before downloading', 'Works in mobile and desktop browsers with no extension or app'],
    faqs: [
      { question: 'Does TubeSavely convert YouTube videos to MP3 online?', answer: 'Yes. Pick any audio-only track from the parsed format list and TubeSavely converts it to a standard 192kbps MP3 file during download, directly in your browser. No app or extension is needed.' },
      { question: 'Is extracting YouTube audio free?', answer: 'Yes. Parsing and downloading available audio streams is completely free, and sign-in is optional.' },
      { question: 'Can I choose audio bitrate and quality?', answer: 'YouTube returns audio tracks at different source bitrates and TubeSavely shows each one. Whichever you pick is converted to a 192kbps MP3, so choosing the highest source bitrate gives the best result.' },
      { question: 'Can I also download the video as MP4?', answer: 'Yes. Every parsed link shows both video (MP4/HD/4K) and audio-only options returned by the source.' },
    ],
    relatedLinks: [
      { label: 'YouTube to MP4 Converter', to: '/youtube-to-mp4' },
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
      { label: 'YouTube Shorts Downloader', to: '/youtube-shorts-downloader' },
    ],
    crossPlatform: {
      heading: 'Need video from another platform?',
      segments: [
        { text: 'If the clip you want lives outside YouTube, start from the platform page instead: the ' },
        { label: 'Pinterest video downloader', to: '/pinterest-video-downloader' },
        { text: ' checks public Video Pins, the ' },
        { label: 'Reddit video downloader', to: '/reddit-video-downloader' },
        { text: ' lists the video and audio streams of public posts, and you can ' },
        { label: 'download Bilibili videos', to: '/bilibili-video-downloader' },
        { text: ' or pick an audio track when the source returns one.' },
      ],
    },
  },
  'youtube-to-mp3-zh': {
    heading: 'YouTube 转 MP3 音频提取下载',
    intro: '免费在线把公开 YouTube 视频转成 MP3。粘贴 YouTube 链接、选择音频轨道，即可在浏览器直接下载 192kbps MP3 文件，无需安装客户端或登录。',
    benefitsTitle: '在线把 YouTube 转成 MP3，浏览器直接下载',
    benefitsIntro: 'YouTube 通常会为视频提供独立音轨。TubeSavely 会列出这些音轨及码率，你选中的音轨在下载时会被转换为标准 192kbps MP3 文件，任何设备都能播放。',
    steps: [
      { title: '复制公开 YouTube 链接', description: '打开你有权保存的公开 YouTube 视频并复制链接。' },
      { title: '粘贴并查看音频轨道', description: '将链接提交到 TubeSavely，在结果中筛选纯音频（AUDIO）选项。' },
      { title: '下载 MP3', description: '点击音频轨道的下载，TubeSavely 会在浏览器中把它转换为 192kbps MP3 文件。' },
    ],
    benefits: ['免费在线 YouTube 转 MP3，无需强制登录', '真正的 192kbps MP3 文件，任何设备都能播放', '下载前展示音频码率与文件大小', '支持电脑和手机浏览器直接使用，无需插件或客户端'],
    faqs: [
      { question: '网页版能直接把 YouTube 转成 MP3 吗？', answer: '可以。在解析结果中选择任意纯音频轨道，TubeSavely 会在下载时把它转换为标准 192kbps MP3 文件，直接在浏览器完成，无需客户端或插件。' },
      { question: '提取 YouTube 音频收费吗？', answer: '完全免费，解析与下载均不收费，也不强制注册登录。' },
      { question: '可以选择音频码率吗？', answer: 'YouTube 返回的音轨有不同源码率，TubeSavely 会全部展示。无论选哪条都会转换为 192kbps MP3，选源码率最高的效果最好。' },
      { question: '同时需要下载 MP4 视频怎么办？', answer: '解析结果会同时列出视频格式与纯音频轨道，你可以直接切换到 MP4/HD/4K 格式保存。' },
    ],
    relatedLinks: [
      { label: 'YouTube to MP4 Converter', to: '/youtube-to-mp4' },
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
      { label: 'YouTube Shorts Downloader', to: '/youtube-shorts-downloader' },
    ],
    crossPlatform: {
      heading: '想保存的内容不在 YouTube 上？',
      segments: [
        { text: '如果视频来自其他平台，可以从对应平台页开始：' },
        { label: 'Pinterest 视频下载', to: '/pinterest-video-downloader' },
        { text: '可以解析公开的视频 Pin，' },
        { label: 'Reddit 视频下载', to: '/reddit-video-downloader' },
        { text: '会列出公开帖子的视频与音频流，' },
        { label: 'B站视频下载', to: '/bilibili-video-downloader' },
        { text: '则可以在来源返回独立音轨时只保存音频。下载前都能先看清可用格式。' },
      ],
    },
  },
  'youtube-to-mp4': {
    heading: 'YouTube to MP4 Converter & Downloader',
    intro: 'Free online YouTube to MP4 converter and downloader. Paste a public YouTube URL to inspect available MP4, 720p, 1080p HD, and 4K video formats and save directly in your browser.',
    benefitsTitle: 'Compare MP4 resolutions from 360p to 4K before downloading',
    benefitsIntro: 'TubeSavely displays every MP4 resolution, codec, and file size returned by YouTube so you can pick a fast mobile-friendly download or the highest available HD/4K stream.',
    steps: [
      { title: 'Copy a public YouTube URL', description: 'Copy the share link of a public YouTube video you are permitted to save.' },
      { title: 'Parse available MP4 streams', description: 'Paste the URL into TubeSavely and review all returned MP4 resolutions.' },
      { title: 'Save your MP4 file', description: 'Pick 720p, 1080p HD, or 4K when offered by the source and download in your browser.' },
    ],
    benefits: ['Free online YouTube to MP4 downloads with no software required', 'Shows 720p, 1080p HD, and 4K MP4 options when available', 'Inspect file size and codec before starting a download', 'Optional desktop and Android APK client for local conversion and compression'],
    faqs: [
      { question: 'Is the YouTube to MP4 downloader free online?', answer: 'Yes. Parsing and downloading supported public YouTube videos as MP4 is free directly in your browser.' },
      { question: 'Can I download YouTube videos as 1080p HD or 4K MP4?', answer: 'Yes, whenever the source video provides 1080p HD or 4K streams. Available resolutions depend on the original upload.' },
      { question: 'Why do some high-resolution streams appear muted?', answer: 'YouTube often delivers 1080p and 4K video tracks separately from audio tracks. TubeSavely labels audio and muted streams clearly so you know what you are downloading.' },
      { question: 'Can I convert a video to another format or compress it?', answer: 'Yes. Download the free open-source TubeSavely app for Windows, macOS, Linux, Android, or iOS to compress videos and convert formats locally.' },
    ],
    relatedLinks: [
      { label: 'YouTube to MP3 Converter', to: '/youtube-to-mp3' },
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
      { label: 'Download YouTube Video', to: '/download-youtube-video' },
    ],
    crossPlatform: {
      heading: 'Saving videos from social platforms?',
      segments: [
        { text: 'Public posts on other platforms work the same way: ' },
        { label: 'download Twitter / X videos', to: '/twitter-video-downloader' },
        { text: ' from public posts, use the ' },
        { label: 'Facebook video downloader', to: '/facebook-video-downloader' },
        { text: ' for public videos and Reels, or check whether a public link works with the ' },
        { label: 'Instagram Story downloader', to: '/instagram-story-downloader' },
        { text: ' before a Story expires. Available formats always depend on what the source returns.' },
      ],
    },
  },
  'youtube-to-mp4-zh': {
    heading: 'YouTube 转 MP4 在线高清下载',
    intro: '免费在线 YouTube 转 MP4 下载网站。粘贴公开 YouTube 链接即可查看可用的 MP4、720p、1080p 高清与 4K 格式，无需安装软件即可直接保存。',
    benefitsTitle: '下载前对比 360p 到 4K 的 MP4 清晰度与体积',
    benefitsIntro: 'TubeSavely 会完整展示来源提供的 MP4 分辨率、编码和文件大小，方便你按设备存储空间选择合适的画质。',
    steps: [
      { title: '复制公开 YouTube 链接', description: '复制你有权保存的公开 YouTube 视频地址。' },
      { title: '在线解析 MP4 格式', description: '将链接粘贴到 TubeSavely，查看所有返回的 MP4 清晰度。' },
      { title: '选择画质并保存', description: '按需挑选 720p、1080p 高清或 4K 版本，直接在浏览器中下载。' },
    ],
    benefits: ['免费在线 YouTube 转 MP4，无需安装软件或插件', '来源支持时提供 720p、1080p 高清与 4K 选项', '清晰标注编码、分辨率、静音或音频轨道', '可使用开源客户端进行本地压缩与格式转换'],
    faqs: [
      { question: 'YouTube 转 MP4 免费吗？', answer: '免费。在浏览器中粘贴公开链接即可解析并下载 MP4，不强制登录。' },
      { question: '支持下载 1080p 或 4K MP4 吗？', answer: '支持。只要原视频提供 1080p 或 4K 流，解析结果中就会列出对应选项。' },
      { question: '为什么部分高分辨率视频显示为静音（MUTE）？', answer: 'YouTube 经常将 1080p/4K 高清视频流与音频流分开分发，TubeSavely 会明确标注静音与音频轨道，方便你确认后再下载。' },
      { question: '需要压缩或转换视频格式怎么办？', answer: '可以在下载页面获取免费开源的 TubeSavely 客户端，支持在本地压缩视频体积和转换格式。' },
    ],
    relatedLinks: [
      { label: 'YouTube to MP3 Converter', to: '/youtube-to-mp3' },
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
      { label: 'Download YouTube Video', to: '/download-youtube-video' },
    ],
    crossPlatform: {
      heading: '也要保存社交平台的视频？',
      segments: [
        { text: '其他平台的公开内容也是同样的流程：' },
        { label: '推特 / X 视频下载', to: '/twitter-video-downloader' },
        { text: '可以解析公开推文里的视频，' },
        { label: 'Facebook 视频下载', to: '/facebook-video-downloader' },
        { text: '适用于公开视频与 Reels，' },
        { label: 'Instagram Story 快拍下载', to: '/instagram-story-downloader' },
        { text: '则可以先检查公开 Story 链接当前是否返回可用格式。可用格式始终取决于来源实际提供的内容。' },
      ],
    },
  },
  'youtube-shorts': {
    heading: 'YouTube Shorts Downloader',
    intro: 'Free online YouTube Shorts downloader. Paste any public YouTube Shorts URL to inspect HD MP4, watermark-free source formats, or audio tracks and save directly in your browser.',
    benefitsTitle: 'Save YouTube Shorts in HD MP4 or extract audio',
    benefitsIntro: 'YouTube Shorts links work just like standard YouTube videos in TubeSavely. Inspect all returned vertical HD video streams and standalone audio tracks before downloading.',
    steps: [
      { title: 'Copy the YouTube Shorts link', description: 'Open the public Short on YouTube, tap Share, and copy the Shorts URL.' },
      { title: 'Paste into TubeSavely', description: 'Paste the link into the online downloader to inspect available HD MP4 and audio formats.' },
      { title: 'Download in HD or audio', description: 'Choose your preferred MP4 resolution or audio track and save it to your device.' },
    ],
    benefits: ['Supports public YouTube Shorts links on mobile and desktop', 'Inspect HD MP4 and watermark-free source streams before saving', 'Extract audio tracks from Shorts when provided by YouTube', 'Free online tool with no software or extension required'],
    faqs: [
      { question: 'Are downloaded YouTube Shorts watermark-free?', answer: 'TubeSavely downloads the clean media streams returned by YouTube without adding any watermark. Any text or logo edited into the original video by the creator remains part of the video.' },
      { question: 'Can I download audio or MP3 from a YouTube Short?', answer: 'Yes. Select an audio-only track from the parsed format list and it downloads as a 192kbps MP3 file directly in your browser.' },
      { question: 'Does it work on iPhone, Android, and desktop browsers?', answer: 'Yes. TubeSavely runs in modern mobile and desktop browsers with no installation required.' },
    ],
    relatedLinks: [
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
      { label: 'YouTube to MP3 Converter', to: '/youtube-to-mp3' },
      { label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' },
    ],
  },
  'youtube-shorts-zh': {
    heading: 'YouTube Shorts 短视频下载',
    intro: '免费在线 YouTube Shorts 短视频下载工具。粘贴公开 Shorts 链接即可查看高清 MP4、无水印源格式或音频轨道，在浏览器中直接保存。',
    benefitsTitle: '在线保存高清 YouTube Shorts 视频或提取音频',
    benefitsIntro: 'TubeSavely 支持直接解析 YouTube Shorts 竖屏短视频链接，并在下载前展示所有可用分辨率与独立音频流。',
    steps: [
      { title: '复制 YouTube Shorts 链接', description: '在 YouTube 打开公开的 Shorts 短视频，点击分享并复制链接。' },
      { title: '粘贴并在线解析', description: '将链接提交到 TubeSavely，查看来源返回的高清 MP4 与音频格式。' },
      { title: '选择格式并下载', description: '挑选需要的清晰度或纯音频轨道，直接保存到手机或电脑。' },
    ],
    benefits: ['支持手机与电脑直接解析公开 YouTube Shorts 链接', '下载原始高清 MP4 流，不添加额外水印', '支持单独提取 Shorts 中的音频轨道', '免费在线使用，无需安装软件'],
    faqs: [
      { question: '下载的 YouTube Shorts 会有水印吗？', answer: 'TubeSavely 提供来源返回的原始视频流，不会额外添加水印；若创作者在剪辑画面中自带文字或标志，则会保留在原视频中。' },
      { question: '可以只提取 YouTube Shorts 的音频吗？', answer: '可以。在解析结果中选择纯音频（AUDIO）轨道即可下载，也可用客户端转换为 MP3。' },
      { question: '手机浏览器可以直接用吗？', answer: '可以。iOS、Android 和桌面端现代浏览器均可直接使用。' },
    ],
    relatedLinks: [
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
      { label: 'YouTube to MP3 Converter', to: '/youtube-to-mp3' },
      { label: 'TikTok No Watermark Downloader', to: '/tiktok-no-watermark' },
    ],
  },
  pinterest: {
    heading: 'Pinterest Video Downloader',
    intro: 'Free online Pinterest video downloader for public Video Pins and Idea Pins. Paste a Pinterest link to inspect HD, 4K, and watermark-free MP4 formats and save directly in your browser.',
    benefitsTitle: 'Download Pinterest Video Pins in HD and 4K online',
    benefitsIntro: 'TubeSavely parses public Pinterest Pin links and displays every MP4 resolution returned by Pinterest so you can save clean, high-resolution videos without installing extensions.',
    steps: [
      { title: 'Copy the Pinterest Pin link', description: 'Open a public Video Pin on Pinterest, click Share, and choose Copy link.' },
      { title: 'Paste the Pin URL', description: 'Paste the Pinterest link into TubeSavely and click Parse to inspect available formats.' },
      { title: 'Choose HD or 4K MP4 and save', description: 'Select the highest available MP4 resolution and save the Pinterest video to your device.' },
    ],
    benefits: ['Supports public Pinterest Video Pins and short pin.it links', 'Inspect HD, 4K, and watermark-free MP4 streams before downloading', 'Works online in mobile and desktop browsers with no sign-in', 'Free Pinterest video parsing and downloading'],
    faqs: [
      { question: 'Can I download Pinterest videos in HD or 4K?', answer: 'Yes, when the original Pin provides an HD or 4K video stream. TubeSavely lists all resolutions returned by Pinterest so you can pick the clearest option.' },
      { question: 'Do downloaded Pinterest videos have a watermark?', answer: 'TubeSavely saves the source MP4 stream provided by Pinterest without adding a watermark. Watermarks already embedded by the creator remain in the video.' },
      { question: 'Does it support pin.it short links?', answer: 'Yes. You can paste either a full pinterest.com Pin URL or a public pin.it share link.' },
      { question: 'Why did a Pinterest link return no video formats?', answer: 'Image-only Pins, private boards, or deleted Pins do not contain a public video stream.' },
    ],
    relatedLinks: [
      { label: 'Instagram Video Downloader', to: '/instagram-video-downloader' },
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
    ],
  },
  'pinterest-zh': {
    heading: 'Pinterest 视频下载网站',
    intro: '免费在线 Pinterest 视频下载网站，支持公开视频 Pin 链接解析。粘贴 Pinterest 分享链接即可查看高清 HD/4K 与无水印 MP4 格式并直接保存。',
    benefitsTitle: '在线解析 Pinterest 视频 Pin，支持高清与 4K MP4',
    benefitsIntro: 'TubeSavely 会解析公开的 Pinterest 视频链接（含 pin.it 短链接），列出平台返回的所有 MP4 清晰度，免装插件即可直接保存。',
    steps: [
      { title: '复制 Pinterest 视频链接', description: '在 Pinterest 打开公开的视频 Pin，点击分享并复制链接。' },
      { title: '粘贴并在线解析', description: '将链接（支持 pinterest.com 或 pin.it 短链）粘贴到 TubeSavely 并解析。' },
      { title: '选择 HD/4K MP4 保存', description: '挑选来源返回的最高清晰度 MP4 格式，直接下载到设备。' },
    ],
    benefits: ['支持公开 Pinterest 视频 Pin 与 pin.it 短链接', '下载前展示可用的 HD、4K 与无水印源 MP4 格式', '手机与电脑浏览器通用，无需安装插件或登录', '完全免费在线解析与下载'],
    faqs: [
      { question: '可以下载 HD 或 4K 画质的 Pinterest 视频吗？', answer: '可以。只要原 Pin 提供高清或 4K 视频流，TubeSavely 就会在格式列表中展示对应清晰度供选择。' },
      { question: '下载的 Pinterest 视频带水印吗？', answer: 'TubeSavely 直接保存来源返回的 MP4 流，不会添加水印；若原视频画面本身带有创作者水印则会保留。' },
      { question: '支持 pin.it 短链接吗？', answer: '支持。完整 pinterest.com 链接和公开的 pin.it 分享短链接都可以直接粘贴解析。' },
      { question: '为什么有些 Pinterest 链接解析不到视频？', answer: '纯图片 Pin、私密画板或已删除内容不包含公开视频流，因此不会返回视频格式。' },
    ],
    relatedLinks: [
      { label: 'Instagram Video Downloader', to: '/instagram-video-downloader' },
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
    ],
  },
  reddit: {
    heading: 'Reddit Video Downloader with Sound',
    intro: 'Free online Reddit video downloader. Paste a public Reddit post URL to inspect available video and audio streams and save Reddit videos with sound when the source provides an audio track.',
    benefitsTitle: 'Check Reddit video and audio tracks before saving',
    benefitsIntro: 'Reddit often stores video and audio in separate DASH streams, which is why many downloads end up muted. TubeSavely clearly shows combined streams, video resolutions, and separate audio tracks before you download.',
    steps: [
      { title: 'Copy the Reddit post link', description: 'Open the public Reddit post containing the video, tap Share, and copy the link.' },
      { title: 'Paste and inspect streams', description: 'Paste the Reddit URL into TubeSavely to view available MP4 resolutions and audio tracks.' },
      { title: 'Download with sound', description: 'Choose an available combined format with sound—or save video and audio streams—directly in your browser.' },
    ],
    benefits: ['Supports public Reddit video posts and v.redd.it links', 'Clearly indicates formats with sound versus muted video streams', 'Works online in mobile and desktop browsers with no app required', 'Free parsing and downloading without sign-in'],
    faqs: [
      { question: 'Why do some Reddit videos download without sound?', answer: 'Reddit frequently serves video and audio as separate streams, or the original upload itself is a silent GIF/video. TubeSavely labels muted streams clearly so you can pick a combined format with sound when available.' },
      { question: 'Does it work with private or quarantined subreddits?', answer: 'No. TubeSavely only parses publicly accessible Reddit posts and does not bypass login or privacy restrictions.' },
      { question: 'Is the Reddit video downloader free?', answer: 'Yes. Parsing and downloading supported public Reddit videos is free, and sign-in is optional.' },
    ],
    relatedLinks: [
      { label: 'Twitter / X Video Downloader', to: '/twitter-video-downloader' },
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
    ],
  },
  'reddit-zh': {
    heading: 'Reddit 视频下载（支持带声音）',
    intro: '免费在线 Reddit 视频下载工具。粘贴公开的 Reddit 帖子链接，即可查看可用的视频清晰度与音频轨道，在来源支持时保存带声音的 Reddit 视频。',
    benefitsTitle: '下载前清晰区分带声音格式与静音流',
    benefitsIntro: 'Reddit 经常使用音视频分离流导致下载后没有声音。TubeSavely 会在列表中清晰标注可用分辨率、纯音频轨道及静音标识，避免盲目下载。',
    steps: [
      { title: '复制 Reddit 帖子链接', description: '打开包含视频的公开 Reddit 帖子，点击分享并复制链接。' },
      { title: '粘贴并在线解析', description: '将链接提交到 TubeSavely，查看返回的 MP4 分辨率与音频流。' },
      { title: '选择带声音版本并保存', description: '优先选择带声音的可用格式直接下载到本地设备。' },
    ],
    benefits: ['支持公开 Reddit 视频帖子与 v.redd.it 链接', '清晰标注带声音版本、纯音频轨道与静音流', '浏览器内直接解析，无需安装插件或软件', '免费使用，无需强制登录'],
    faqs: [
      { question: '为什么有些 Reddit 视频下载下来没有声音？', answer: 'Reddit 常采用音画分离流，或原帖本身就是无声动图。TubeSavely 会明确标注静音（MUTE）流，方便你优先选择带声音的格式。' },
      { question: '支持私密板块或受限帖子吗？', answer: '不支持。TubeSavely 仅解析当前可公开访问的 Reddit 帖子，不绕过登录或隐私限制。' },
      { question: '下载 Reddit 视频收费吗？', answer: '完全免费，解析与下载均无需付费。' },
    ],
    relatedLinks: [
      { label: 'Twitter / X Video Downloader', to: '/twitter-video-downloader' },
      { label: 'YouTube Video Downloader', to: '/youtube-video-downloader' },
    ],
  },
  'instagram-story': {
    heading: 'Instagram Story Downloader',
    intro: 'Check and save publicly accessible Instagram Stories online for free. Paste a public Story link into TubeSavely to inspect available HD video and audio formats returned by Instagram.',
    benefitsTitle: 'Inspect publicly accessible Instagram Story formats',
    benefitsIntro: 'Instagram Stories expire after 24 hours and often require an Instagram login. When a Story link is publicly accessible, TubeSavely lists the video and audio formats returned by the source.',
    steps: [
      { title: 'Copy a public Story link', description: 'Open a publicly accessible Instagram Story you have permission to save and copy its share link.' },
      { title: 'Paste and check availability', description: 'Paste the Story URL into TubeSavely to see whether the source returns downloadable media formats.' },
      { title: 'Choose a format and save', description: 'If HD video or audio formats are returned, select your preferred option and download in your browser.' },
    ],
    benefits: ['Free online check for publicly accessible Instagram Stories', 'Displays available HD video and audio tracks before saving', 'No Instagram login or browser extension required', 'Respects account privacy settings'],
    faqs: [
      { question: 'Can I download Stories from private Instagram accounts?', answer: 'No. TubeSavely only processes publicly accessible links and does not bypass private account or Close Friends restrictions.' },
      { question: 'Why might a public Instagram Story link fail to parse?', answer: 'Instagram frequently requires authentication for Stories, or the Story may have already expired after 24 hours. Availability depends on what Instagram exposes publicly.' },
      { question: 'Does TubeSavely also support Instagram Reels?', answer: 'Yes. For public Reels and feed videos, use our Instagram Reels & Video Downloader.' },
    ],
    relatedLinks: [
      { label: 'Instagram Video Downloader', to: '/instagram-video-downloader' },
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
    ],
  },
  'instagram-story-zh': {
    heading: 'Instagram Story 公开快拍下载',
    intro: '免费在线查看并保存可公开访问的 Instagram Story 快拍。粘贴公开 Story 链接，即可检查来源返回的高清视频与音频格式。',
    benefitsTitle: '检查可公开访问的 Instagram Story 格式',
    benefitsIntro: 'Instagram Story 通常在 24 小时后过期，且平台经常要求登录访问。当某条 Story 链接当前可公开访问时，TubeSavely 会列出可用的视频与音频流供保存。',
    steps: [
      { title: '复制公开 Story 链接', description: '打开你有权保存且可公开访问的 Instagram Story，复制分享链接。' },
      { title: '粘贴并检查可用性', description: '将 Story 链接粘贴到 TubeSavely，查看来源是否返回可下载格式。' },
      { title: '选择格式并下载', description: '如有返回高清视频或音频流，选择合适的格式直接保存到设备。' },
    ],
    benefits: ['免费在线检查公开的 Instagram Story 链接', '下载前展示可用高清视频与音频格式', '无需登录 Instagram 账号或安装扩展', '严格遵守账号隐私权限，不绕过私密限制'],
    faqs: [
      { question: '可以下载私密账号或挚友可见的 Story 吗？', answer: '不可以。TubeSavely 仅处理当前公开可访问的内容，不会绕过账号隐私或登录限制。' },
      { question: '为什么公开的 Instagram Story 有时解析失败？', answer: 'Instagram 经常对 Story 施加登录访问限制，或该快拍已超过 24 小时过期。解析结果取决于来源实际公开的数据。' },
      { question: 'Instagram Reels 也可以下载吗？', answer: '可以。公开的 Reels 和普通视频可以直接使用我们的 Instagram Reels 与视频下载页。' },
    ],
    relatedLinks: [
      { label: 'Instagram Video Downloader', to: '/instagram-video-downloader' },
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
    ],
  },
  'youtube-to-mp3-es': {
    heading: 'YouTube a MP3: convertidor y descargador de música gratis',
    intro: 'Convierte videos públicos de YouTube a MP3 gratis online. Pega el enlace, elige una pista de audio y descarga música de YouTube en un archivo MP3 de 192 kbps directamente en tu navegador, sin registrarte ni instalar programas.',
    benefitsTitle: 'Descargar música de YouTube en MP3, sin salir del navegador',
    benefitsIntro: 'YouTube entrega pistas de audio independientes junto al video. TubeSavely las lista con su bitrate y convierte la que elijas a un MP3 estándar de 192 kbps al descargar, listo para reproducir en cualquier dispositivo.',
    steps: [
      { title: 'Copia un enlace público de YouTube', description: 'Abre el video público de YouTube que tienes permiso para guardar y copia su URL.' },
      { title: 'Pega el enlace y revisa las pistas de audio', description: 'Envía el enlace en TubeSavely para ver todas las pistas de solo audio con su bitrate y filtra por AUDIO.' },
      { title: 'Descarga tu MP3', description: 'Pulsa descargar en una pista de audio y TubeSavely la convierte a un archivo MP3 de 192 kbps en tu navegador.' },
    ],
    benefits: ['Convertidor de YouTube a MP3 gratis y sin registro', 'Archivos MP3 reales de 192 kbps, compatibles con todo', 'Revisa bitrate y tamaño antes de descargar', 'Funciona en el móvil y el ordenador, sin extensiones'],
    faqs: [
      { question: '¿Puedo convertir YouTube a MP3 online con TubeSavely?', answer: 'Sí. Elige cualquier pista de solo audio de la lista de formatos y TubeSavely la convierte a un MP3 estándar de 192 kbps durante la descarga, directamente en tu navegador. No necesitas app ni extensión.' },
      { question: '¿Descargar música de YouTube es gratis?', answer: 'Sí. Analizar el enlace y descargar las pistas de audio disponibles es completamente gratis y no hace falta registrarse.' },
      { question: '¿Puedo elegir la calidad o el bitrate del audio?', answer: 'YouTube devuelve pistas con distintos bitrates de origen y TubeSavely los muestra todos. La pista que elijas se convierte a MP3 de 192 kbps, así que la de mayor bitrate de origen da el mejor resultado.' },
      { question: '¿También puedo descargar el video en MP4?', answer: 'Sí. Cada enlace analizado muestra tanto los formatos de video (MP4, HD y 4K) como las pistas de solo audio que devuelve la fuente.' },
    ],
    relatedLinks: [
      { label: 'YouTube a MP4 en HD y 4K', to: '/youtube-to-mp4' },
      { label: 'Descargar videos de YouTube', to: '/download-youtube-video' },
    ],
    crossPlatform: {
      heading: '¿El video que buscas está en otra plataforma?',
      segments: [
        { text: 'Si el clip no está en YouTube, empieza desde la página de su plataforma: puedes ' },
        { label: 'descargar videos de TikTok', to: '/tiktok-video-downloader' },
        { text: ' desde enlaces públicos, guardar ' },
        { label: 'Reels y videos de Instagram', to: '/instagram-video-downloader' },
        { text: ' revisando antes los formatos, o ver todas las ' },
        { label: 'plataformas compatibles', to: '/platforms' },
        { text: ' antes de guardar nada.' },
      ],
    },
  },
  'youtube-to-mp4-es': {
    heading: 'YouTube a MP4: descargar videos en HD y 4K gratis',
    intro: 'Convertidor de YouTube a MP4 gratis online. Pega la URL de un video público de YouTube para revisar los formatos MP4 en 720p, 1080p HD y 4K disponibles y guardarlo directamente en tu navegador.',
    benefitsTitle: 'Compara resoluciones MP4 de 360p a 4K antes de descargar',
    benefitsIntro: 'TubeSavely muestra cada resolución, códec y tamaño de archivo que devuelve YouTube, para que elijas una descarga ligera para el móvil o la máxima calidad HD/4K disponible.',
    steps: [
      { title: 'Copia una URL pública de YouTube', description: 'Copia el enlace para compartir de un video público de YouTube que tienes permiso para guardar.' },
      { title: 'Analiza los formatos MP4 disponibles', description: 'Pega la URL en TubeSavely y revisa todas las resoluciones MP4 que devuelve la fuente.' },
      { title: 'Guarda tu archivo MP4', description: 'Elige 720p, 1080p HD o 4K cuando la fuente lo ofrezca y descárgalo en tu navegador.' },
    ],
    benefits: ['Descarga de YouTube a MP4 gratis, sin instalar programas', 'Opciones MP4 en 720p, 1080p HD y 4K cuando están disponibles', 'Revisa tamaño y códec antes de empezar la descarga', 'App opcional para Android y ordenador con conversión local'],
    faqs: [
      { question: '¿El convertidor de YouTube a MP4 es gratis online?', answer: 'Sí. Analizar y descargar videos públicos de YouTube en MP4 es gratis directamente en tu navegador.' },
      { question: '¿Puedo descargar videos de YouTube en 1080p HD o 4K?', answer: 'Sí, siempre que el video original ofrezca flujos en 1080p HD o 4K. Las resoluciones disponibles dependen de la subida original.' },
      { question: '¿Por qué algunos formatos de alta resolución aparecen sin sonido?', answer: 'YouTube suele entregar el video en 1080p y 4K separado de la pista de audio. TubeSavely etiqueta claramente las pistas de audio y las de video sin sonido para que sepas qué descargas.' },
      { question: '¿Puedo convertir el video a otro formato o comprimirlo?', answer: 'Sí. Descarga la app gratuita y de código abierto TubeSavely para Windows, macOS, Linux, Android o iOS para comprimir videos y convertir formatos en tu dispositivo.' },
    ],
    relatedLinks: [
      { label: 'YouTube a MP3 gratis', to: '/youtube-to-mp3' },
      { label: 'Descargar videos de YouTube', to: '/download-youtube-video' },
    ],
    crossPlatform: {
      heading: '¿Guardas videos de redes sociales?',
      segments: [
        { text: 'Las publicaciones públicas de otras plataformas funcionan igual: puedes ' },
        { label: 'descargar videos de TikTok', to: '/tiktok-video-downloader' },
        { text: ' desde enlaces para compartir, guardar ' },
        { label: 'Reels y videos de Instagram', to: '/instagram-video-downloader' },
        { text: ' o revisar la lista completa de ' },
        { label: 'plataformas compatibles', to: '/platforms' },
        { text: '. Los formatos disponibles siempre dependen de lo que devuelva la fuente.' },
      ],
    },
  },
  'download-youtube-video-es': {
    heading: 'Descargar videos de YouTube gratis online',
    intro: 'Pega un enlace público de YouTube que tengas permiso para descargar y elige MP4 y la calidad que quieras. La calidad HD está disponible cuando la fuente la ofrece.',
    benefitsTitle: 'Descarga videos de YouTube en MP4, en HD cuando esté disponible',
    benefitsIntro: 'TubeSavely lista los formatos MP4 que la fuente pone a disposición para tu enlace, así ves las opciones de calidad antes de guardar nada. Las opciones HD aparecen cuando la fuente las ofrece.',
    steps: [
      { title: 'Pega el enlace de YouTube', description: 'Copia la URL de un video de YouTube que tienes permiso para guardar y pégala en TubeSavely.' },
      { title: 'Analiza y elige MP4', description: 'Envía el enlace y escoge un formato MP4 entre las opciones que devuelve ese video.' },
      { title: 'Guárdalo, sin instalar nada', description: 'Inicia la descarga directamente en tu navegador. No hay nada que instalar ni ninguna app que configurar.' },
    ],
    benefits: ['Descargas MP4 gratis desde enlaces públicos de YouTube', 'Calidad HD cuando la fuente la ofrece', 'Sin programas que instalar: funciona en el navegador', 'Ve formatos y calidad antes de descargar'],
    faqs: [
      { question: '¿Puedo descargar videos de YouTube gratis online?', answer: 'Sí. Pega un enlace público de YouTube en tu navegador para revisar los formatos y descargar gratis. No hace falta registrarse.' },
      { question: '¿Puedo descargar un video de YouTube en MP4?', answer: 'TubeSavely muestra los formatos que devuelve tu enlace. El MP4 suele estar disponible; las opciones exactas dependen del video y de los formatos que ofrezca la fuente.' },
      { question: '¿Puedo descargar un video de YouTube en HD?', answer: 'Sí, cuando la fuente ofrece un formato HD como 720p o 1080p. Revisa las resoluciones disponibles antes de descargar.' },
      { question: '¿Necesito instalar algún programa?', answer: 'No. TubeSavely funciona en tu navegador: pega un enlace y descarga, sin instalar ninguna aplicación.' },
      { question: '¿Qué hago si un enlace de YouTube falla?', answer: 'Comprueba que el enlace sea público y que el video siga disponible. Los videos privados, con restricción de edad o de región, o eliminados pueden no funcionar.' },
    ],
    relatedLinks: [
      { label: 'YouTube a MP3 gratis', to: '/youtube-to-mp3' },
      { label: 'YouTube a MP4 en HD y 4K', to: '/youtube-to-mp4' },
    ],
    crossPlatform: {
      heading: '¿También guardas videos de otras plataformas?',
      segments: [
        { text: 'El mismo proceso sirve para enlaces públicos de otros sitios: ' },
        { label: 'descarga videos de TikTok', to: '/tiktok-video-downloader' },
        { text: ', guarda ' },
        { label: 'Reels y videos de Instagram', to: '/instagram-video-downloader' },
        { text: ' o consulta las ' },
        { label: 'plataformas compatibles', to: '/platforms' },
        { text: ' para ver todo lo que puedes analizar.' },
      ],
    },
  },
  'tiktok-es': {
    heading: 'Descargar videos de TikTok gratis en HD',
    intro: 'Descarga videos públicos de TikTok gratis online. Pega el enlace de un video de TikTok para revisar los formatos en HD, 4K, sin marca de agua o solo audio que devuelve la fuente.',
    benefitsTitle: 'Descarga videos de TikTok compatibles en HD o audio',
    benefitsIntro: 'TubeSavely obtiene la información del video y los formatos disponibles directamente en tu navegador. La disponibilidad en HD y sin marca de agua depende de lo que TikTok devuelva para ese enlace.',
    steps: [
      { title: 'Copia el enlace de un video de TikTok', description: 'Usa la opción de compartir en un video público que tienes permiso para descargar y copia su enlace.' },
      { title: 'Envía el enlace', description: 'Abre TubeSavely y pega la URL de TikTok en el campo de entrada.' },
      { title: 'Revisa y descarga', description: 'Elige entre los formatos en HD, sin marca de agua o solo audio que devuelva ese video e inicia tu descarga.' },
    ],
    benefits: ['Análisis y descarga de TikTok gratis online', 'Revisa formatos HD, 4K y sin marca de agua antes de guardar', 'Extrae pistas de audio cuando la fuente las ofrece', 'Funciona en el móvil y el ordenador sin instalar una app'],
    faqs: [
      { question: '¿Descargar videos de TikTok es gratis?', answer: 'Sí. TubeSavely analiza y descarga videos gratis, y no hace falta registrarse.' },
      { question: '¿Funciona con cualquier video de TikTok?', answer: 'No. Los videos privados, eliminados, con restricción regional o inaccesibles pueden no estar disponibles. Los cambios de la plataforma también pueden afectar a la extracción.' },
      { question: '¿TubeSavely quita la marca de agua de TikTok?', answer: 'TubeSavely no promete eliminar marcas de agua. Si la fuente ofrece un flujo sin marca de agua o en HD, aparecerá en la lista de formatos.' },
      { question: '¿Puedo descargar el sonido o el audio de TikTok?', answer: 'Cuando TikTok devuelve una pista de solo audio para la publicación, puedes seleccionarla en la lista de formatos y guardarla en su formato de origen, o convertir el archivo a MP3 con la app TubeSavely.' },
    ],
    relatedLinks: [
      { label: 'Reels y videos de Instagram', to: '/instagram-video-downloader' },
      { label: 'Plataformas compatibles', to: '/platforms' },
    ],
  },
  'instagram-es': {
    heading: 'Descargar Reels y videos de Instagram en HD',
    intro: 'Descarga Reels, videos y audio públicos de Instagram gratis online. Pega el enlace para compartir de un Reel o video público y revisa los formatos en HD y sin marca de agua que devuelve Instagram.',
    benefitsTitle: 'Revisa los formatos en HD y sin marca de agua de tu Reel',
    benefitsIntro: 'TubeSavely procesa enlaces públicos de Reels y videos de Instagram en tu navegador. Las cuentas privadas, las publicaciones con acceso restringido y el contenido limitado pueden no estar disponibles.',
    steps: [
      { title: 'Copia un enlace de Instagram', description: 'Copia el enlace de un Reel o video público que tienes permiso para guardar.' },
      { title: 'Pega el enlace en TubeSavely', description: 'Abre el descargador online y pega el enlace de Instagram.' },
      { title: 'Elige un formato de la fuente', description: 'Revisa los formatos de video en HD, audio o sin marca de agua que devuelve la fuente y descárgalo a tu dispositivo.' },
    ],
    benefits: ['Análisis gratuito de Reels y videos públicos de Instagram', 'Revisa la calidad HD y las versiones sin marca de agua antes de guardar', 'Consulta las pistas de audio cuando Instagram las ofrece', 'Sin extensión de navegador ni inicio de sesión'],
    faqs: [
      { question: '¿Puedo descargar Reels de Instagram sin marca de agua?', answer: 'Solo si la fuente ofrece una versión sin marca de agua. Una marca incrustada en el video original permanece en el archivo.' },
      { question: '¿Puedo descargar Stories o audio de Instagram?', answer: 'Los enlaces accesibles públicamente se pueden revisar en busca de flujos de video y audio disponibles. La disponibilidad depende de lo que devuelva la fuente.' },
      { question: '¿Puedo descargar videos de una cuenta privada?', answer: 'El contenido privado o con acceso restringido no está garantizado. TubeSavely no se salta la configuración de privacidad de las cuentas.' },
      { question: '¿Descargar de Instagram es gratis?', answer: 'Sí. El análisis y la descarga son gratuitos y no hace falta registrarse.' },
    ],
    relatedLinks: [
      { label: 'Descargar videos de TikTok', to: '/tiktok-video-downloader' },
      { label: 'Plataformas compatibles', to: '/platforms' },
    ],
  },
}

