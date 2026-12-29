import { Link } from 'react-router-dom'
import { sequencing } from '../../data/home'
import SectionHeading from '../ui/SectionHeading'

// Sequencing section. Currently one service, shown as a full-width panel.
export default function SequencingSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-sky/40 p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <SectionHeading
            align="left"
            eyebrow="Sequencing"
            title={sequencing.title}
            description={sequencing.description}
          />
          <Link
            to={sequencing.to}
            className="mt-8 inline-flex shrink-0 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft lg:mt-0"
          >
            View sequencing services
          </Link>
        </div>
      </div>
    </section>
  )
}
