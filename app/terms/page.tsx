import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Short terms for this personal portfolio.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <article className="border border-line bg-sheet px-6 py-10 sm:px-10">
      <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Terms</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">How to read this site.</h1>
      <div className="prose mt-6">
        <p>
          This is a personal portfolio. Case studies describe work named in the author’s notes.
          Where a number, team size, or decision was not written down, the page says so. Those
          placeholders are not claims.
        </p>
        <p>
          Client names are used because the projects are already named in the source notes. They are
          not an endorsement by those companies.
        </p>
        <p>
          The freelance sheet is sample copy until it is replaced. It is not an offer you can accept
          by using the form.
        </p>
        <p>The site is provided as a portfolio, without a warranty.</p>
        <p>
          <Link href="/">Back to the cover sheet</Link>
        </p>
      </div>
    </article>
  )
}
