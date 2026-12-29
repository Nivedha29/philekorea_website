// Placeholder for pages not yet built (Stage 3 and later).
// Pass the page name so each link shows its own title.
export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <h1 className="font-heading text-4xl font-semibold text-navy">{title}</h1>
      <p className="mt-4 text-ink">This page is not built yet.</p>
    </section>
  )
}
