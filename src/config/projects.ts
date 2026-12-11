// Projects configuration for Juggernaut Industries Limited
import type { Translator } from '@/i18n/messages';
import type { StaticImageData } from "next/image";
import { contentImages } from "@/assets";

export interface Project {
  id: string;
  sector: string;
  title: string;
  client: string;
  clientLogo: string | StaticImageData;
  category: string;
  location: string;
  year: string;
  description: string;
  fullDescription: string;
  services: string[];
  image: string | StaticImageData;
  images?: (string | StaticImageData)[];
  href: string;
  completed: boolean;
}

export function getProjects(t: Translator<'ProjectData'>): Project[] {
  return [
    {
      id: "lead-zinc-silver",
      sector: "NIMEP",
      title: t('leadZincTitle'),
      client: t('minesMinistry'),
      clientLogo: contentImages.nimepNew,
      category: t('mining'),
      location: t('benueLocation'),
      year: "2018 - 2021",
      description:
        t('leadZincSummary'),
      fullDescription: t('leadZincDetails'),
      services: [
        t('desktopStudy'),
        t('analysis'),
        t('soilMapping'),
        t('geochemistry'),
        t('geophysics'),
        t('rcDrilling'),
        t('reporting'),
      ],
      image: contentImages.survey4,
      images: [
        contentImages.survey4,
        contentImages.survey5,
        contentImages.survey6,
        contentImages.survey7,
      ],
      href: "/projects/lead-zinc-silver",
      completed: true,
    },
    {
      id: "segilola",
      sector: t('segilolaSector'),
      title: t('gradeControlTitle'),
      client: t('segilolaClient'),
      clientLogo: contentImages.segilola,
      category: t('mining'),
      location: t('osunLocation'),
      year: "2021",
      description:
        t('gradeControlSummary'),
      fullDescription: t('gradeControlDetails'),
      services: [
        t('gradeControl'),
        t('drillingServices'),
        t('sampleAnalysis'),
        t('quality'),
      ],
      image: contentImages.mining1,
      href: "/projects/segilola",
      completed: false,
    },
    {
      id: "ministry-solid-minerals",
      sector: "MSMD",
      title: t('bariteTitle'),
      client: t('mineralsMinistry'),
      clientLogo: contentImages.nimepNew,
      category: t('construction'),
      location: t('southSouthLocation'),
      year: "2021 - 2023",
      description:
        t('bariteSummary'),
      fullDescription: t('bariteDetails'),
      services: [
        t('plantInstallation'),
        t('equipment'),
        t('engineering'),
        t('commissioning'),
      ],
      image: contentImages.barite,
      href: "/projects/ministry-solid-minerals",
      completed: true,
    },
    {
      id: "ngsa",
      sector: t('segilolaSector'),
      title: t('diamondTitle'),
      client: t('segilolaClient'),
      clientLogo: contentImages.segilola,
      category: t('mining'),
      location: t('osunLocation'),
      year: "2024",
      description:
        t('diamondSummary'),
      fullDescription: t('diamondDetails'),
      services: [
        t('diamondTitle'),
        t('explorationDrilling'),
        t('mineralEstimate'),
      ],
      image: contentImages.segilola3,
      href: "/projects/ngsa",
      completed: false,
    },
    {
      id: "newstar-thor",
      sector: "NEWSTAR MINERALS LTD",
      title: t('lithiumTitle'),
      client: t('newstarClient'),
      clientLogo: contentImages.newstar,
      category: t('mining'),
      location: t('oyoLocation'),
      year: "2023 - 2024",
      description: t('lithiumSummary'),
      fullDescription: t('lithiumDetails'),
      services: [t('explorationDrilling'), t('assessment')],
      image: contentImages.drilling2,
      href: "/projects/newstar-thor",
      completed: true,
    },
  ];
}

// Project categories for filtering
export const projectCategories = [
  "All",
  "Mining & Exploration",
  "Construction",
  "Agriculture & Agro-Processing",
  "Renewable Energy",
];

// Success factors from company profile
export function getSuccessFactors(t: Translator<'ProjectData'>) {
  return [
    t('successTeam'),
    t('successLocal'),
    t('successObjectives'),
    t('successBudget'),
    t('successSchedule'),
  ];
}
