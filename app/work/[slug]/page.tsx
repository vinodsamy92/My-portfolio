import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { ArchitectureDiagram, type DiagramId } from '@/components/diagrams'
import { DrawOnView } from '@/components/draw-on-view'
import { mdxComponents } from '@/components/mdx'
import { getCaseStudy, getCaseStudies } from '@/lib/case-studies'
import { SITE_URL } from '@/lib/site'

type Params = { slug: string }

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  const path = `/work/${study.slug}`
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: path },
    openGraph: {
      title: study.title,
      description: study.summary,
      url: path,
      type: 'article',
    },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
      {
        '@type': 'ListItem',
        position: 3,
        name: study.title,
        item: `${SITE_URL}/work/${study.slug}`,
      },
    ],
  }

  return (
    <article className="border border-line bg-sheet">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="grid lg:grid-cols-[minmax(0,1fr)_12.75rem]">
        <header className="px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            Case study · {study.client}
          </p>
          <h1 className="mt-3 max-w-[18ch] font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.03em] text-ink">
            {study.title}
          </h1>
          <p className="mt-4 max-w-[65ch] text-ink">{study.summary}</p>
          <p className="mt-6">
            <Link href="/work" className="text-sm text-signal-text underline underline-offset-4">
              Back to the register
            </Link>
          </p>
        </header>
        <aside
          className="border-t border-line bg-rail px-5 py-6 lg:border-t-0 lg:border-l"
          aria-label="Case study title block"
        >
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
            Title block
          </p>
          <dl className="mt-4 grid gap-4 text-sm">
            {[
              ['Client', study.client],
              ['Role', study.role],
              ['Period', study.period],
              ['Employer', study.employer],
              ['Stack', study.stack.join(', ')],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                  {label}
                </dt>
                <dd className="mt-1 text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <div className="border-t border-line px-5 py-8 sm:px-8 lg:px-10">
        <DrawOnView>
          <ArchitectureDiagram id={study.diagram as DiagramId} />
        </DrawOnView>
        <div className="prose mt-8">
          <MDXRemote source={study.content} components={mdxComponents} />
        </div>
      </div>
    </article>
  )
}
