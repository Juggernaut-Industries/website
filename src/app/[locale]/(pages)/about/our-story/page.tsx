import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { PageHeader } from '@/components/ui/page-header';
import { GoldDot } from '@/components/ui/gold-dot';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { ArrowRight } from 'lucide-react';
import { listKey } from '@/lib/list-key';
import { contentImages } from '@/assets';

// Timeline milestones
export const generateMetadata = localizedMetadata('story', '/about/our-story');

export default function OurStoryPage({ params }: PageProps<'/[locale]/about/our-story'>) {
  setRequestLocale(requireLocale(use(params).locale));
  const t = useTranslations('Story');
  const milestones = [
    {
      year: '2006',
      title: t('foundingTitle'),
      description:
        t('foundingDescription'),
    },
    {
      year: '2010',
      title: t('contractTitle'),
      description:
        t('contractDescription'),
    },
    {
      year: '2014',
      title: t('farmingTitle'),
      description:
        t('farmingDescription'),
    },
    {
      year: '2018',
      title: t('solarTitle'),
      description:
        t('solarDescription'),
    },
    {
      year: '2020',
      title: t('segilolaTitle'),
      description:
        t('segilolaDescription'),
    },
    {
      year: '2024',
      title: t('lithiumTitle'),
      description:
        t('lithiumDescription'),
    },
  ];

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[
          { label: t('home'), href: '/' },
          { label: t('about'), href: '/about' },
          { label: t('breadcrumb'), href: '/about/our-story' },
        ]}
        backgroundImage={contentImages.solarfarm}
      />

      {/* Story Intro Section - Content Left, Image Right */}
      <section className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Left - Content */}
            <div className="space-y-5 order-2 lg:order-1">
              {/* Header */}
              <div>
                <ScrollReveal animation="fadeUp">
                  <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                    <span className="w-8 h-px bg-industrial-gold" />
                    {t('beginning')}
                  </span>
                </ScrollReveal>
                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy leading-[2.5rem] mb-3">
                    {t('journeyTitle')}
                  </h2>
                </ScrollReveal>
              </div>

              {/* Story Content */}
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <p className="text-steel-blue leading-relaxed text-lg">
                  <strong className="text-deep-navy">{t('founded')}</strong> {t('foundingVision')}
                </p>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.15}>
                <p className="text-steel-blue leading-relaxed">
                  {t('firstTender')}
                </p>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.2}>
                <p className="text-steel-blue leading-relaxed">
                  {t('expansion')}
                </p>
              </ScrollReveal>

              {/* Divider */}
              <div className="h-px bg-steel-blue/20" />

              {/* Key Facts */}
              <ScrollReveal animation="fadeUp" delay={0.25}>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    t('ownEquipment'),
                    'In-house laboratory',
                    t('internationalTeam'),
                    'COREN-registered engineers',
                    t('governmentContracts'),
                    t('privateClients'),
                  ].map((fact) => (
                    <div key={listKey(['our-story-fact', fact])} className="flex items-center gap-2 text-sm text-steel-blue">
                      <GoldDot size="sm" />
                      <span>{fact}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right - Sticky Image */}
            <ScrollReveal animation="fadeUp" className="order-1 lg:order-2">
              <div className="sticky top-24">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={contentImages.mining1}
                    alt={t('miningImage')}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 via-transparent to-transparent" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-14 overflow-hidden bg-off-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #0D1B2A 1px, transparent 0)`,
              backgroundSize: '48px 48px',
            }}
          />
        </div>

        <div className="container-jil mb-8 md:mb-10">
          <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
            <span className="w-8 h-px bg-industrial-gold" />
            {t('journey')}
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-light text-deep-navy mb-3">{t('milestones')}</h2>
        </div>

        <div className="container-jil relative z-10">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute start-4 md:start-1/2 top-0 bottom-0 w-px bg-steel-blue/20 md:-translate-x-1/2 rtl:md:translate-x-1/2" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <ScrollReveal key={listKey(['our-story-milestone', milestone.year, milestone.title])} animation="fadeUp" delay={0.1 * index}>
                  <div
                    className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Year Dot */}
                    <div className="absolute start-4 md:start-1/2 w-3 h-3 bg-industrial-gold rounded-full -translate-x-1/2 rtl:translate-x-1/2 mt-2 z-10" />

                    {/* Content */}
                    <div
                      className={`flex-1 ps-10 md:ps-0 ${
                        index % 2 === 0 ? 'md:text-end md:pe-12' : 'md:text-start md:ps-12'
                      }`}
                    >
                      <span className="font-display text-3xl md:text-4xl font-semibold text-industrial-gold">
                        {milestone.year}
                      </span>
                      <h3 className="font-heading text-sm tracking-[0.1em] uppercase text-deep-navy mt-2 mb-3">
                        {milestone.title}
                      </h3>
                      <p className="text-steel-blue text-sm leading-relaxed max-w-md inline-block">
                        {milestone.description}
                      </p>
                    </div>

                    {/* Spacer for opposite side */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Looking Ahead Section - Content Left, Image Right */}
      <section className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Left - Content */}
            <div className="space-y-5 order-2 lg:order-1">
              {/* Header */}
              <div>
                <ScrollReveal animation="fadeUp">
                  <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                    <span className="w-8 h-px bg-industrial-gold" />
                    {t('future')}
                  </span>
                </ScrollReveal>
                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy leading-[2.5rem] mb-3">
                    {t('futureTitle')}
                  </h2>
                </ScrollReveal>
              </div>

              {/* Content */}
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <p className="text-steel-blue leading-relaxed">
                  {t('futurePriorities')}
                </p>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.15}>
                <p className="text-steel-blue leading-relaxed">
                  {t('futureCommitment')}
                </p>
              </ScrollReveal>

              {/* Divider */}
              <div className="h-px bg-steel-blue/20" />

              {/* Future Focus */}
              <ScrollReveal animation="fadeUp" delay={0.2}>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    t('renewables'),
                    'Agri-Technology',
                    t('criticalMinerals'),
                    t('sustainableMining'),
                  ].map((focus) => (
                    <div key={listKey(['our-story-focus', focus])} className="flex items-center gap-2 text-sm text-steel-blue">
                      <GoldDot size="sm" />
                      <span>{focus}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal animation="fadeUp" delay={0.25}>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/about/team"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
                  >
                    {t('meetTeam')}
                    <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-industrial-gold/50 text-industrial-gold font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-industrial-gold hover:text-near-black transition-colors"
                  >
                    {t('contact')}
                    <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right - Sticky Image */}
            <ScrollReveal animation="fadeUp" className="order-1 lg:order-2">
              <div className="sticky top-24">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2070&auto=format&fit=crop"
                    alt={t('solarImage')}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 via-transparent to-transparent" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
