import { useTranslations } from 'next-intl';
import { use } from 'react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { pageMetadata } from '@/i18n/metadata';
import { requireLocale } from '@/i18n/route-locale';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { PageHeader } from '@/components/ui/page-header';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { getProjects } from '@/config/projects';
import { listKey } from '@/lib/list-key';
import { ArrowRight, ArrowLeft } from 'lucide-react';

type ProjectPageProps = PageProps<'/[locale]/projects/[id]'>;

export async function generateStaticParams() {
  const t = await getTranslations({ locale: 'en', namespace: 'ProjectData' });
  return getProjects(t).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { locale: requested, id } = await params;
  const locale = requireLocale(requested);
  const t = await getTranslations({ locale, namespace: 'ProjectData' });
  const project = getProjects(t).find((entry) => entry.id === id);
  if (!project) notFound();

  return pageMetadata({
    locale,
    pathname: project.href,
    title: project.title,
    description: project.description,
  });
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const { locale: requested, id } = use(params);
  setRequestLocale(requireLocale(requested));
  const t = useTranslations('Project');
  const projects = getProjects(useTranslations('ProjectData'));
  const project = projects.find((entry) => entry.id === id);

  if (!project) {
    notFound();
  }

  // Get next and previous projects for navigation
  const currentIndex = projects.findIndex((p) => p.id === id);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  return (
    <>
      {/* Page Header */}
      <PageHeader
        title={project.title}
        subtitle={project.client}
        breadcrumbs={[
          { label: t('home'), href: '/' },
          { label: t('projects'), href: '/projects' },
          { label: project.title, href: project.href },
        ]}
        backgroundImage={project.image}
      />

      {/* Project Overview Section */}
      <section className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Left - Content */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-24 space-y-5">
              {/* Header */}
              <div>
  <ScrollReveal animation="fadeUp">
                  <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                    <span className="w-8 h-px bg-industrial-gold" />
                    {t('overview')}
                  </span>
                </ScrollReveal>
  
                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy leading-[2.5rem] mb-3">
                    {project.title.toUpperCase()}
                  </h2>
                </ScrollReveal>
              </div>

              {/* Description */}
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <p className="text-steel-blue leading-relaxed text-lg">
                  {project.fullDescription}
                </p>
              </ScrollReveal>

              {/* Divider */}
              <div className="h-px bg-steel-blue/20" />

              {/* Project Details */}
              <ScrollReveal animation="fadeUp" delay={0.15}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-off-white/50 border border-steel-blue/5">
                    <p className="font-heading text-xs tracking-[0.1em] uppercase text-industrial-gold mb-1">
                      {t('client')}
                    </p>
                    <p className="text-deep-navy font-medium">{project.client}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-off-white/50 border border-steel-blue/5">
                    <p className="font-heading text-xs tracking-[0.1em] uppercase text-industrial-gold mb-1">
                      {t('category')}
                    </p>
                    <p className="text-deep-navy font-medium">{project.category}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-off-white/50 border border-steel-blue/5">
                    <p className="font-heading text-xs tracking-[0.1em] uppercase text-industrial-gold mb-1">
                      {t('location')}
                    </p>
                    <p className="text-deep-navy font-medium">{project.location}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-off-white/50 border border-steel-blue/5">
                    <p className="font-heading text-xs tracking-[0.1em] uppercase text-industrial-gold mb-1">
                      {t('year')}
                    </p>
                    <p className="text-deep-navy font-medium">{project.year}</p>
                  </div>
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal animation="fadeUp" delay={0.2}>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
                >
                  {t('discuss')}
                  <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                </Link>
              </ScrollReveal>
              </div>
            </div>

            {/* Right - Client Logo & Image */}
            <ScrollReveal animation="fadeUp" className="order-1 lg:order-2">
              <div className="space-y-6">
                {/* Client Logo */}
                <div className="flex items-center gap-4 p-6 rounded-xl bg-off-white border border-steel-blue/10">
                  <div className="relative w-16 h-16 bg-white rounded-lg p-2 border border-steel-blue/10">
                    <Image
                      src={project.clientLogo}
                      alt={project.client}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <p className="font-heading text-xs tracking-[0.1em] uppercase text-industrial-gold mb-1">
                      {t('client')}
                    </p>
                    <p className="font-display text-lg text-deep-navy">{project.client}</p>
                  </div>
                </div>

                {/* Project Image */}
                <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={project.image}
                    alt={project.title}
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

      {/* Services Section */}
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

        <div className="container-jil relative z-10">
          {/* Section Header */}
          <ScrollReveal animation="fadeUp">
            <div className="mb-12 md:mb-16">
              <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                <span className="w-8 h-px bg-industrial-gold" />
                {t('work')}
              </span>
              <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy">
                {t('services')}
              </h2>
            </div>
          </ScrollReveal>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.services.map((service, index) => (
              <ScrollReveal
                key={listKey(['project-detail-service', project.id, service], index)}
                animation="fadeUp"
                delay={0.1 * index}
              >
                <div className="p-6 rounded-xl bg-white border border-steel-blue/10 hover:border-industrial-gold/20 hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-1 h-8 bg-industrial-gold rounded-full" />
                    <h3 className="font-heading text-sm tracking-[0.1em] uppercase text-deep-navy">
                      {service}
                    </h3>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Project Gallery Section */}
      {project.images && project.images.length > 0 && (
        <section className="relative py-14 overflow-hidden bg-white">
          <div className="container-jil relative z-10">
            {/* Section Header */}
            <ScrollReveal animation="fadeUp">
              <div className="mb-12 md:mb-16 text-center">
                <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                  <span className="w-8 h-px bg-industrial-gold" />
                  {t('documentation')}
                </span>
                <h2 className="font-display text-3xl md:text-4xl  font-light text-deep-navy">
                  {t('gallery')}
                </h2>
              </div>
            </ScrollReveal>

            {/* Gallery Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
              {project.images.map((image, index) => (
                <ScrollReveal
                  key={listKey(['project-gallery-img', project.id], index)}
                  animation="fadeUp"
                  delay={0.05 * index}
                >
                  <div className="relative group rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500">
                    <div className="relative aspect-[4/3] md:aspect-auto">
                      <Image
                        src={image}
                        alt={t('image', { title: project.title, number: index + 1 })}
                        width={800}
                        height={600}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Project Navigation */}
      <section className="relative py-14 overflow-hidden bg-deep-navy">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="container-jil relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Previous Project */}
            <ScrollReveal animation="fadeUp">
              <Link
                href={prevProject.href}
                className="group block p-6 rounded-xl bg-steel-blue/10 border border-white/10 hover:bg-steel-blue/20 hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <ArrowLeft className="rtl:-scale-x-100 w-4 h-4 text-industrial-gold group-hover:-translate-x-1 transition-transform" />
                  <span className="font-heading text-xs tracking-[0.1em] uppercase text-light-gray">
                    {t('previous')}
                  </span>
                </div>
                <h3 className="font-display text-xl text-off-white group-hover:text-industrial-gold transition-colors">
                  {prevProject.title}
                </h3>
                <p className="text-sm text-light-gray mt-1">{prevProject.client}</p>
              </Link>
            </ScrollReveal>

            {/* Next Project */}
            <ScrollReveal animation="fadeUp" delay={0.1}>
              <Link
                href={nextProject.href}
                className="group block p-6 rounded-xl bg-steel-blue/10 border border-white/10 hover:bg-steel-blue/20 hover:border-white/20 transition-all text-end"
              >
                <div className="flex items-center justify-end gap-3 mb-3">
                  <span className="font-heading text-xs tracking-[0.1em] uppercase text-light-gray">
                    {t('next')}
                  </span>
                  <ArrowRight className="rtl:-scale-x-100 w-4 h-4 text-industrial-gold group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="font-display text-xl text-off-white group-hover:text-industrial-gold transition-colors">
                  {nextProject.title}
                </h3>
                <p className="text-sm text-light-gray mt-1">{nextProject.client}</p>
              </Link>
            </ScrollReveal>
          </div>

          {/* Back to All Projects */}
          <ScrollReveal animation="fadeUp" delay={0.2}>
            <div className="mt-8 text-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 border border-industrial-gold/50 text-industrial-gold font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-industrial-gold hover:text-near-black transition-colors"
              >
                {t('viewAll')}
                <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
