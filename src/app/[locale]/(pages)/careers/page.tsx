import { ClientMessages } from '@/i18n/client-messages';
import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import CareersPage from './careers-content';

export const generateMetadata = localizedMetadata('careers', '/careers');

export default async function Page({ params }: PageProps<'/[locale]/careers'>) {
  const locale = requireLocale((await params).locale);
  return (
    <ClientMessages locale={locale} namespaces={['Careers']}>
      <CareersPage />
    </ClientMessages>
  );
}
