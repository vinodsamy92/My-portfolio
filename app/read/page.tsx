import type { Metadata } from 'next'
import { Library, type LibraryDoc } from '@/components/library'
import { getCaseStudies } from '@/lib/case-studies'

export const metadata: Metadata = {
  title: 'Design notes',
  description:
    'Engineering notes by Vinoth Periyasamy: Walgreens, Adobe Interactive Demo Builder, Agilisium retrieval, and two thinner records.',
  alternates: { canonical: '/read' },
}

export default function LibraryPage() {
  const docs: LibraryDoc[] = getCaseStudies().map((study) => ({
    rfc: study.rfc,
    title: study.title,
    slug: study.slug,
    status: study.status,
    domain: study.domain,
    period: study.period,
    stack: [...study.stack],
    summary: study.summary,
  }))

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 py-8 sm:px-6">
      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
        Engineering notes
      </p>
      <h1 className="mt-2 font-display text-5xl tracking-tight text-ink">The library.</h1>
      <p className="mt-3 max-w-[65ch] text-muted">
        Each note is an RFC-shaped record of work already described in this repository. Gaps stay
        marked. Filter by domain or stack.
      </p>
      <div className="mt-8">
        <Library docs={docs} />
      </div>
    </div>
  )
}
