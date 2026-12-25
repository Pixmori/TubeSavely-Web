import { getSeoPage, type Locale } from '@/seo/pages'
import { localeHomePath } from '@/i18n'

/**
 * Resolves the navigation path when switching language on the given route.
 * Returns `undefined` when staying on the current page (same locale, or a
 * non-SEO app route such as /login, /profile, /settings).
 */
export function resolveLocaleSwitchPath(
  currentPath: string,
  currentLocale: Locale,
  targetLocale: Locale,
): string | undefined {
  if (targetLocale === currentLocale) return undefined
  const page = getSeoPage(currentPath)
  if (!page) return undefined
  return page.alternates[targetLocale] ?? localeHomePath(targetLocale)
}
