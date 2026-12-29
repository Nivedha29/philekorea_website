import { Link } from 'react-router-dom'
import { productCategories, products } from '../../data/home'
import SectionHeading from '../ui/SectionHeading'

// Laboratory products section: NEB enzymes, reagents and kits.
export default function ProductsSection() {
  return (
    <section className="bg-sky-light py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Laboratory products"
          title={products.title}
          description={products.description}
        />

        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {productCategories.map((category) => (
            <li
              key={category}
              className="rounded-full border border-sky bg-white px-4 py-2 text-sm font-medium text-navy"
            >
              {category}
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Link
            to={products.to}
            className="inline-flex rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-soft"
          >
            Browse NEB products
          </Link>
        </div>
      </div>
    </section>
  )
}
