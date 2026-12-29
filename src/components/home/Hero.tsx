import { Link } from 'react-router-dom'
import nanopore from '../../assets/nanopore.png'

// Placeholder headline and message. Replace with approved company copy.
export default function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-sky">
            Biotechnology and laboratory research
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Placeholder headline for Phile Korea
          </h1>
          <p className="mt-6 max-w-xl text-lg text-sky-light">
            Placeholder supporting message describing Phile Korea's laboratory
            services. Replace with approved company copy.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/laboratory-services"
              className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-sky-light"
            >
              Explore services
            </Link>
            <Link
              to="/contact"
              className="rounded-md border border-sky px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
            >
              Contact us
            </Link>
          </div>
        </div>

        {/* Nanopore image. bg-contain shows all of it without cropping. */}
        <div
          role="img"
          aria-label="Nanopore"
          style={{ backgroundImage: `url(${nanopore})` }}
          className="aspect-[4/3] rounded-2xl border border-sky/40 bg-white bg-contain bg-center bg-no-repeat"
        />
      </div>
    </section>
  )
}
