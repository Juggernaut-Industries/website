import type { Metadata } from 'next';
import { ClientMessages } from '@/i18n/client-messages';
import { setRequestLocale } from 'next-intl/server';
import { fontVariables, notoSansArabic } from '@/lib/fonts';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { SmoothScrollProvider } from '@/components/animations/smooth-scroll';
import { OrganizationJsonLd, LocalBusinessJsonLd } from '@/components/seo/json-ld';
import { Toaster } from '@/components/ui/sonner';
import { getDirection, routing } from '@/i18n/routing';
import { requireLocale } from '@/i18n/route-locale';
import { siteConfig } from '@/config/site';
import '../globals.css';

export const metadata: Metadata = {
  title: { default: siteConfig.name, template: '%s | Juggernaut Industries' },
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/icon0.svg',
    apple: '/apple-icon.png',
  },
  manifest: '/manifest.json',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const locale = requireLocale((await params).locale);

  setRequestLocale(locale);
  const dir = getDirection(locale);

  return (
    <html lang={locale} dir={dir} className="scroll-smooth">
      <body className={`${fontVariables} ${dir === 'rtl' ? notoSansArabic.variable : ''} antialiased bg-deep-navy text-off-white`}>
        <OrganizationJsonLd />
        <LocalBusinessJsonLd />
        <ClientMessages locale={locale}>
          <SmoothScrollProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </SmoothScrollProvider>
          <Toaster dir={dir} position="top-center" />
        </ClientMessages>
      </body>
    </html>
  );
}
