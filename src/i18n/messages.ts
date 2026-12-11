import type { useTranslations } from 'next-intl';
import type { Locale } from './routing';
import type english from './messages/en.json';

export type Messages = typeof english;

export type Translator<Namespace extends keyof Messages> =
  ReturnType<typeof useTranslations<Namespace>>;

declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}
