
import { useState } from 'react'
import { Link } from 'react-router-dom'

const NEB = 'https://www.neb.com/en'
const IMAGES = `${NEB}/-/media/nebus/page-images/products/thumbnails`
const APP_IMAGES = `${NEB}/-/media/nebus/page-images/applications/landing-page-thumbnails`

const products = [
  {
    title: 'Restriction Endonucleases',
    description: 'Restriction enzymes for precise DNA digestion and molecular cloning.',
    image: `${IMAGES}/rest_enz_tn.jpg`,
    slug: 'restriction-endonucleases',
  },
  {
    title: 'PCR, qPCR & Amplification Technologies',
    description: 'Polymerases, master mixes and reagents for PCR and nucleic acid amplification.',
    image: `${IMAGES}/pcr_tn.jpg`,
    slug: 'pcr-qpcr-and-amplification-technologies',
  },
  {
    title: 'DNA Modifying Enzymes & Cloning Technologies',
    description: 'Enzymes for DNA ligation, modification and cloning workflows.',
    image: `${IMAGES}/dna_modifying_tn.jpg`,
    slug: 'dna-modifying-enzymes-and-cloning-technologies',
  },
  {
    title: 'Nucleic Acid Purification',
    description: 'Monarch® kits for DNA and RNA isolation, cleanup and purification.',
    image: 'https://media.neb.com/m/504be14888bf168f/thul-Monarch_NAP_Thumbnail.jpg?h=151&w=250',
    slug: 'nucleic-acid-purification',
  },
  {
    title: 'Markers & Ladders',
    description: 'DNA, RNA and protein size standards for electrophoresis.',
    image: `${IMAGES}/markers_ladders_tn.jpg`,
    slug: 'markers-and-ladders',
  },
  {
    title: 'DNA Assembly, Cloning and Mutagenesis Kits',
    description: 'Kits for DNA assembly, fragment cloning and site-directed mutagenesis.',
    image: `${IMAGES}/dna_assembly_tn.jpg`,
    slug: 'dna-assembly-cloning-and-content-mutagenesis-kits',
  },
  {
    title: 'Cellular Analysis',
    description: 'Reagents for protein labeling, cell imaging and functional analysis.',
    image: `${IMAGES}/cell_imaging_tn.jpg`,
    slug: 'cellular-analysis',
  },
  {
    title: 'Genome Editing with CRISPR/Cas',
    description: 'Cas nucleases and reagents for CRISPR genome editing.',
    image: 'https://media.neb.com/asset/384de6f0-f5da-4fbb-b790-04a095e4f3fe/Webp_JPG_PSD/GenomeEditing_thumbnail.webp?h=129&w=213',
    slug: 'crispr-cas-gene-editing',
  },
  {
    title: 'Next Generation Sequencing Library Preparation',
    description: 'NEBNext® reagents and kits for DNA and RNA sequencing library preparation.',
    image: `${NEB}/-/media/nebus/page-images/products/banners/sample_prep_tn.jpg`,
    slug: 'next-generation-sequencing-library-preparation',
  },
  {
    title: 'RNA Synthesis and Modification',
    description: 'Enzymes and kits for RNA transcription, processing and modification.',
    image: `${IMAGES}/rna_tn.jpg`,
    slug: 'rna-synthesis-and-modification',
  },
  {
    title: 'Epigenetics',
    description: 'Reagents for DNA methylation, chromatin and histone research.',
    image: `${IMAGES}/epigenetics_tn.jpg`,
    slug: 'epigenetics',
  },
  {
    title: 'Protein Expression',
    description: 'Tools for recombinant protein production.',
    image: `${NEB}/-/media/archived/nebus/page-images/applications/landing-page-thumbnails/protein_expression_tn.jpg`,
    slug: 'protein-expression',
  },
  {
    title: 'Protein Purification',
    description: 'Resins, affinity tags and reagents for protein purification.',
    image: `${APP_IMAGES}/protein_purification_tn.jpg`,
    slug: 'protein-purification',
  },
  {
    title: 'Competent Cells',
    description: 'Competent bacterial and yeast cells for transformation and protein expression.',
    image: `${IMAGES}/comp_cell_tn.jpg`,
    slug: 'competent-cells',
  },
  {
    title: 'Protein Tools',
    description: 'Enzymes and reagents for protein analysis and modification.',
    image: `${IMAGES}/protein_tools_tn.jpg`,
    slug: 'protein-tools',
  },
  {
    title: 'Glycobiology',
    description: 'Enzymes for glycan removal, characterization and glycoprotein analysis.',
    image: `${IMAGES}/glycobiology_tn.jpg`,
    slug: 'glycobiology',
  },
  {
    title: 'DNA Plasmids & Substrates',
    description: 'Plasmid vectors, DNA templates and substrates for molecular biology.',
    image: `${IMAGES}/dna_plasmids_maps_thumb.jpg`,
    slug: 'dna-plasmids-and-substrates',
  },
]

export default function NebProductsPage() {
  const [search, setSearch] = useState('')

  const filteredProducts = products.filter((product) =>
    `${product.title} ${product.description}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  )

  return (
    <>
      {/* Page Banner */}
      <section className="bg-navy px-4 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky">
            Laboratory Products
          </p>

          <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
            NEB Products
          </h1>

          <p className="mt-5 max-w-3xl text-lg text-sky-light">
            Explore New England Biolabs enzymes, reagents
            and molecular biology kits for your research.
          </p>
        </div>
      </section>

      {/* Product Catalogue */}
      <section className="bg-sky-light py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Heading and Search */}
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-navy">
                Product Categories
              </h2>

              <p className="mt-2 text-sm text-gray-600" aria-live="polite">
                Showing {filteredProducts.length} of {products.length} categories
              </p>
            </div>

            <input
              type="search"
              aria-label="Search product categories"
              placeholder="Search NEB products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-sky bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-navy sm:max-w-xs"
            />
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts.map((product) => (
              <article
                key={product.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-sky/30 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <a
                  href={`${NEB}/products/${product.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="aspect-[213/129] w-full object-cover"
                  />
                </a>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold leading-snug text-navy">
                    {product.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                    {product.description}
                  </p>

                  <a
                    href={`${NEB}/products/${product.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 border-t border-gray-200 pt-4 text-sm font-semibold text-navy hover:underline"
                  >
                    View Products ↗
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Empty Search Result */}
          {filteredProducts.length === 0 && (
            <div className="rounded-xl bg-white p-10 text-center">
              <h3 className="text-lg font-semibold text-navy">
                No products found
              </h3>

              <button
                onClick={() => setSearch('')}
                className="mt-4 rounded-lg bg-navy px-5 py-2 text-white"
              >
                Show All Categories
              </button>
            </div>
          )}

          {/* Source Attribution */}
          <p className="mt-6 text-xs text-gray-600">
            Product images sourced from{' '}
            <a
              href="https://www.neb.com/en/products"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              New England Biolabs
            </a>.
          </p>

          {/* Quotation Enquiry */}
          <div className="mt-12 flex flex-col gap-5 rounded-xl bg-navy p-8 text-white sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-2xl font-semibold">
                Need a Product Quotation?
              </h2>

              <p className="mt-2 text-sky-light">
                Contact PhileKorea Technology for product
                availability, pricing and technical support.
              </p>
            </div>

            <Link
              to="/contact"
              className="rounded-lg bg-white px-6 py-3 text-center font-semibold text-navy hover:bg-sky-light"
            >
              Request Quotation
            </Link>
          </div>

        </div>
      </section>
    </>
  )
}
