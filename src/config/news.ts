// News configuration for Juggernaut Industries Limited
import type { Translator } from '@/i18n/messages';
import type { StaticImageData } from "next/image";
import { contentImages } from "@/assets";

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  link?: string;
  date: string;
  author: string;
  image: string | StaticImageData;
  images?: (string | StaticImageData)[]; // Multiple images support
  href: string;
  content: string;
  tags: string[];
  featured?: boolean;
}

export function getNewsArticles(t: Translator<'NewsData'>): NewsArticle[] {
  return [
    {
      id: "africa-outlook-magazine-issue-119",
      slug: "africa-outlook-magazine-issue-119",
      title: t('outlookTitle'),
      excerpt:
        t('outlookExcerpt'),
      category: t('companyNews'),
      link: "https://www.africaoutlookmag.com/magazine/issues/issue119",
      date: "2026-04-30",
      author: t('communications'),
      image: contentImages.magazine,
      images: [contentImages.magazine, contentImages.juggernautMag],
      href: "/news/africa-outlook-magazine-issue-119",
      content: t.raw('outlookBody'),
      tags: [t('outlook'), t('media'), t('mining'), t('exploration'), t('companyNews')],
      featured: true,
    },
    {
      id: "ksa-mauritania-partnership",
      slug: "ksa-mauritania-exclusive-partnership",
      title:
        t('partnershipTitle'),
      excerpt:
        t('partnershipExcerpt'),
      category: t('miningExploration'),
      date: "2026-02-10",
      author: t('communications'),
      image: contentImages.event3,
      images: [contentImages.event3],
      href: "/news/ksa-mauritania-exclusive-partnership",
      content: t.raw('partnershipBody'),
      tags: [
        t('partnership'),
        t('saudiArabia'),
        t('mauritania'),
        t('futureMineralsForum'),
        t('international'),
      ],
      featured: true,
    },
    {
      id: "md-nseg-honorary-fellow",
      slug: "md-bello-mohammed-nseg-honorary-fellow",
      title: t('fellowTitle'),
      excerpt:
        t('fellowExcerpt'),
      category: t('companyNews'),
      date: "2025-10-29",
      author: t('communications'),
      image: contentImages.event7,
      images: [contentImages.event7, contentImages.event8, contentImages.event5, contentImages.event6],
      href: "/news/md-bello-mohammed-nseg-honorary-fellow",
      content: t.raw('fellowBody'),
      tags: [t('award'), t('nseg'), t('recognition'), t('companyNews')],
      featured: true,
    },
    {
      id: "nigeria-mining-week-2025",
      slug: "nigeria-mining-week-2025",
      title:
        t('miningWeekTitle'),
      excerpt:
        t('miningWeekExcerpt'),
      category: t('miningExploration'),
      date: "2025-10-15",
      author: t('communications'),
      image: contentImages.tenthEditionConference,
      images: [
        contentImages.event15,
        contentImages.event16,
        contentImages.event17,
        contentImages.event8,
        contentImages.event9,
        contentImages.event10,
        contentImages.event11,
        contentImages.event12,
        contentImages.event13,
        contentImages.event14,
      ],
      href: "/news/nigeria-mining-week-2025",
      content: t.raw('miningWeekBody'),
      tags: [
        t('miningWeek'),
        t('industryEvent'),
        t('mining'),
        t('abuja'),
        t('networking'),
      ],
      featured: true,
    },
  ];
}
