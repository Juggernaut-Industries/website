import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { siteConfig } from '@/config/site';
import { getPathname } from './navigation';
import { routing, type Locale } from './routing';
import type { Messages } from './messages';
import { requireLocale } from './route-locale';

const openGraphLocales = {
  en: 'en_NG',
  fr: 'fr_FR',
  ar: 'ar',
} satisfies Record<Locale, string>;

export function getLocalizedUrls(pathname: string) {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => {
      const path = getPathname({ href: pathname, locale });
      return [locale, path === '/' ? siteConfig.url : new URL(path, siteConfig.url).href];
    }),
  );

  return Object.assign(languages, { 'x-default': languages[routing.defaultLocale] });
}

export function pageMetadata({
  locale,
  pathname,
  title,
  description,
  type = 'website',
}: {
  locale: Locale;
  pathname: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
}): Metadata {
  const languages = getLocalizedUrls(pathname);
  const url = getPathname({ href: pathname, locale });
  const images = [new URL('/opengraph-image', siteConfig.url)];

  return {
    title: pathname === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type,
      title,
      description,
      url,
      images,
      siteName: siteConfig.name,
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales.filter((other) => other !== locale).map((other) => openGraphLocales[other]),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

type PageKey = keyof Messages['Metadata'];

export function localizedMetadata(page: PageKey, pathname: string) {
  return async ({ params }: { params: Promise<{ locale: string }> }) => {
    const locale = requireLocale((await params).locale);
    const t = await getTranslations({ locale, namespace: 'Metadata' });
    return pageMetadata({
      locale,
      pathname,
      title: t(`${page}.title`),
      description: t(`${page}.description`),
    });
  };
}
