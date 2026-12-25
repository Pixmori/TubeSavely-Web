export type PlatformPage = {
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
