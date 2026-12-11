import { ClientMessages } from '@/i18n/client-messages';
import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import GalleryPage from './gallery-content';

export const generateMetadata = localizedMetadata('gallery', '/media/gallery');

export default async function Page({ params }: PageProps<'/[locale]/media/gallery'>) {
  const locale = requireLocale((await params).locale);
  return (
    <ClientMessages locale={locale} namespaces={['Gallery']}>
      <GalleryPage />
    </ClientMessages>
  );
}
