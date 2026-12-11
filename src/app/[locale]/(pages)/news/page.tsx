import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { PageHeader } from '@/components/ui/page-header';
import { NewsCard } from '@/components/ui/news-card';
import { getNewsArticles } from '@/config/news';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { contentImages } from '@/assets';

export const generateMetadata = localizedMetadata('news', '/news');

export default function NewsPage({ params }: PageProps<'/[locale]/news'>) {
  setRequestLocale(requireLocale(use(params).locale));
  const t = useTranslations('News');
  // Sort news articles by date (newest first)
  const sortedNews = getNewsArticles(useTranslations('NewsData')).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[
          { label: t('home'), href: '/' },
          { label: t('news'), href: '/news' },
        ]}
        backgroundImage={contentImages.conference}
      />

      {/* News Grid */}
      <section className="relative py-20 overflow-hidden bg-off-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #0D1B2A 1px, transparent 0)`,
              backgroundSize: '48px 48px',
            }}
          />
        </div>

        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {sortedNews.map((article, index) => (
              <ScrollReveal
                key={article.id}
                animation="fadeUp"
                delay={0.05 * index}
              >
                <NewsCard
                  id={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  category={article.category}
                  date={article.date}
                  image={article.image}
                  href={article.href}
                  featured={false}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
