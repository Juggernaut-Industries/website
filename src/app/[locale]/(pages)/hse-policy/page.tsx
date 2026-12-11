import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import { PageHeader } from "@/components/ui/page-header";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import {
  ShieldCheck,
  Leaf,
  HeartPulse,
  FileText,
  Download,
  ArrowRight,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { listKey } from "@/lib/list-key";
import { contentImages, hsePolicyPdf } from "@/assets";

export const generateMetadata = localizedMetadata('hse', '/hse-policy');

export default function HSEPolicyPage({ params }: PageProps<'/[locale]/hse-policy'>) {
  setRequestLocale(requireLocale(use(params).locale));
  const t = useTranslations('Hse');
  const hseHighlights = [
    {
      title: t('zeroHarm'),
      description:
        t('zeroHarmDescription'),
      icon: ShieldCheck,
    },
    {
      title: t('environment'),
      description:
        t('environmentDescription'),
      icon: Leaf,
    },
    {
      title: t('leadership'),
      description:
        t('leadershipDescription'),
      icon: HeartPulse,
    },
    {
      title: t('compliance'),
      description:
        t('complianceDescription'),
      icon: FileText,
    },
  ];

  return (
    <>
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[
          { label: t('home'), href: "/" },
          { label: t('breadcrumb'), href: "/hse-policy" },
        ]}
        backgroundImage={contentImages.teamGroup}
      />

      {/* Overview Section */}
      <section className="relative py-20 bg-white overflow-hidden">
        <div className="container-jil relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <ScrollReveal animation="fadeUp">
              <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                <span className="w-8 h-px bg-industrial-gold" />
                {t('overview')}
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-light text-deep-navy mb-6">
                {t('safetyTitle')} <span className="text-steel-blue">{t('safetyAccent')}</span>
              </h2>
              <p className="text-steel-blue text-lg leading-relaxed">
                {t('safetyCulture')}
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hseHighlights.map((item, index) => (
              <ScrollReveal
                key={listKey(["hse-highlight", item.title])}
                animation="fadeUp"
                delay={0.1 * index}
              >
                <div className="h-full p-8 rounded-2xl bg-off-white border border-steel-blue/5 hover:border-industrial-gold/20 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-steel-blue/5 flex items-center justify-center mb-6 group-hover:bg-industrial-gold/10 transition-colors">
                    <item.icon className="w-6 h-6 text-industrial-gold" />
                  </div>
                  <h3 className="font-heading text-base font-semibold text-deep-navy uppercase tracking-wider mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-steel-blue leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PDF View Section */}
      <section className="relative py-20 bg-deep-navy text-off-white overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-industrial-gold/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Policy Description */}
            <div className="lg:col-span-5 space-y-5">
              <ScrollReveal animation="fadeUp">
                <h2 className="font-display text-3xl md:text-4xl font-light leading-tight">
                  {t('official')} <br />
                  <span className="text-industrial-gold font-semibold uppercase">
                    {t('statement')}
                  </span>
                </h2>
                <div className="w-20 h-1 bg-industrial-gold rounded-full mt-6" />
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.1}>
                <div className="space-y-6 text-light-gray italic font-serif text-lg">
                  <p>
                    {t('pledge')}
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.2}>
                <div className="p-6 rounded-xl bg-steel-blue/10 border border-white/10 backdrop-blur-sm">
                  <p className="text-sm text-light-gray leading-relaxed mb-6">
                    {t('downloadDescription')}
                  </p>
                  <a
                    href={hsePolicyPdf}
                    download
                    className="inline-flex items-center gap-3 px-6 py-4 bg-industrial-gold text-near-black font-heading text-sm tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors w-full justify-center"
                  >
                    <Download className="w-5 h-5" />
                    {t('download')}
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* PDF Preview / Viewer */}
            <div className="lg:col-span-7 h-full">
              <ScrollReveal animation="fadeLeft" delay={0.3}>
                <div className="relative aspect-[3/4] md:aspect-[4/5] lg:aspect-auto lg:h-[800px] w-full bg-white/5 rounded-2xl border border-white/10 overflow-hidden shadow-2xl group">
                  {/* Overlay for small screens or fallback */}
                  <div className="absolute inset-0 z-0 flex flex-col items-center justify-center p-8 text-center bg-deep-navy/40 lg:hidden">
                    <FileText className="w-16 h-16 text-industrial-gold/40 mb-6" />
                    <p className="text-off-white font-heading text-sm uppercase tracking-widest mb-4">
                      {t('preview')}
                    </p>
                    <a
                      href={hsePolicyPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-industrial-gold border-b border-industrial-gold/30 hover:border-industrial-gold flex items-center gap-2 transition-all mt-2"
                    >
                      {t('openTab')} <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                    </a>
                  </div>

                  {/* PDF Object (Hidden on mobile if not supported, but CSS will handle display) */}
                  <object
                    data={hsePolicyPdf}
                    type="application/pdf"
                    className="relative z-10 w-full h-full rounded-2xl hidden lg:block"
                  >
                    <div className="flex flex-col items-center justify-center h-full p-12 text-center">
                      <p className="mb-4">
                        {t('viewerUnavailable')}
                      </p>
                      <a
                        href={hsePolicyPdf}
                        className="text-industrial-gold underline"
                      >
                        {t('downloadFallback')}
                      </a>
                    </div>
                  </object>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="py-20 bg-off-white overflow-hidden">
        <div className="container-jil">
          <ScrollReveal animation="fadeUp">
            <div className="bg-deep-navy rounded-[2rem] p-8 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/5 shadow-2xl">
              {/* Pattern Overlay */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                    backgroundSize: "32px 32px",
                  }}
                />
              </div>

              <div className="relative z-10 text-center lg:text-start max-w-xl">
                <h3 className="font-display text-2xl md:text-3xl text-off-white mb-4">
                  {t('excellenceTitle')}
                </h3>
                <p className="text-light-gray">
                  {t('excellenceDescription')}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap justify-center gap-4">
                <Link
                  href="/about"
                  className="px-8 py-4 bg-industrial-gold text-near-black font-heading text-xs tracking-widest uppercase rounded-xl hover:bg-steel-blue hover:text-white transition-all transform hover:-translate-y-1"
                >
                  {t('company')}
                </Link>
                <Link
                  href="/careers"
                  className="px-8 py-4 border border-white/20 text-white font-heading text-xs tracking-widest uppercase rounded-xl hover:bg-white/10 transition-all transform hover:-translate-y-1"
                >
                  {t('joinTeam')}
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
