import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import type { Messages } from './messages';
import { routing, type Locale } from './routing';

const loadMessages = {
  en: () => import('./messages/en.json'),
  fr: () => import('./messages/fr.json'),
  ar: () => import('./messages/ar.json'),
} satisfies Record<Locale, () => Promise<{ default: Messages }>>;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: (await loadMessages[locale]()).default,
    timeZone: 'Africa/Lagos',
  };
});
