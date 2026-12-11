'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { StaticImageData } from 'next/image';
import { PageHeader } from '@/components/ui/page-header';
import { ScrollReveal } from '@/components/animations/scroll-reveal';
import { useState } from 'react';
import { X } from 'lucide-react';
import { contentImages } from '@/assets';

type GalleryImage = {
  id: number;
  src: string | StaticImageData;
  title: string;
};

export default function GalleryPage() {
  const t = useTranslations('Gallery');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const galleryImages: GalleryImage[] = [
    {
      id: 1,
      src: contentImages.mediaGallery22,
      title: t('activeMine'),
    },
    {
      id: 49,
      src: contentImages.mediaGallery1,
      title: t('photo', { number: 1 }),
    },
    {
      id: 11,
      src: contentImages.mediaGallery40,
      title: t('executiveSummit'),
    },
    {
      id: 25,
      src: contentImages.mediaGallery31,
      title: t('mapping'),
    },
    {
      id: 50,
      src: contentImages.mediaGallery2,
      title: t('photo', { number: 2 }),
    },
    {
      id: 2,
      src: contentImages.mediaGallery23,
      title: t('mineralExploration'),
    },
    {
      id: 34,
      src: contentImages.mediaGallery45,
      title: t('excellenceSummit'),
    },
    {
      id: 51,
      src: contentImages.mediaGallery3,
      title: t('photo', { number: 3 }),
    },
    {
      id: 17,
      src: contentImages.mediaGallery26,
      title: t('highGradeSample'),
    },
    {
      id: 69,
      src: contentImages.mediaGallery55,
      title: t('photo', { number: 55 }),
    },
    {
      id: 7,
      src: contentImages.mediaGallery39,
      title: t('infrastructure'),
    },
    {
      id: 52,
      src: contentImages.mediaGallery4,
      title: t('photo', { number: 4 }),
    },
    {
      id: 24,
      src: contentImages.mediaGallery30,
      title: t('resourceProgram'),
    },
    {
      id: 41,
      src: contentImages.mediaGallery49,
      title: t('leadershipForum'),
    },
    {
      id: 16,
      src: contentImages.mediaGallery25,
      title: t('advancedDrilling'),
    },
    {
      id: 70,
      src: contentImages.mediaGallery56,
      title: t('photo', { number: 56 }),
    },
    {
      id: 13,
      src: contentImages.mediaGallery42,
      title: t('community'),
    },
    {
      id: 27,
      src: contentImages.mediaGallery33,
      title: t('fieldData'),
    },
    {
      id: 44,
      src: contentImages.mediaGallery52,
      title: t('industryConference'),
    },
    {
      id: 46,
      src: contentImages.mediaGallery37,
      title: t('coreHandling'),
    },
    {
      id: 60,
      src: contentImages.mediaGallery12,
      title: t('photo', { number: 12 }),
    },
    {
      id: 3,
      src: contentImages.mediaGallery24,
      title: t('geologicalSurvey'),
    },
    {
      id: 56,
      src: contentImages.mediaGallery8,
      title: t('photo', { number: 8 }),
    },
    {
      id: 35,
      src: contentImages.mediaGallery46,
      title: t('teamBuilding'),
    },
    {
      id: 28,
      src: contentImages.mediaGallery34,
      title: t('siteInvestigation'),
    },
    {
      id: 57,
      src: contentImages.mediaGallery9,
      title: t('photo', { number: 9 }),
    },
    {
      id: 18,
      src: contentImages.mediaGallery27,
      title: t('depositAnalysis'),
    },
    {
      id: 33,
      src: contentImages.mediaGallery44,
      title: t('planning'),
    },
    {
      id: 61,
      src: contentImages.mediaGallery13,
      title: t('photo', { number: 13 }),
    },
    {
      id: 45,
      src: contentImages.mediaGallery36,
      title: t('activeDrilling'),
    },
    {
      id: 62,
      src: contentImages.mediaGallery14,
      title: t('photo', { number: 14 }),
    },
    {
      id: 19,
      src: contentImages.mediaGallery28,
      title: t('qualityCores'),
    },
    {
      id: 63,
      src: contentImages.mediaGallery15,
      title: t('photo', { number: 15 }),
    },
    {
      id: 42,
      src: contentImages.mediaGallery50,
      title: t('responsibility'),
    },
    {
      id: 29,
      src: contentImages.mediaGallery35,
      title: t('milestone'),
    },
    {
      id: 64,
      src: contentImages.mediaGallery16,
      title: t('photo', { number: 16 }),
    },
    {
      id: 12,
      src: contentImages.mediaGallery41,
      title: t('partnership'),
    },
    {
      id: 65,
      src: contentImages.mediaGallery17,
      title: t('photo', { number: 17 }),
    },
    {
      id: 23,
      src: contentImages.mediaGallery29,
      title: t('technicalAssessment'),
    },
    {
      id: 66,
      src: contentImages.mediaGallery18,
      title: t('photo', { number: 18 }),
    },
    {
      id: 38,
      src: contentImages.mediaGallery47,
      title: t('operationsMeeting'),
    },
    {
      id: 67,
      src: contentImages.mediaGallery19,
      title: t('photo', { number: 19 }),
    },
    {
      id: 47,
      src: contentImages.mediaGallery38,
      title: t('surveyMarking'),
    },
    {
      id: 14,
      src: contentImages.mediaGallery43,
      title: t('workshop'),
    },
    {
      id: 68,
      src: contentImages.mediaGallery20,
      title: t('photo', { number: 20 }),
    },
    {
      id: 40,
      src: contentImages.mediaGallery48,
      title: t('stakeholders'),
    },
    {
      id: 43,
      src: contentImages.mediaGallery51,
      title: t('partners'),
    },
    {
      id: 15,
      src: contentImages.mediaGallery21,
      title: t('fieldTeam'),
    },
    {
      id: 26,
      src: contentImages.mediaGallery32,
      title: t('explorationActivity'),
    },
    {
      id: 69,
      src: contentImages.mediaGallery53,
      title: t('photo', { number: 53 }),
    },
    {
      id: 70,
      src: contentImages.mediaGallery54,
      title: t('photo', { number: 54 }),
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
          { label: t('gallery'), href: '/media/gallery' },
        ]}
        backgroundImage={contentImages.mediaGallery52}
      />

      {/* Gallery Section */}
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
          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <ScrollReveal key={image.id} animation="fadeUp" delay={0.1 * (index % 3)}>
                <div
                  className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer shadow-lg"
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-deep-navy/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 end-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-off-white transition-colors"
            aria-label={t('close')}
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-6xl w-full aspect-video">
            <Image
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].title}
              fill
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />

          </div>
        </div>
      )}
    </>
  );
}
