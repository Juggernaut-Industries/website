'use client';

import { useLocale, useTranslations } from 'next-intl';
import { localeHeader } from '@/i18n/routing';
import React, { useState } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import { contentImages } from '@/assets';

interface CTASectionProps {
  className?: string;
}

export function CTASection({ className }: CTASectionProps) {
  const t = useTranslations('Cta');
  const form = useTranslations('Forms');
  const locale = useLocale();
  const pathname = usePathname();
  const isNewsRoute = pathname === '/news';
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [localeHeader]: locale },
        body: JSON.stringify({ 
          email, 
          formType: 'newsletter' 
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.error || form('newsletterError'));
        return;
      }

      setIsSuccess(true);
      setEmail('');
    } catch {
      setError(form('newsletterError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className={cn(
        'relative py-14 overflow-hidden',
        className
      )}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={contentImages.conference}
          alt={t('conferenceImage')}
          fill
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/95 via-deep-navy/90 to-near-black" />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-jil relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <ScrollReveal animation="fadeUp">
            <div className="mb-8">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-off-white leading-tight mb-4">
                {t('title')}
              </h2>
              <p className="text-light-gray text-lg md:text-xl max-w-2xl mx-auto">
                {t('subtitle')}
              </p>
            </div>
          </ScrollReveal>

          {/* CTA Cards Grid */}
          <div className={cn(
            "grid gap-6 mb-12 items-stretch h-full w-full",
            isNewsRoute ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 max-w-xl mx-auto"
          )}>
            {/* Contact Button Card */}
            <ScrollReveal animation="fadeUp" delay={0.1} className="h-full">
              <div className="bg-steel-blue/10 backdrop-blur-xl border border-white/10 rounded-xl p-8 text-center hover:bg-steel-blue/20 transition-all duration-300 h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-off-white mb-3">
                    {t('startProject')}
                  </h3>
                  <p className="text-light-gray text-sm mb-6">
                    {t('projectDescription')}
                  </p>
                </div>
              <div
                className="flex flex-wrap justify-center items-center gap-4 pt-2"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
                >
                  {t('contact')}
                  <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                </Link>
              </div>
              </div>
            </ScrollReveal>

            {/* Newsletter Card */}
            {isNewsRoute && (
            <ScrollReveal animation="fadeUp" delay={0.2} className="h-full">
              <div className="bg-steel-blue/10 backdrop-blur-xl border border-white/10 rounded-xl p-8 text-center h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-off-white mb-3">
                    {t('newsletter')}
                  </h3>
                  <p className="text-light-gray text-sm mb-6">
                    {t('newsletterDescription')}
                  </p>
                </div>
                
                {isSuccess ? (
                  <div className="bg-industrial-gold/10 border border-industrial-gold/20 rounded-xl p-6 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-300">
                    <CheckCircle2 className="w-12 h-12 text-industrial-gold mb-3" />
                    <p className="text-off-white font-medium">{t('subscribed')}</p>
                    <p className="text-light-gray text-xs mt-1">{t('checkInbox')}</p>
                    <button 
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
                    >
                      {t('subscribeAnother')}
                      <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <input
                      type="email" dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('emailPlaceholder')}
                      aria-label={t('emailPlaceholder')}
                      className="input-field w-full"
                      required
                    />
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <>
                          {t('subscribing')}
                          <Loader2 className="w-5 h-5 animate-spin" />
                        </>
                      ) : (
                        <>
                          {t('subscribe')}
                          <ArrowRight className="rtl:-scale-x-100 w-5 h-5" />
                        </>
                      )}
                    </button>
                    {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
                  </form>
                )}
              </div>
            </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
