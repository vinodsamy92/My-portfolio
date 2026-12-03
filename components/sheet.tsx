export function Sheet({
  id,
  number,
  title,
  meta,
  children,
}: {
  id: string
  number: string
  title: string
  meta: { label: string; value: string }[]
  children: React.ReactNode
}) {
  const headingId = `${id}-heading`
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 grid border border-line bg-sheet lg:grid-cols-[minmax(0,1fr)_12.75rem]"
    >
      <div className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">{number}</p>
        <h2
          id={headingId}
          className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.15rem)] leading-[1.02] font-medium tracking-[-0.03em] text-ink"
        >
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
      <aside
        className="border-t border-line bg-rail px-5 py-6 lg:border-t-0 lg:border-l"
        aria-label={`${title} title block`}
      >
        <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Title block</p>
        <dl className="mt-4 grid gap-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm leading-snug text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </section>
  )
}
