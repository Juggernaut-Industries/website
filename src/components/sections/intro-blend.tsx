'use client';

import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';

interface IntroBlendProps {
  className?: string;
}

export function IntroBlend({ className }: IntroBlendProps) {
  const t = useTranslations('Intro');
  const site = useTranslations('SiteData');
  return (
    <section
      id="intro"
      className={cn(
        'relative pt-20 pb-32 md:pb-48 overflow-hidden',
        'bg-gradient-to-b from-deep-navy via-steel-blue/20 to-deep-navy',
        className
      )}
    >

      <div className="container-jil">
        {/* Section Title */}
        {/* <ScrollReveal animation="fadeUp">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-12">
            Vision & Mission Statement
          </h2>
        </ScrollReveal> */}

        {/* Vision & Mission Cards Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Vision */}
          <ScrollReveal animation="fadeUp" delay={0.2}>
            <div className="bg-steel-blue/10 backdrop-blur-xl border border-white/10 rounded-xl p-6 h-full">
              <h3 className="font-heading text-sm tracking-[0.15em] uppercase text-industrial-gold mb-3">
                {t('vision')}
              </h3>
              <p className="text-lg text-light-gray leading-relaxed">
                {site('vision')}
              </p>
            </div>
          </ScrollReveal>

          {/* Mission */}
          <ScrollReveal animation="fadeUp" delay={0.3}>
            <div className="bg-steel-blue/10 backdrop-blur-xl border border-white/10 rounded-xl p-6 h-full">
              <h3 className="font-heading text-sm tracking-[0.15em] uppercase text-industrial-gold mb-3">
                {t('mission')}
              </h3>
              <p className="text-lg text-light-gray leading-relaxed">
                {site('mission')}
              </p>
            </div>
          </ScrollReveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap justify-start items-center gap-4 pt-16"
        >
          <Link
            href={'/about'}
            className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
          >
            {t('about')}
            <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
          </Link>
        </motion.div>   
      </div>
    </section>
  );
}
