import { requireLocale } from '@/i18n/route-locale';
import { localizedMetadata } from '@/i18n/metadata';
import { use } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { useTranslations } from 'next-intl';
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { GoldDot } from "@/components/ui/gold-dot";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { getProjects, getSuccessFactors } from "@/config/projects";
import { listKey } from "@/lib/list-key";
import { ArrowRight } from "lucide-react";
import { contentImages } from "@/assets";

export const generateMetadata = localizedMetadata('projects', '/projects');

export default function ProjectsPage({ params }: PageProps<'/[locale]/projects'>) {
  setRequestLocale(requireLocale(use(params).locale));
  const t = useTranslations('Projects');
  const data = useTranslations('ProjectData');
  const projects = getProjects(data);
  const successFactors = getSuccessFactors(data);
  return (
    <>
      {/* Page Header */}
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[
          { label: t('home'), href: "/" },
          { label: t('projects'), href: "/projects" },
        ]}
        backgroundImage={contentImages.construction}
      />

      {/* Intro Section - Content Left, Image Right */}
      <section className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Left - Content */}
            <div className="flex flex-col gap-4 order-1">
              {/* Title stack — tighter kicker → headline */}
              <div>
                <ScrollReveal animation="fadeUp">
                  <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                    <span className="w-8 h-px bg-industrial-gold" />
                    {t('selected')}
                  </span>
                </ScrollReveal>

                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy leading-[2.5rem] mb-0">
                    {t('excellenceTitle')}
                  </h2>
                </ScrollReveal>
              </div>

              {/* Body copy — tighter between paragraphs */}
              <div className="space-y-3">
                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <p className="text-steel-blue leading-relaxed text-lg">
                    {t('portfolioIntro')}{" "}
                    <strong className="text-deep-navy">
                      {t('portfolioAccent')}
                    </strong>{" "}
                    {t('portfolioDescription')}
                  </p>
                </ScrollReveal>

                <ScrollReveal animation="fadeUp" delay={0.15}>
                  <p className="text-steel-blue leading-relaxed">
                    {t('portfolioRange')}
                  </p>
                </ScrollReveal>
              </div>
            </div>

            {/* Right - Stats */}
            <ScrollReveal animation="fadeUp" delay={0.2} className="order-2">
              <div className="grid grid-cols-1 gap-4">
                {[
                  { value: "5+", label: t('majorProjects') },
                  { value: "100%", label: t('onTime') },
                  { value: "20+", label: t('experience') },
                ].map((stat) => (
                  <div
                    key={listKey(["projects-intro-stat", stat.label, stat.value])}
                    className="text-center p-4 rounded-xl bg-off-white/50 border border-steel-blue/5"
                  >
                    <p className="font-display text-2xl md:text-3xl font-semibold text-industrial-gold mb-1">
                      {stat.value}
                    </p>
                    <p className="font-heading text-[10px] tracking-[0.1em] uppercase text-steel-blue">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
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

        {/* <div className="container-jil mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-3">
            <span className="w-8 h-px bg-industrial-gold" />
            Project Portfolio
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-light text-deep-navy">OUR PROJECTS</h2>
        </div> */}

        <div className="container-jil relative z-10">
          {/* Projects Grid */}
          <div className="space-y-6">
            {projects.map((project, index) => (
              <ScrollReveal
                key={project.id}
                animation="fadeUp"
                delay={0.1 * index}
              >
                <div className="group bg-white rounded-xl overflow-hidden border border-steel-blue/10 hover:shadow-xl transition-all duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Image */}
                    <div
                      className={`relative aspect-[4/3] lg:aspect-auto overflow-hidden ${index % 2 === 1 ? "lg:order-2" : ""}`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-transparent" />
                    </div>

                    {/* Content */}
                    <div
                      className={`p-6 lg:p-8 flex flex-col justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}
                    >
                      {/* Top Bar: Client Logo & Status Badge */}
                      <div className="flex items-center justify-between gap-4 mb-4">
                        {/* Client Logo */}
                        <div className="relative w-20 h-20 rounded-lg p-2 border border-steel-blue/10 bg-off-white/50 shrink-0">
                          <Image
                            src={project.clientLogo}
                            alt={project.client}
                            fill
                            className="object-contain p-1"
                          />
                        </div>

                        {/* Status Badge */}
                        <span
                          className={`px-3 py-1 text-[10px] font-heading tracking-[0.15em] uppercase rounded-full border ${
                            project.completed
                              ? "bg-steel-blue/5 border-steel-blue/20 text-steel-blue"
                              : "bg-industrial-gold/10 border-industrial-gold/20 text-industrial-gold"
                          }`}
                        >
                          {project.completed ? t('completed') : t('ongoing')}
                        </span>
                      </div>

                      {/* Meta Information — key / value */}
                      <dl className="grid gap-3 mb-6 text-sm border border-steel-blue/10 rounded-lg p-4 bg-off-white/40">
                        {(
                          [
                            ["Client", project.client],
                            ["Project", project.title],
                            ["Year", project.year],
                            ["Location", project.location],
                          ] as const
                        ).map(([label, value]) => (
                          <div
                            key={label}
                            className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                          >
                            <dt className="font-heading text-[10px] tracking-[0.15em] uppercase text-deep-navy font-semibold shrink-0 sm:min-w-[5.5rem]">
                              {label} 
                            </dt>
                            <dd className="text-steel-blue font-medium leading-snug sm:flex-1 m-0">
                              {value} { label === "Project" &&  `— ${project.sector}`}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {/* Description */}
                      <p className="text-steel-blue text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Services */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.services.map((service) => (
                          <span
                            key={listKey(["portfolio-service-tag", project.id, service])}
                            className="px-3 py-1 rounded-full text-xs font-heading tracking-wider uppercase bg-off-white text-steel-blue border border-steel-blue/10"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Success Factors Section */}
      <section className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          <div className="w-full flex flex-col gap-4">
            {/* Title stack */}
            <div>
              <ScrollReveal animation="fadeUp">
                <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                  <span className="w-8 h-px bg-industrial-gold" />
                  {t('whyWeSucceed')}
                </span>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.1}>
                <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy leading-[2.5rem] mb-0">
                  {t('successFactors')}
                </h2>
              </ScrollReveal>
            </div>

            <ScrollReveal animation="fadeUp" delay={0.1}>
              <p className="text-steel-blue leading-relaxed max-w-3xl">
                {t('successDescription')}
              </p>
            </ScrollReveal>

            {/* Divider */}
            <div className="h-px bg-steel-blue/20" />

            {/* Success Factors List */}
            <ScrollReveal animation="fadeUp" delay={0.2}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {successFactors.map((factor) => (
                  <div key={listKey(["success-factor", factor])} className="flex items-start gap-4">
                    <GoldDot size="sm" className="mt-2 flex-shrink-0" />
                    <p className="text-steel-blue leading-relaxed">{factor}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal animation="fadeUp" delay={0.3}>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
                >
                  {t('start')}
                  <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-industrial-gold/50 text-industrial-gold font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-industrial-gold hover:text-near-black transition-colors"
                >
                  {t('services')}
                  <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
