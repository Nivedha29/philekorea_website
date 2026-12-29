import { Link } from 'react-router-dom'
import { services } from '../../data/home'
import SectionHeading from '../ui/SectionHeading'

// Laboratory service cards. Each card links to its service page.
export default function ServiceCards() {
  return (
    <section className="bg-sky-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Laboratory services"
          title="Services we offer"
          description="Placeholder line introducing the service range."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.to}
              to={service.to}
              className="flex flex-col rounded-xl border border-sky/40 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-heading text-lg font-semibold text-navy">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-sm text-ink">{service.description}</p>
              <span className="mt-6 text-sm font-semibold text-navy-soft">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
