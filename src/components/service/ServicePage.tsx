import { Link } from 'react-router-dom'
import type { ServicePageContent } from '../../data/servicePages'
import SectionHeading from '../ui/SectionHeading'

// Shared template for the inner pages. Every service, product and About
// page renders through this, so they all share one layout and spacing.
export default function ServicePage({ content }: { content: ServicePageContent }) {
  return (
    <>
      <section className="relative isolate bg-navy text-white">
        {content.backgroundImage && (
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url(${content.backgroundImage})` }}
          />
        )}
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky">
            {content.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">
            {content.title}
          </h1>
          {content.tagline && (
            <div className="mt-4 text-xl font-medium">
              <p>{content.tagline.en}</p>
              <p lang="ko" className="mt-1 text-sky-light">{content.tagline.ko}</p>
            </div>
          )}
          <p className="mt-6 max-w-3xl text-lg text-sky-light">{content.intro}</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading align="left" title={content.sectionTitle} />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {content.highlights.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-sky/40 bg-sky-light p-6"
              >
                <h3 className="font-heading text-lg font-semibold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-ink">{item.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              to="/sample-submission"
              className="rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              Submit a sample
            </Link>
            <Link
              to="/contact"
              className="rounded-md border border-navy px-6 py-3 text-sm font-semibold text-navy hover:bg-sky-light"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
