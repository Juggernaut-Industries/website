import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { PageHeader } from '@/components/ui/page-header';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { listKey } from '@/lib/list-key';
import { contentImages } from '@/assets';

// Team members data from the website
export const generateMetadata = localizedMetadata('team', '/about/team');

export default function TeamPage({ params }: PageProps<'/[locale]/about/team'>) {
  setRequestLocale(requireLocale(use(params).locale));
  const t = useTranslations('Team');
  const leadership = [
    {
      name: t('bello'),
      role: t('managingDirector'),
      image: contentImages.team1,
      bio: 'Leading Juggernaut Industries with over two decades of experience in mining, construction, and industrial services across Nigeria.',
    },
    {
      name: t('usman'),
      role: t('executiveDirector'),
      image: contentImages.team2,
      bio: 'Overseeing strategic operations and business development, driving growth across all company divisions.',
    },
    {
      name: t('thompson'),
      role: t('generalManager'),
      image: contentImages.team3,
      bio: 'Managing day-to-day operations with expertise in project management and client relations.',
    },
  ];

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[
          { label: t('home'), href: "/" },
          { label: t('about'), href: "/about" },
          { label: t('breadcrumb'), href: "/about/team" },
        ]}
        backgroundImage={contentImages.teamGroup}
      />

      {/* Team Intro Section - Content Left, Image Right */}
      <section className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Left - Content */}
            <div className="space-y-5 order-2 lg:order-1">
              {/* Header */}
              <div>
                {/* <ScrollReveal animation="fadeUp">
                  <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                    <span className="w-8 h-px bg-industrial-gold" />
                    Our People
                  </span>
                </ScrollReveal> */}
                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <h2 className="font-display text-2xl md:text-3xl font-light text-deep-navy leading-[2.5rem] mb-3">
                     {t('peopleTitle')}
                  </h2>
                </ScrollReveal>
              </div>

              {/* Description */}
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <p className="text-steel-blue leading-relaxed text-lg">
                  {t('experience')}
                </p>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.15}>
                <p className="text-steel-blue leading-relaxed text-lg">
                  {t('talent')}
                </p>
              </ScrollReveal>

              {/* Divider */}
              <div className="h-px bg-steel-blue/20" />
            </div>

            {/* Right - Sticky Image */}
            <ScrollReveal animation="fadeUp" className="order-1 lg:order-2">
              <div className="sticky top-24">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={contentImages.teamGroup}
                    alt={t('collaborationImage')}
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

      {/* Leadership Section */}
      <section className="relative py-14 overflow-hidden bg-off-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #0D1B2A 1px, transparent 0)`,
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="container-jil mb-12 md:mb-16">
          <div>
            <ScrollReveal animation="fadeUp">
              <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                <span className="w-8 h-px bg-industrial-gold" />
                {t('people')}
              </span>
            </ScrollReveal>
            <ScrollReveal animation="fadeUp" delay={0.1}>
              <h2 className="font-display text-2xl md:text-3xl font-light text-deep-navy leading-[2.5rem] mb-3">
                {t('leadership')}
              </h2>
            </ScrollReveal>
          </div>
        </div>

        <div className="container-jil relative z-10">
          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {leadership.map((member, index) => (
              <ScrollReveal key={listKey(['team-executive', member.name])} animation="fadeUp" delay={0.1 * index}>
                <div className="group h-full bg-white rounded-xl overflow-hidden border border-steel-blue/10 hover:shadow-xl transition-all duration-300">
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 via-deep-navy/20 to-transparent" />

                    {/* Overlay Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-display text-xl font-semibold text-off-white mb-1">
                        {member.name}
                      </h3>
                      <p className="font-heading text-xs tracking-[0.15em] uppercase text-industrial-gold">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="p-6">
                    <p className="text-steel-blue text-sm leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team Section - Content Left, Image Right */}
      {/* <section className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            <div className="space-y-5 order-2 lg:order-1">
              <ScrollReveal animation="fadeUp">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold">
                    <span className="w-8 h-px bg-industrial-gold" />
                    Careers
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy leading-[2.5rem]">
                    JOIN OUR
                    <span className="block text-xl md:text-2xl lg:text-3xl text-steel-blue tracking-[0.15em]">
                      TEAM
                    </span>
                  </h2>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.1}>
                <p className="text-steel-blue leading-relaxed">
                  We&apos;re always looking for talented individuals who share our passion for
                  excellence and commitment to building Africa&apos;s industrial future. Join a team
                  that values innovation, integrity, and growth.
                </p>
              </ScrollReveal>

              <div className="h-px bg-steel-blue/20" />

              <ScrollReveal animation="fadeUp" delay={0.15}>
                <div className="space-y-6">
                  {[
                    {
                      title: 'Competitive Compensation',
                      description: 'Industry-leading packages with performance bonuses and benefits.',
                    },
                    {
                      title: 'Career Development',
                      description: 'Structured training programs and mentorship opportunities.',
                    },
                    {
                      title: 'Dynamic Environment',
                      description: 'Work on diverse projects across multiple industry sectors.',
                    },
                    {
                      title: 'Growth Opportunities',
                      description: 'Clear career paths with opportunities for advancement.',
                    },
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <GoldDot size="lg" className="mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-heading text-sm tracking-[0.1em] uppercase text-deep-navy mb-1">
                          {benefit.title}
                        </h4>
                        <p className="text-sm text-steel-blue leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.2}>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/careers"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
                  >
                    View Open Positions
                    <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-industrial-gold/50 text-industrial-gold font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-industrial-gold hover:text-near-black transition-colors"
                  >
                    Get In Touch
                    <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal animation="fadeUp" className="order-1 lg:order-2">
              <div className="sticky top-24">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={contentImages.story}
                    alt="Team meeting at Juggernaut Industries"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 via-transparent to-transparent" />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section> */}
    </>
  );
}
