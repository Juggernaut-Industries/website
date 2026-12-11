import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fr', 'ar'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  localeDetection: false,
  localeCookie: false,
  alternateLinks: false,
});

export const localeHeader = 'X-Site-Locale';

export type Locale = (typeof routing.locales)[number];

export const localeNames = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
} satisfies Record<Locale, string>;

export function getDirection(locale: Locale) {
  return locale === 'ar' ? 'rtl' : 'ltr';
}
