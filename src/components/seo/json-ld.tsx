import { useTranslations } from 'next-intl';

export function OrganizationJsonLd() {
  const t = useTranslations('Metadata');
  const sectors = useTranslations('Contact');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Juggernaut Industries Limited',
    alternateName: 'JIL',
    url: 'https://juggernautind.com',
    logo: 'https://juggernautind.com/logo.png',
    foundingDate: '2006',
    description: t('home.description'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3 Wiser Estate, Off Regent School Road',
      addressLocality: 'Mabushi',
      addressRegion: 'Abuja',
      addressCountry: 'NG',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+234-7052440133',
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    sameAs: [
      'https://ng.linkedin.com/company/juggernaut-industries-ltd',
    ],
    areaServed: {
      '@type': 'Country',
      name: 'Nigeria',
    },
    knowsAbout: [
      sectors('mining'),
      sectors('agriculture'),
      sectors('construction'),
      sectors('renewables'),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Juggernaut Industries Limited',
    image: 'https://juggernautind.com/logo.png',
    url: 'https://juggernautind.com',
    telephone: '+234-7052440133',
    email: 'info@juggernautind.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3 Wiser Estate, Off Regent School Road',
      addressLocality: 'Mabushi, Abuja',
      addressRegion: 'FCT',
      postalCode: '900108',
      addressCountry: 'NG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 9.0820,
      longitude: 7.4262,
    },
    priceRange: '$$$$',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
