import { HeroFlow, HeroIntroPanel } from '@/components/sections/hero-flow';
import { IntroBlend } from '@/components/sections/intro-blend';
import { ClientMessages } from '@/i18n/client-messages';
import { localizedMetadata } from '@/i18n/metadata';
import { requireLocale } from '@/i18n/route-locale';

export const generateMetadata = localizedMetadata('home', '/');

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = requireLocale((await params).locale);
  return (
    <ClientMessages locale={locale} namespaces={['Hero', 'Intro']}>
      <HeroFlow />
      <HeroIntroPanel />
      <IntroBlend />
    </ClientMessages>
  );
}
