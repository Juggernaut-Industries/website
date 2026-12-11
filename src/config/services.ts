// Services configuration for Juggernaut Industries Limited
import type { Translator } from '@/i18n/messages';
import type { StaticImageData } from 'next/image';
import { contentImages } from '@/assets';

export type ServiceSector =
  | 'mining'
  | 'construction'
  | 'solar';

export interface ServiceHighlight {
  title: string;
  description: string;
}

export interface Service {
  id: ServiceSector;
  title: string;
  shortTitle: string;
  description: string;
  fullDescription: string[];
  icon: string;
  color: string;
  href: string;
  features: string[];
  highlights?: ServiceHighlight[];
  image: string | StaticImageData;
  images?: (string | StaticImageData)[];
}

// Mining exploration services from PDF
export function getExplorationServices(t: Translator<'ServiceData'>) {
  return [
    t('jorcReporting'),
    t('literature'),
    t('compileData'),
    t('remoteSensing'),
    t('geophysicalSurveys'),
    t('biogeochemical'),
    t('soilSampling'),
    t('mapping'),
    t('trenching'),
    t('priorityTargets'),
    t('rockSampling'),
    t('drilling'),
    t('geotechnical'),
    t('groundSurveys'),
    t('interpretation'),
    t('visualization'),
    t('metallurgy'),
    t('advisory'),
    t('spectralGeology'),
    t('training'),
    t('jorcReports'),
  ];
}

// Mining process steps
export const miningProcessSteps = [
  {
    step: 1,
    title: 'Desktop Study',
    description:
      'Remote sensing using ASTER images, interpretation of government airborne data and magnetics, regional geology analysis, identifying artisanal workings, and compiling into GIS software.',
    details: [
      'Remote Sensing using ASTER Images',
      'Interpretation of government airborne data & magnetics',
      'Regional geology of the area',
      'Identify artisanal workings on Google Earth',
      'Compiling into GIS software',
    ],
  },
  {
    step: 2,
    title: 'Field Work - Geology',
    description:
      'Generate exploration plan, reconnaissance site visits, grab and soil sampling, trenching, pitting, channel sampling, and geological observations.',
    details: [
      'Generate exploration plan',
      'Reconnaissance site visits',
      'Grab and soil sampling',
      'Trenching & Pitting',
      'Channel sampling',
      'Geological observations',
    ],
  },
  {
    step: 3,
    title: 'Geophysics',
    description:
      'Ground magnetics, IP, EM surveys using our own equipment including GEM Overhauser Magnetometer with integrated GPS location, high resolution and precision measurements.',
    details: [
      'IP (Induced Polarization)',
      'EM (Electromagnetic)',
      'GEM Overhauser Magnetometer',
      'Measuring magnetic variations of rocks',
      'Base station for drift correction',
      'Integrated GPS location',
      'Resolution of 0.01nT, Precision of 0.1nT',
    ],
  },
  {
    step: 4,
    title: 'Data Interpretation & Reporting',
    description:
      'Database management, geostatistics, 2D GIS map compilations, data visualization using Micromine, Oasis Montaj, QGIS, and ENVI software.',
    details: [
      'Database management',
      'Geostatistics - Correlation & Cumulative plots',
      '2D GIS map compilations (Geology, Geochemistry, Geophysics)',
      'Data visualization',
      '2D and 3D stacking of all data interpretations',
      'Wireframing of ore bodies',
    ],
  },
  {
    step: 5,
    title: 'RC & Diamond Drilling',
    description:
      'Grade control, exploration drilling, drill management, and logging and sampling. We own our own RC drilling rig for resource definition drilling.',
    details: [
      'Grade Control',
      'Exploration Drilling',
      'Drill Management',
      'Logging and Sampling',
      'Core sampling',
      'Resource definition drilling',
    ],
  },
];

// Agriculture crops - focused on shea butter only
// export const agricultureCrops = [
//   {
//     name: 'Shea Butter',
//     description:
//       'Nigeria is the world\'s largest producer of shea nuts, contributing approximately 45% of global production. JIL holds strategic shea assets in Nigeria and has established post-harvesting and processing infrastructure, with shea butter processing to high quality standards to meet local and international markets.',
//     image: '/shea.jpg',
//   },
// ];

export function getServices(t: Translator<'ServiceData'>): Service[] {
  return [
    {
      id: 'mining',
      title: t('miningTitle'),
      shortTitle: t('mining'),
      description:
        t('miningDescription'),
      fullDescription: [
        t('miningCapabilities'),
        t('miningExperience'),
        t('miningExpertise')
      ],
      icon: 'Pickaxe',
      color: 'mining-green',
      href: '/services#mining',
      features: [
        t('mineralExploration'),
        t('rcDiamond'),
        t('geophysicalSurveys'),
        t('gradeControl'),
        t('resourceEstimate'),
        t('reporting'),
        t('geochemistry'),
        t('competentPersons'),
        t('literature'),
        t('compileData'),
        t('remoteSensing'),
        t('biogeochemical'),
        t('soilSampling'),
        t('mapping'),
        t('trenching'),
        t('priorityTargets'),
        t('rockSampling'),
        t('geotechnical'),
        t('interpretation'),
        t('visualization'),
        t('metallurgy'),
        t('advisory'),
        t('spectralGeology'),
        t('training')
      ],
      highlights: [
        // {
        //   title: 'Own Equipment',
        //   description: 'We own our own drill rigs, geophysics equipment and in-house laboratory.',
        // },
        {
          title: t('standards'),
          description: t('standardsDescription'),
        },
        {
          title: t('trackRecord'),
          description: t('trackRecordDescription'),
        },
        {
          title: t('team'),
          description: t('teamDescription'),
        },
        {
          title: t('equipment'),
          description: t('equipmentDescription'),
        }
      ],
      image: contentImages.mining1,
      images: [
        contentImages.mining1,
        contentImages.mining2,
        contentImages.mining3,
        contentImages.mineral,
        contentImages.mineral2,
      ],
    },
    // {
    //   id: 'agriculture',
    //   title: 'Agriculture & Agro-Processing',
    //   shortTitle: 'Agriculture & Agro-Processing',
    //   description:
    //     'Nigeria is the world\'s largest producer of shea nuts, contributing approximately 45% of global production. Juggernaut Industries Ltd holds strategic shea assets in Nigeria, positioning the company for significant participation in this growing market.',
    //   fullDescription: [
    //     'Nigeria is the world\'s largest producer of shea nuts, contributing approximately 45% of global production. Juggernaut Industries Ltd holds strategic shea assets in Nigeria, positioning the company for significant participation in this growing market.',
    //     'JIL has established post-harvesting and processing infrastructure and is currently in the process of recommencing operations at a new facility, with a clear growth roadmap to scale production in the near term. The company has an established distribution network and existing international off-take and partnership agreements ready to support full-scale operations.',
    //     'JIL remains committed to ethical sourcing, full compliance with Nigerian labour laws, and honouring the shea industry\'s long-standing tradition as a sector that empowers women.',
    //   ],
    //   icon: 'Leaf',
    //   color: 'mining-green',
    //   href: '/services/agriculture',
    //   features: [
    //     'Shea Butter Processing',
    //     'Post-Harvesting Infrastructure',
    //     'International Off-Take Agreements',
    //     'Ethical Sourcing',
    //     'Quality Standards Compliance',
    //     'Export Services',
    //   ],
    //   highlights: [
    //     {
    //       title: 'Processing Machines & Lab',
    //       description: 'Shea butter processing to high quality to meet local and international standards.',
    //     },
    //     {
    //       title: 'Strategic Shea Assets',
    //       description: 'Holds strategic shea assets in Nigeria for significant market participation.',
    //     },
    //     {
    //       title: 'Distribution Network',
    //       description: 'Established distribution network and international off-take agreements.',
    //     },
    //     {
    //       title: 'Ethical Sourcing',
    //       description: 'Committed to ethical sourcing and empowering women in the shea industry.',
    //     },
    //   ],
    //   image: '/shea.jpg',
    //   images: ['/shea.jpg', '/farmers.jpg'],
    // },
    {
      id: 'construction',
      title: t('construction'),
      shortTitle: t('construction'),
      description:
        t('constructionDescription'),
      fullDescription: [
        t('constructionDescription'),
        t('constructionExperience'),
        t('constructionMethod'),
      ],
      icon: 'Building2',
      color: 'industrial-gold',
      href: '/services#construction',
      features: [
        t('commercial'),
        t('infrastructure'),
        t('civil'),
        t('management'),
        t('quality'),
        t('publicContracts'),
        t('coren')
      ],
      highlights: [
        {
          title: t('coren'),
          description: t('corenDescription'),
        },
        {
          title: t('clients'),
          description: t('clientsDescription'),
        },
        {
          title: t('onTime'),
          description: t('onTimeDescription'),
        },
        {
          title: t('bestPractices'),
          description: t('bestPracticesDescription'),
        },
      ],
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
      images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop'],
    },
    {
      id: 'solar',
      title: t('renewables'),
      shortTitle: t('renewables'),
      description:
        t('renewablesDescription'),
      fullDescription: [
        t('renewablesDescription'),
        t('renewablesCapabilities'),
        t('renewablesTeam'),
      ],
      icon: 'Sun',
      color: 'energy-teal',
      href: '/services#solar-energy',
      features: [
        t('solarLighting'),
        t('rural'),
        t('transformers'),
        t('sustainable'),
        t('publicProjects'),
        t('remote'),
        t('nemsa')
      ],
      highlights: [
        {
          title: t('coverage'),
          description: t('coverageDescription'),
        },
        {
          title: t('partner'),
          description: t('partnerDescription'),
        },
        {
          title: t('technicians'),
          description: t('techniciansDescription'),
        },
        {
          title: t('capacity'),
          description: t('capacityDescription'),
        },
      ],
      image: contentImages.solarInstallation,
      images: [contentImages.solarInstallation, 'https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop'],
    },
  ];
}
