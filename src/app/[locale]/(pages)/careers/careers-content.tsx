'use client';

import { useLocale, useTranslations } from 'next-intl';
import { localeHeader } from '@/i18n/routing';
import Image from 'next/image';
import { PageHeader } from '@/components/ui/page-header';
import { GoldDot } from '@/components/ui/gold-dot';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { Briefcase, Upload, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import { toast } from 'sonner';
import { listKey } from '@/lib/list-key';
import { contentImages } from '@/assets';

export default function CareersPage() {
  const t = useTranslations('Careers');
  const form = useTranslations('Forms');
  const locale = useLocale();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    gender: '',
    education: '',
    position: '',
    recentRole: '',
    message: '',
    cv: null as File | null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) {
          data.append(key, value);
        }
      });

      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { [localeHeader]: locale },
        body: data, // Using FormData for file upload
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error || form('careerError'));
        return;
      }

      toast.success(result.message || form('careerSuccess'));
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        gender: '',
        education: '',
        position: '',
        recentRole: '',
        message: '',
        cv: null,
      });

    // Need to reset the file input manually
      const fileInput = document.getElementById('cv') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

    } catch (error) {
      toast.error(form('careerError'));
      console.error('Careers form error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        cv: e.target.files[0],
      });
    }
  };


  return (
    <>
      {/* Page Header */}
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumbs={[
          { label: t('home'), href: '/' },
          { label: t('careers'), href: '/careers' },
        ]}
        backgroundImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2074&auto=format&fit=crop"
      />

      {/* Careers Mission Section - Content Left, Image Right */}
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
                    {t('careers')}
                  </span>
                </ScrollReveal>
  
                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-deep-navy leading-[2.5rem] mb-3">
                    {t('mission')}
                  </h2>
                </ScrollReveal>
              </div>

              {/* Description */}
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <p className="text-steel-blue leading-relaxed">
                  {t('missionDescription')}
                </p>
              </ScrollReveal>

              {/* Divider */}
              <div className="h-px bg-steel-blue/20" />

              {/* Key Points */}
              <ScrollReveal animation="fadeUp" delay={0.3}>
                <div className="space-y-3">
                  {[
                    t('competitivePay'),
                    t('developmentOpportunities'),
                    t('collaborativeTeam'),
                    'Industry-leading projects',
                  ].map((point) => (
                    <div key={listKey(['careers-bullet', point])} className="flex items-center gap-3 text-sm text-steel-blue">
                      <GoldDot size="sm" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal animation="fadeUp" delay={0.4}>
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors"
                >
                  {t('apply')}
                  <ArrowRight className="rtl:-scale-x-100 w-4 h-4" />
                </a>
              </ScrollReveal>
            </div>

            {/* Right - Sticky Image */}
            <ScrollReveal animation="fadeUp" className="order-1 lg:order-2">
              <div className="sticky top-24">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={contentImages.teamGroup}
                    alt={t('teamImage')}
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

      {/* Why Join Us Section - Image Left, Content Right */}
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
          {/* Two Column Layout - Image Left, Content Right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Left - Sticky Image */}
            <ScrollReveal animation="fadeUp" className="order-2 lg:order-1">
              <div className="sticky top-24">
                <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={contentImages.story}
                    alt={t('teamworkImage')}
                    fill
                    className="object-cover"
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/40 via-transparent to-transparent" />
                </div>
              </div>
            </ScrollReveal>

            {/* Right - Content */}
            <div className="space-y-5 order-1 lg:order-2">
              {/* Section Header */}
              <div>
  <ScrollReveal animation="fadeUp">
                  <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                    <span className="w-8 h-px bg-industrial-gold" />
                    {t('whyJoin')}
                  </span>
                </ScrollReveal>
  
                <ScrollReveal animation="fadeUp" delay={0.1}>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-deep-navy leading-[2.5rem] mb-3">
                    {t('growTitle')}
                  </h2>
                </ScrollReveal>
              </div>

              {/* Description */}
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <p className="text-steel-blue leading-relaxed">
                  {t('growthDescription')}
                </p>
              </ScrollReveal>

              {/* Benefits List */}
              <ScrollReveal animation="fadeUp" delay={0.2}>
                <div className="space-y-6">
                  {[
                    {
                      title: t('development'),
                      description: t('developmentDescription'),
                    },
                    {
                      title: t('benefits'),
                      description: t('benefitsDescription'),
                    },
                    {
                      title: t('balance'),
                      description: t('balanceDescription'),
                    },
                    {
                      title: t('innovation'),
                      description: t('innovationDescription'),
                    },
                  ].map((benefit) => (
                    <div key={listKey(['careers-benefit', benefit.title])} className="flex items-start gap-4">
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

              {/* Divider */}
              <div className="h-px bg-steel-blue/20" />

              {/* Diversity Statement */}
              <ScrollReveal animation="fadeUp" delay={0.4}>
                <div className="bg-white/40 backdrop-blur-xl border border-white/60 rounded-xl p-6">
                  <h4 className="font-heading text-xs tracking-[0.15em] uppercase text-industrial-gold mb-3">
                    {t('diversity')}
                  </h4>
                  <p className="text-sm text-steel-blue leading-relaxed">
                    {t('diversityDescription')}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Section - Image Left, Form Right */}
      <section id="apply" className="relative py-14 overflow-hidden bg-white">
        <div className="container-jil relative z-10">
          {/* Section Header */}
          <div className="mb-12 md:mb-16">
            <div>
  <ScrollReveal animation="fadeUp">
                <span className="inline-flex items-center gap-2 font-heading text-xs tracking-[0.2em] uppercase text-industrial-gold mb-2">
                  <span className="w-8 h-px bg-industrial-gold" />
                  {t('form')}
                </span>
              </ScrollReveal>
  
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-light text-deep-navy leading-[2.5rem] mb-3">
                  {t('formTitle')}
                </h2>
              </ScrollReveal>
            </div>
          </div>

          {/* Two Column Layout - Image Left, Form Right */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
            {/* Left - Image (2 columns) */}
            <ScrollReveal animation="fadeUp" className="lg:col-span-2">
              <div className="sticky top-24">
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=2069&auto=format&fit=crop"
                    alt={t('meetingImage')}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-transparent" />

                </div>
              </div>
            </ScrollReveal>

            {/* Right - Form (3 columns) */}
            <ScrollReveal animation="fadeUp" delay={0.1} className="lg:col-span-3">
              <div className="p-8 md:p-10 rounded-xl bg-white/40 backdrop-blur-xl border border-white/60">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="firstName" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('firstName')}
                      </Label>
                      <Input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy placeholder:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder={t('firstNameExample')}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="lastName" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('lastName')}
                      </Label>
                      <Input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy placeholder:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder={t('lastNameExample')}
                        required
                      />
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="email" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('email')}
                      </Label>
                      <Input
                        type="email" dir="ltr"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy placeholder:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder={t('emailExample')}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('phone')}
                      </Label>
                      <Input
                        type="tel" dir="ltr"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy placeholder:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder="+234 XXX XXX XXXX"
                        required
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <Label htmlFor="address" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                      {t('address')}
                    </Label>
                    <Input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy placeholder:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0"
                      placeholder={t('addressPlaceholder')}
                      required
                    />
                  </div>

                  {/* Gender & Education */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="gender" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('gender')}
                      </Label>
                      <Select
                        value={formData.gender}
                        onValueChange={(value) => setFormData({ ...formData, gender: value })}
                        required
                      >
                        <SelectTrigger className="w-full h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy data-[placeholder]:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none">
                          <SelectValue placeholder={t('genderPlaceholder')} />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-steel-blue/20 rounded-xl shadow-lg">
                          <SelectItem value="male" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('male')}</SelectItem>
                          <SelectItem value="female" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('female')}</SelectItem>
                          <SelectItem value="other" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('undisclosed')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="education" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('education')}
                      </Label>
                      <Select
                        value={formData.education}
                        onValueChange={(value) => setFormData({ ...formData, education: value })}
                        required
                      >
                        <SelectTrigger className="w-full h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy data-[placeholder]:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none">
                          <SelectValue placeholder={t('educationPlaceholder')} />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-steel-blue/20 rounded-xl shadow-lg">
                          <SelectItem value="high-school" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('highSchool')}</SelectItem>
                          <SelectItem value="diploma" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('diploma')}</SelectItem>
                          <SelectItem value="bachelors" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('bachelor')}</SelectItem>
                          <SelectItem value="masters" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('master')}</SelectItem>
                          <SelectItem value="phd" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('doctorate')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Position & Recent Role */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="position" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('position')}
                      </Label>
                      <Select
                        value={formData.position}
                        onValueChange={(value) => setFormData({ ...formData, position: value })}
                        required
                      >
                        <SelectTrigger className="w-full h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy data-[placeholder]:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none">
                          <SelectValue placeholder={t('positionPlaceholder')} />
                        </SelectTrigger>
                        <SelectContent className="bg-white border border-steel-blue/20 rounded-xl shadow-lg">
                          <SelectItem value="mining-engineer" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('miningEngineer')}</SelectItem>
                          <SelectItem value="agricultural-specialist" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('agriculturalSpecialist')}</SelectItem>
                          <SelectItem value="project-manager" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('projectManager')}</SelectItem>
                          <SelectItem value="solar-technician" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('renewableTechnician')}</SelectItem>
                          <SelectItem value="other" className="text-deep-navy focus:bg-industrial-gold/10 focus:text-deep-navy cursor-pointer">{t('other')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="recentRole" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                        {t('recentRole')}
                      </Label>
                      <Input
                        type="text"
                        id="recentRole"
                        name="recentRole"
                        value={formData.recentRole}
                        onChange={handleChange}
                        className="h-auto px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy placeholder:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0"
                        placeholder={t('recentRolePlaceholder')}
                        required
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                      {t('coverLetter')}
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="px-5 py-3 bg-white border-steel-blue/20 rounded-xl text-deep-navy placeholder:text-mid-gray focus-visible:border-industrial-gold focus-visible:ring-0 focus-visible:ring-offset-0 resize-none"
                      placeholder={t('coverLetterPlaceholder')}
                      required
                    />
                  </div>

                  {/* CV Upload */}
                  <div>
                    <Label htmlFor="cv" className="block font-heading text-xs tracking-[0.1em] uppercase text-deep-navy mb-2">
                      {t('cv')}
                    </Label>
                    <div className="relative">
                      <input
                        type="file"
                        id="cv"
                        name="cv"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        required
                      />
                      <label
                        htmlFor="cv"
                        className="flex items-center justify-center gap-3 px-5 py-4 bg-white border-2 border-dashed border-steel-blue/20 rounded-xl text-deep-navy hover:border-industrial-gold/50 transition-colors cursor-pointer"
                      >
                        <Upload className="w-5 h-5 text-industrial-gold" />
                        <span className="text-sm">
                          {formData.cv ? formData.cv.name : t('upload')}
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-industrial-gold text-near-black font-heading text-xs tracking-[0.1em] uppercase rounded-xl btn-animated relative z-1 overflow-hidden after:bg-steel-blue hover:text-off-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? t('submitting') : t('submit')}
                    {!isSubmitting && <Briefcase className="w-4 h-4" />}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
