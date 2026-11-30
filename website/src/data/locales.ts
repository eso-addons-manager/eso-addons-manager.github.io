export const localeInfo = {
  en: { name: 'English', ogLocale: 'en_US' },
  fr: { name: 'Français', ogLocale: 'fr_FR' },
  de: { name: 'Deutsch', ogLocale: 'de_DE' },
  es: { name: 'Español', ogLocale: 'es_ES' },
  uk: { name: 'Українська', ogLocale: 'uk_UA' },
} as const;

export type Locale = keyof typeof localeInfo;
export const defaultLocale = 'en';
export const locales: readonly Locale[] = ['en', 'fr', 'de', 'es', 'uk'];

export function localePath(locale: Locale) {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

export function localizedPaths() {
  return locales.filter((locale) => locale !== defaultLocale).map((locale) => ({ params: { locale } }));
}
