// Homepage copy and links. All text is placeholder until Phile Korea
// supplies approved wording. Nothing here is a claim about research or certification.

export type HomeItem = {
  title: string
  description: string
  to: string
}

export const services: HomeItem[] = [
  {
    title: 'Laboratory Services',
    description: 'Placeholder: overview of the laboratory services offered.',
    to: '/laboratory-services',
  },
  {
    title: 'nCounter Analysis',
    description: 'Direct digital gene expression profiling, sample QC and data analysis.',
    to: '/ncounter',
  },
  {
    title: 'Singleron Analysis',
    description: 'Placeholder: short description of Singleron analysis.',
    to: '/singleron',
  },
  {
    title: 'GeoMx Analysis',
    description: 'Placeholder: short description of GeoMx analysis.',
    to: '/geomx',
  },
]

export const sequencing: HomeItem = {
  title: 'Novogene Sequencing Services',
  description: 'Placeholder: outline of the sequencing services and how samples are handled.',
  to: '/novogene',
}

export const productCategories: string[] = ['Enzymes', 'Reagents', 'Laboratory kits']

export const products: HomeItem = {
  title: 'NEB Products',
  description: 'Placeholder: summary of the NEB enzymes, reagents and kits available.',
  to: '/neb-products',
}
