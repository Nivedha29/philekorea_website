import { Link } from 'react-router-dom'


// Closing call to action. The contact form itself is built in Stage 4.
export default function ContactSection() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-semibold sm:text-4xl">
          Placeholder call to action
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-sky-light">
          Placeholder line inviting enquiries. Contact details are to be added.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-navy hover:bg-sky-light"
          >
            Contact us
          </Link>
          <Link
            to="/sample-submission"
            className="rounded-md border border-sky px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
          >
            Submit a sample
          </Link>
        </div>
      </div>
    </section>
  )
}
