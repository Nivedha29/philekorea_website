// Shared heading block used by homepage sections, so every section
// has the same eyebrow, title and spacing.
type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-widest text-navy-soft">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 font-heading text-3xl font-semibold text-navy sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-ink">{description}</p>}
    </div>
  )
}
