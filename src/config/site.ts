// Site-wide configuration for Juggernaut Industries Limited
import type { Translator } from '@/i18n/messages';
import { contentImages } from '@/assets';

export const siteConfig = {
  name: 'Juggernaut Industries Limited',
  shortName: 'JIL',
  tagline: 'Mining & Exploration Services',
  description:
    'Juggernaut Industries Limited was incorporated in 2006 with the corporate Affairs Commission of Nigeria to provide quality services and products to our clients and customers.',
  url: 'https://juggernautind.com',
  founded: 2006,
  location: {
    address: '3 Wiser Estate, Off Regent School Road',
    city: 'Mabushi',
    state: 'Abuja',
    country: 'Nigeria',
    full: '3 Wiser Estate, Off Regent School Road, Mabushi - Abuja, FCT, Nigeria',
  },
  contact: {
    email: 'info@juggernautind.com',
    phone: '+234 7052440133',
  },
  social: {
    linkedin: 'https://ng.linkedin.com/company/juggernaut-industries-ltd',
    twitter: '',
    facebook: '',
    instagram: '',
  },
  vision:
    "To be Nigeria's leading multidisciplinary services company, recognised for unwavering excellence, the quality of our people, and the strength of our values.",
  mission:
    'To become the preferred company of choice in the hearts and minds of our clients and customers recognized for providing quality and reliable products and services.',
};

export function getNavigation(t: Translator<'SiteData'>) {
  return {
    main: [
      { label: t('home'), href: '/' },
      {
        label: t('about'),
        href: '/about',
        submenu: [
          { label: t('whoWeAre'), href: '/about', description: t('aboutSummary') },
          { label: t('team'), href: '/about/team', description: t('teamSummary') },
        ],
      },
      {
        label: t('services'),
        href: '/services',
        submenu: [
          { label: t('mining'), href: '/services#mining', description: t('miningSummary') },
          // { label: 'Agriculture & Agro-Processing', href: '/services/agriculture', description: 'Shea butter processing & export' },
          { label: t('construction'), href: '/services#construction', description: t('constructionSummary') },
          { label: t('renewables'), href: '/services#solar-energy', description: t('renewablesSummary') },
        ],
      },
      { label: t('projects'), href: '/projects' },
      {
        label: t('media'),
        href: '/media/gallery',
        submenu: [
          { label: t('gallery'), href: '/media/gallery', description: t('gallerySummary') },
          { label: t('videos'), href: '/media/videos', description: t('videosSummary') },
        ],
      },
      { label: t('news'), href: '/news' },
    ],
    services: [
      { label: t('mining'), href: '/services#mining', icon: 'Pickaxe' },
      // { label: 'Agriculture & Agro-Processing', href: '/services/agriculture', icon: 'Leaf' },
      { label: t('construction'), href: '/services#construction', icon: 'Building2' },
      { label: t('renewables'), href: '/services#solar-energy', icon: 'Sun' },
    ],
    footer: {
      company: [
        { label: t('aboutUs'), href: '/about' },
        { label: t('ourTeam'), href: '/about/team' },
        { label: t('careers'), href: '/careers' },
        { label: t('news'), href: '/news' },
      ],
      services: [
        { label: t('mining'), href: '/services#mining' },
        // { label: 'Agriculture & Agro-Processing', href: '/services/agriculture' },
        { label: t('construction'), href: '/services#construction' },
        { label: t('renewables'), href: '/services#solar-energy' },
      ],
      legal: [
        { label: t('privacy'), href: '/privacy' },
        { label: t('terms'), href: '/terms' },
        { label: t('hse'), href: '/hse-policy' },
      ],
    },
  };
}

export function getStats(t: Translator<'SiteData'>) {
  return [
    { value: 20, suffix: '+', label: t('yearsExperience'), description: t('since') },
    // { value: 5, suffix: '+', label: 'Major Projects', description: 'Government & Private' },
    { value: 3, suffix: '', label: t('sectors'), description: t('diversified') },
    { value: 100, suffix: '%', label: t('owned'), description: t('localCompany') },
  ];
}

export function getHeroContent(t: Translator<'SiteData'>) {
  return {
    eyebrow: t('heroEyebrow'),
    headline: ["JUGGERNAUT", "INDUSTRIES"],
    tagline: t('mining'),
    taglineAccent: t('services'),
    subheadline: "Building Africa's mineral future",
    description:
      t('heroDescription'),
    cta: {
      primary: { label: t('learnMore'), href: "/about" },
      secondary: { label: "Contact Us", href: "/contact" },
    },
  };
}

// Hero slides for rotating background and floating card
export const heroSlides = [
  {
    id: 'mining',
    image: contentImages.drilling,
    title: 'Mining & Exploration',
    subtitle: 'Core Service',
    description: 'Expert mineral exploration with our own drill rigs, geophysics equipment and in-house laboratory.',
    link: { label: 'Explore Mining', href: '/services#mining' },
  },
  // {
  //   id: 'agriculture',
  //   image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop',
  //   title: 'Agriculture & Agro-Processing',
  //   subtitle: 'Shea Butter',
  //   description: 'Strategic shea assets in Nigeria with post-harvesting and processing infrastructure for local and international markets.',
  //   link: { label: 'Explore Agriculture', href: '/services/agriculture' },
  // },
  // {
  //   id: 'construction',
  //   image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop',
  //   title: 'Construction',
  //   subtitle: 'Infrastructure',
  //   description: 'Building Nigeria\'s future with quality infrastructure and construction services.',
  //   link: { label: 'Explore Construction', href: '/services#construction' },
  // },
  // {
  //   id: 'solar',
  //   image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop',
  //   title: 'Renewable Energy',
  //   subtitle: 'Solar & Electrification',
  //   description: 'Reliable solar and electrification solutions with a proven track record across Nigeria.',
  //   link: { label: 'Explore Renewable Energy', href: '/services#solar-energy' },
  // },
];

// Thumbnail images for hero section
export const heroThumbnails = [
  {
    src: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=400',
    alt: 'Drilling operations',
  },
  {
    src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=400',
    alt: 'Geophysics survey',
  },
  {
    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=400',
    alt: 'Mining site',
  },
  {
    src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=400',
    alt: 'Laboratory analysis',
  },
];

export const galleryThumbnails = [
  {
    id: 1,
    src: contentImages.mining1,
  },
  {
    id: 2,
    src: contentImages.mining2,
  },
  {
    id: 3,
    src: contentImages.mining3,
  },
  {
    id: 4,
    src: contentImages.agriculture,
  },
];
