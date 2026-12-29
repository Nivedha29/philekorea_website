type PageHeaderProps = {
  eyebrow: string
  title: string
  intro: string
}

// Navy banner at the top of a page. Matches the header on the service pages.
export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky">{eyebrow}</p>
        <h1 className="mt-3 font-heading text-4xl font-semibold sm:text-5xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg text-sky-light">{intro}</p>
      </div>
    </section>
  )
}
