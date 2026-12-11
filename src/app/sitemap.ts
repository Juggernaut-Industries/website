import type { MetadataRoute } from 'next';
import { getTranslations } from 'next-intl/server';
import { getProjects } from '@/config/projects';
import { getNewsArticles } from '@/config/news';
import { getLocalizedUrls } from '@/i18n/metadata';
import { routing } from '@/i18n/routing';

type Entry = Pick<MetadataRoute.Sitemap[number], 'changeFrequency' | 'priority' | 'lastModified'> & {
  pathname: string;
};

const pages: Entry[] = [
  { pathname: '/', changeFrequency: 'monthly', priority: 1 },
  { pathname: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { pathname: '/about/our-story', changeFrequency: 'yearly', priority: 0.6 },
  { pathname: '/about/team', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/services', changeFrequency: 'monthly', priority: 0.9 },
  { pathname: '/projects', changeFrequency: 'monthly', priority: 0.8 },
  { pathname: '/news', changeFrequency: 'weekly', priority: 0.7 },
  { pathname: '/media/gallery', changeFrequency: 'monthly', priority: 0.5 },
  { pathname: '/media/videos', changeFrequency: 'monthly', priority: 0.5 },
  { pathname: '/hse-policy', changeFrequency: 'yearly', priority: 0.4 },
  { pathname: '/careers', changeFrequency: 'monthly', priority: 0.6 },
  { pathname: '/contact', changeFrequency: 'yearly', priority: 0.7 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locale = routing.defaultLocale;
  const [projects, news] = await Promise.all([
    getTranslations({ locale, namespace: 'ProjectData' }),
    getTranslations({ locale, namespace: 'NewsData' }),
  ]);
  const projectPages: Entry[] = getProjects(projects).map(({ href }) => ({
    pathname: href,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));
  const articles: Entry[] = getNewsArticles(news).map(({ href, date }) => ({
    pathname: href,
    lastModified: date,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  return [...pages, ...projectPages, ...articles].flatMap(({ pathname, ...entry }) => {
    const languages = getLocalizedUrls(pathname);
    return routing.locales.map((locale) => ({
      ...entry,
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
