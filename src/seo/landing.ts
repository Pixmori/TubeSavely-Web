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
      { label: 'TikTok Video Download No Watermark', to: '/tiktok-video-download-no-watermark' },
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
      { label: 'TikTok Video Download No Watermark', to: '/tiktok-video-download-no-watermark' },
      { label: 'Instagram Video Downloader', to: '/instagram-video-downloader' },
    ],
  },
  'tiktok-watermark-guide': {
    heading: 'TikTok Video Download No Watermark',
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
      { label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' },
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
    heading: 'Instagram 视频下载与无水印格式',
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
  },
  'youtube-mp4-zh': {
    heading: '下载 YouTube 视频为 MP4',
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
      { question: '需要付费吗？', answer: 'TubeSavely 提供免费的解析和下载，无需强制登录即可使用。' },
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
    relatedLinks: [{ label: 'TikTok Video Downloader', to: '/tiktok-video-downloader' }],
  },
  youtube: {
    heading: 'YouTube Video Downloader',
    intro: 'Save videos from publicly accessible YouTube links with TubeSavely. Paste a video URL, review the formats returned by the source, and choose an available option for offline viewing.',
    benefitsTitle: 'A straightforward way to save YouTube videos',
    benefitsIntro: 'TubeSavely keeps the workflow simple and shows the formats made available for the video you submit. Quality and format options can vary by video and source restrictions.',
    steps: [
      { title: 'Copy a YouTube link', description: 'Copy the URL of a YouTube video that you are allowed to save.' },
      { title: 'Paste the link', description: 'Open TubeSavely and paste the link into the downloader (sign-in is optional).' },
      { title: 'Choose an available format', description: 'Review the returned formats and select an option to download.' }
    ],
    benefits: ['Free video parsing and downloads', 'Available formats are shown before downloading', 'Download history stays associated with your account', 'Works in a modern desktop or mobile browser'],
    faqs: [
      { question: 'Is TubeSavely free to use?', answer: 'Yes. Video parsing and downloads are free, and sign-in is optional.' },
      { question: 'Can I choose video quality?', answer: 'TubeSavely displays the formats and quality options returned for the submitted video. Available options vary by video.' },
      { question: 'Can I download private or restricted videos?', answer: 'No guarantee is made for private, age-restricted, region-restricted, or otherwise inaccessible videos. Only use content you are authorized to access and save.' },
      { question: 'Why might a YouTube link fail?', answer: 'The video may be unavailable, restricted, or temporarily inaccessible, or the source platform may have changed its delivery methods.' }
    ]
  },
  tiktok: {
    heading: 'TikTok Video Downloader',
    intro: 'Use TubeSavely to parse supported, publicly accessible TikTok video links and review the available download formats. Paste a link to get started with a simple browser-based workflow.',
    benefitsTitle: 'Download supported TikTok videos in a few steps',
    benefitsIntro: 'TubeSavely retrieves video information and the media formats available from the source. Results can vary with privacy settings, regional availability, and TikTok access controls.',
    steps: [
      { title: 'Copy a TikTok video link', description: 'Use the share option on a video you are permitted to download and copy its link.' },
      { title: 'Submit the link', description: 'Open TubeSavely and paste the TikTok URL into the input field.' },
      { title: 'Review and download', description: 'Choose from the formats returned for that video and start your download.' }
    ],
    benefits: ['Free parsing and downloading', 'Supports standard TikTok video links when accessible', 'See available formats before downloading', 'Keep extraction history linked to your account'],
    faqs: [
      { question: 'Is the TikTok downloader free?', answer: 'Yes. TubeSavely provides video parsing and downloads for free, and sign-in is optional.' },
      { question: 'Does it work with every TikTok video?', answer: 'No. Private, removed, region-restricted, or otherwise inaccessible videos may not be available. Platform changes can also affect extraction.' },
      { question: 'Does TubeSavely remove the TikTok watermark?', answer: 'TubeSavely does not promise watermark removal. The result depends on the media formats provided by the source.' },
      { question: 'Can I download someone else’s TikTok video?', answer: 'Only download videos when you have permission or another lawful basis to do so. Respect the creator’s rights and TikTok’s terms.' }
    ]
  },
  instagram: {
    heading: 'Instagram Video Downloader Without Watermark',
    intro: 'Check whether a public Instagram Reel or video is available without a watermark. Copy the original share link and review the formats Instagram makes available. TubeSavely cannot guarantee a watermark-free version.',
    benefitsTitle: 'Check what the source provides for your Reel',
    benefitsIntro: 'TubeSavely can process supported Instagram video links when the source makes the media accessible. Private accounts, login-gated posts, and restricted content may not be available.',
    steps: [
      { title: 'Copy an Instagram link', description: 'Copy the link to a public Reel or video that you have permission to save.' },
      { title: 'Paste the link into TubeSavely', description: 'Open the downloader and paste the Instagram link.' },
      { title: 'Select an available source format', description: 'Review the returned formats. If a watermark-free version is available, choose it; otherwise a watermark may remain.' }
    ],
    benefits: ['Free parsing and downloading', 'Supports accessible Instagram video links', 'Review media details before downloading', 'Keep extraction history in your account'],
    faqs: [
      { question: 'Can I download Instagram Reels without a watermark?', answer: 'Only if the source provides a watermark-free version. A watermark embedded in the original video stays in the file.' },
      { question: 'Can I download videos from a private account?', answer: 'Private or login-restricted content is not guaranteed to work. TubeSavely does not bypass account privacy settings.' },
      { question: 'Is the Instagram downloader free?', answer: 'Yes. Parsing and downloading are free, and sign-in is optional.' },
      { question: 'Why is an Instagram link unavailable?', answer: 'The post may be private, deleted, region-restricted, or temporarily inaccessible, or Instagram may have changed its delivery behavior.' }
    ],
    relatedLinks: [{ label: 'Video Downloader No Watermark', to: '/video-downloader-no-watermark' }],
  },
  // Verb-phrase angle: "download a YouTube video" as an action (MP4 / HD /
  // no software to install), rather than the tool-noun angle of the
  // existing /youtube-video-downloader page. Copy is written to differ from
  // that page so the two YouTube pages do not compete on identical text.
  'download-youtube-video': {
    heading: 'Download YouTube Video',
    intro: 'Download a YouTube video in minutes: paste the link of a video you are allowed to save and pick an MP4 format in the quality you want. TubeSavely runs entirely in your browser — nothing to install.',
    benefitsTitle: 'Download YouTube videos as MP4, in HD when available',
    benefitsIntro: 'TubeSavely lists the MP4 formats the source makes available for your link, so you can see the quality options before you save anything. HD options appear when the source provides them.',
    steps: [
      { title: 'Paste the YouTube link', description: 'Copy the URL from a YouTube video you are allowed to save and paste it into TubeSavely.' },
      { title: 'Submit and choose MP4', description: 'Submit the link and pick an MP4 format from the options returned for that video.' },
      { title: 'Save it — no software needed', description: 'Start the download right in your browser. There is nothing to install and no desktop app to set up.' }
    ],
    benefits: ['Free MP4 downloads from public YouTube links', 'HD quality when the source provides it', 'No software to install — works in the browser', 'See formats and quality before you download'],
    faqs: [
      { question: 'Is it free to download a YouTube video?', answer: 'Yes. TubeSavely does not charge for parsing or downloading, and sign-in is optional.' },
      { question: 'Can I download a YouTube video as MP4?', answer: 'TubeSavely shows the formats returned for your link. MP4 is commonly available; the exact options depend on the video and the formats the source provides.' },
      { question: 'Can I choose HD quality?', answer: 'When the source returns HD formats for a video, they appear in the format list and you can pick one. Not every video offers HD.' },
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
      { label: 'TikTok Video Download No Watermark', to: '/tiktok-video-download-no-watermark' },
    ]
  },
  // Chinese page. All copy is in Chinese; the template labels above are
  // overridden per page (eyebrow / buttons / FAQ heading / responsibility).
  'youtube-zh': {
    heading: 'YouTube视频下载',
    intro: '免费在线下载 YouTube 视频：粘贴公开视频链接，选择可用格式即可保存。无需安装任何软件，在浏览器里就能完成，支持 MP4。',
    eyebrow: '免费在线视频下载',
    ctaPrimary: '打开 TubeSavely',
    ctaSecondary: '查看支持的平台',
    signInNote: '免费使用，无需强制登录即可解析和下载。',
    stepsHeading: '如何下载',
    faqHeading: '常见问题',
    responsibilityTitle: '请合理使用 TubeSavely',
    responsibilityText: '仅在你有权保存内容时下载，并遵守创作者的权利和各平台的使用条款。可用性取决于来源平台、隐私设置、地区和访问限制。',
    relatedHeading: '相关指南',
    benefitsTitle: '免费下载 YouTube 视频，支持 MP4',
    benefitsIntro: 'TubeSavely 会列出来源为你的链接提供的 MP4 格式，下载前就能看到可选画质。有高清格式时也可以选择。',
    steps: [
      { title: '复制 YouTube 视频链接', description: '复制你有权保存的 YouTube 视频链接。' },
      { title: '粘贴链接', description: '打开 TubeSavely，把链接粘贴到下载框里（登录可选）。' },
      { title: '选择格式并保存', description: '查看返回的格式列表，选择 MP4 和想要的画质，开始下载。' }
    ],
    benefits: ['免费解析和下载公开 YouTube 视频', '支持 MP4，高清格式可用时可选', '无需安装软件，浏览器里直接用', '下载前就能看到可选格式和画质'],
    faqs: [
      { question: 'YouTube视频下载是免费的吗？', answer: '是的，TubeSavely 的解析和下载都是免费的，无需强制登录即可使用。' },
      { question: '怎么下载 YouTube 视频？', answer: '复制公开视频链接，在 TubeSavely 中直接粘贴提交，查看返回的格式列表，选择 MP4 格式保存即可。' },
      { question: '能选画质和 MP4 格式吗？', answer: '可以。TubeSavely 会显示来源为该视频提供的格式和画质选项，MP4 通常都有；具体可选画质取决于视频和来源提供的格式。' },
      { question: '需要安装软件吗？', answer: '不需要。TubeSavely 直接在浏览器里运行，粘贴链接即可下载，不用装桌面软件。' },
      { question: '链接下载失败怎么办？', answer: '先确认链接是公开的、视频仍然可以观看。私有、年龄限制、地区限制或已删除的视频可能无法下载；来源平台的播放方式偶尔也会变化。' }
    ],
    relatedLinks: [{ label: 'Download YouTube Video', to: '/download-youtube-video' }]
  }
}

