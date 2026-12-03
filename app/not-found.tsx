import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sheet not on file',
  description: 'That page is not in this portfolio.',
}

export default function NotFound() {
  return (
    <section
      className="border border-line bg-sheet px-6 py-16 sm:px-10"
      aria-labelledby="missing-heading"
    >
      <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
        404 · Not on file
      </p>
      <h1 id="missing-heading" className="mt-4 font-display text-5xl tracking-tight text-ink">
        This sheet is not in the set.
      </h1>
      <p className="mt-4 max-w-[48ch] text-muted">
        The address does not match a page on this site. The register is the safest way back.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link className="btn btn-primary" href="/">
          Cover sheet
        </Link>
        <Link className="btn" href="/work">
          Work register
        </Link>
      </div>
    </section>
  )
}
