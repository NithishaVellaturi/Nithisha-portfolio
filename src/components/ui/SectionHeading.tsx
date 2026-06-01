type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const alignmentClass = align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'

  return (
    <div className={alignmentClass}>
      <p className="text-sm font-semibold uppercase tracking-[0.34em] text-sky-300/85">
        {eyebrow}
      </p>
      <h2 className="headline-font mt-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] md:text-lg">
        {description}
      </p>
    </div>
  )
}
