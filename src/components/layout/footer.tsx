import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { siteConfig, getNavigation } from '@/config/site';
import { GoldDot } from '@/components/ui/gold-dot';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import { CTASection } from '../sections/cta-section';
import { LanguageSwitcher } from './language-switcher';

export function Footer() {
  const t = useTranslations('Footer');
  const site = useTranslations('SiteData');
  const navigation = getNavigation(site);
  const currentYear = new Date().getFullYear();

  return (
    <>
    <CTASection />

    <footer className="bg-near-black relative overflow-hidden">
      {/* Large Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span aria-hidden="true" className="font-display text-[20vw] font-bold text-white/[0.02] uppercase whitespace-nowrap select-none">
          JUGGERNAUT
        </span>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container-jil py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Column */}
            <ScrollReveal animation="fadeUp" className="lg:col-span-1">
            {/* Logo */}

              <div className='flex flex-row items-start justify-start'>
                <Link href="/" className="flex flex-col items-center group">
                <div className="relative w-10 h-10 md:w-12 md:h-12">
                  <Image
                    src="/logo.png"
                    alt={t('logo')}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
                <div className="flex flex-col items-center">
                  <span className="font-display text-base md:text-2xl font-semibold text-off-white tracking-wide group-hover:text-industrial-gold transition-colors leading-[0.8em]">
                    JUGGERNAUT
                  </span>
                  <span className="text-[7px] md:text-[10px] font-heading tracking-[0.2em] text-mid-gray uppercase">
                    Industries Ltd
                  </span>
                </div>
              </Link>
              </div>


              <p className="text-body-sm text-mid-gray mb-6 mt-6 max-w-xs">
                {site('description')}
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                {siteConfig.social.linkedin && (
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-body-sm text-mid-gray hover:text-industrial-gold transition-colors"
                  >
                    LinkedIn <ExternalLink aria-hidden="true" className="size-3.5" />
                  </a>
                )}
                {/* <a
                  href="#"
                  className="p-2 text-mid-gray hover:text-industrial-gold transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="p-2 text-mid-gray hover:text-industrial-gold transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="p-2 text-mid-gray hover:text-industrial-gold transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a> */}
              </div>
            </ScrollReveal>

            {/* Quick Links */}
            <ScrollReveal animation="fadeUp" delay={0.1}>
              <h4 className="text-heading-sm text-off-white mb-6">{t('quickLinks')}</h4>
              <ul className="space-y-3">
                {navigation.footer.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-mid-gray hover:text-industrial-gold transition-colors inline-flex items-center gap-2"
                    >
                      <GoldDot size="sm" animate={false} />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Services */}
            <ScrollReveal animation="fadeUp" delay={0.2}>
              <h4 className="text-heading-sm text-off-white mb-6">{t('services')}</h4>
              <ul className="space-y-3">
                {navigation.footer.services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-mid-gray hover:text-industrial-gold transition-colors inline-flex items-center gap-2"
                    >
                      <GoldDot size="sm" animate={false} />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Contact Info */}
            <ScrollReveal animation="fadeUp" delay={0.3}>
              <h4 className="text-heading-sm text-off-white mb-6">{t('contact')}</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-start gap-3 text-body-sm text-mid-gray hover:text-industrial-gold transition-colors"
                  >
                    <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                    <bdi>{siteConfig.contact.email}</bdi>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-start gap-3 text-body-sm text-mid-gray hover:text-industrial-gold transition-colors"
                  >
                    <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                    <bdi dir="ltr">{siteConfig.contact.phone}</bdi>
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-body-sm text-mid-gray">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>{site('fullAddress')}</span>
                  </div>
                </li>
              </ul>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container-jil py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-body-sm text-mid-gray">
                {t('copyright', { year: String(currentYear), company: siteConfig.name })}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                {navigation.footer.legal.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-body-sm text-mid-gray hover:text-industrial-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
}
