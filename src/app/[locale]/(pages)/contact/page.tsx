import { ClientMessages } from '@/i18n/client-messages';
import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import ContactPage from './contact-content';

export const generateMetadata = localizedMetadata('contact', '/contact');

export default async function Page({ params }: PageProps<'/[locale]/contact'>) {
  const locale = requireLocale((await params).locale);
  return (
    <ClientMessages locale={locale} namespaces={['Contact']}>
      <ContactPage />
    </ClientMessages>
  );
}
