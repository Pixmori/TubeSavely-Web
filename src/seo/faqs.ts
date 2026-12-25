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
