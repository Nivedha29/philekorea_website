import geomxImage from '../assets/ncountergeomx.png'
import ncounterImage from '../assets/nCounter.png'
import singleronImage from '../assets/singleron.png'

// Copy for the inner pages. Every line is a placeholder until Phile Korea
// supplies approved wording. Nothing here is a claim about methods, results,
// certification or turnaround times.

export type Highlight = {
  title: string
  description: string
}

export type ServicePageContent = {
  eyebrow: string
  title: string
  tagline?: { en: string; ko: string }
  backgroundImage?: string
  intro: string
  sectionTitle: string
  highlights: Highlight[]
}

const placeholderHighlights: Highlight[] = [
  { title: 'Placeholder point one', description: 'Placeholder description.' },
  { title: 'Placeholder point two', description: 'Placeholder description.' },
  { title: 'Placeholder point three', description: 'Placeholder description.' },
]

export const servicePages: Record<string, ServicePageContent> = {
  about: {
    eyebrow: 'About Phile Korea',
    title: 'About Us',
    tagline: {
      en: 'From Research to Discovery — One Connected Platform.',
      ko: '연구의 시작부터 발견까지, 하나의 플랫폼.',
    },
    intro: 'PhileKorea Technology is committed to advancing life science research through innovative technologies, high-quality research products, specialized laboratory services and scientific expertise. By integrating genomics, spatial biology, proteomics, molecular biology and bioinformatics, we empower researchers to accelerate discovery from experimental planning to data interpretation.',
    sectionTitle: 'Our approach',
    highlights: placeholderHighlights,
  },
  laboratoryServices: {
    eyebrow: 'Laboratory services',
    title: 'Laboratory Services',
    intro: 'Placeholder: overview of the laboratory services and how a project runs.',
    sectionTitle: 'What we offer',
    highlights: placeholderHighlights,
  },
  ncounter: {
    eyebrow: 'Laboratory services',
    title: 'nCounter Analysis',
    intro: 'Direct digital gene expression profiling with assay-specific sample QC and analysis.',
    backgroundImage: ncounterImage,
    sectionTitle: 'Service highlights',
    highlights: [{ title: 'Multiplex profiling', description: 'Up to 800 targets depending on assay.' }],
  },
  singleron: {
    eyebrow: 'Laboratory services',
    title: 'Singleron Analysis',
    intro: 'Placeholder: what Singleron analysis is and when it is used.',
    backgroundImage: singleronImage,
    sectionTitle: 'Details',
    highlights: placeholderHighlights,
  },
  geomx: {
    eyebrow: 'Laboratory services',
    title: 'GeoMx Analysis',
    intro: 'Placeholder: what GeoMx analysis is and when it is used.',
    backgroundImage: geomxImage,
    sectionTitle: 'Details',
    highlights: placeholderHighlights,
  },
  novogene: {
    eyebrow: 'Sequencing',
    title: 'Novogene Sequencing Services',
    intro: 'Placeholder: the sequencing services offered and how samples are handled.',
    sectionTitle: 'Details',
    highlights: placeholderHighlights,
  },
  nebProducts: {
    eyebrow: 'Laboratory products',
    title: 'NEB Products',
    intro: 'Placeholder: the enzymes, reagents and laboratory kits available.',
    sectionTitle: 'Product categories',
    highlights: [
      { title: 'Enzymes', description: 'Placeholder description.' },
      { title: 'Reagents', description: 'Placeholder description.' },
      { title: 'Laboratory kits', description: 'Placeholder description.' },
    ],
  },
}
