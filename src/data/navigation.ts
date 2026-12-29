// Single source of truth for site navigation.
// The navbar and footer both read from here, so a new page is added once.
export type NavLink = {
  label: string
  to: string
}

// A top-level item can have children, which the navbar shows as a dropdown.
export type NavItem = NavLink & {
  children?: NavLink[]
}

// Every page in the site, parents and children in one flat list.
// Routes and the footer use this so no page is missed.
export const getAllLinks = (): NavLink[] =>
  navLinks.flatMap((item) => [item, ...(item.children ?? [])])

export const navLinks: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Laboratory Services',
    to: '/laboratory-services',
    children: [
      { label: 'nCounter Analysis', to: '/ncounter' },
      { label: 'Singleron Analysis', to: '/singleron' },
      { label: 'GeoMx Analysis', to: '/geomx' },
    ],
  },
  { label: 'Novogene Sequencing', to: '/novogene' },
  { label: 'NEB Products', to: '/neb-products' },
  { label: 'Sample Submission', to: '/sample-submission' },
  { label: 'Contact Us', to: '/contact' },
]
