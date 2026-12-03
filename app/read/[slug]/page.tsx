import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { ArchitectureDiagram, type DiagramId } from '@/components/diagrams'
import { DocIndex, type LibraryDoc } from '@/components/library'
import { DrawOnView } from '@/components/draw-on-view'
import { mdxComponents } from '@/components/mdx'
import { getCaseStudy, getCaseStudies } from '@/lib/case-studies'
import { SITE_URL } from '@/lib/site'
import { experienceLabel } from '@/lib/years'

type Params = { slug: string }

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  return {
    title: `${study.rfc} ${study.title}`,
    description: study.summary,
    alternates: { canonical: `/read/${study.slug}` },
    openGraph: {
      title: study.title,
      description: study.summary,
      url: `/read/${study.slug}`,
      type: 'article',
    },
  }
}

export default async function DocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()
  const years = experienceLabel(new Date())
  const docs: LibraryDoc[] = getCaseStudies().map((item) => ({
    rfc: item.rfc,
    title: item.title,
    slug: item.slug,
    status: item.status,
    domain: item.domain,
    period: item.period,
    stack: [...item.stack],
    summary: item.summary,
  }))

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Library', item: `${SITE_URL}/read` },
      {
        '@type': 'ListItem',
        position: 3,
        name: study.title,
        item: `${SITE_URL}/read/${study.slug}`,
      },
    ],
  }

  return (
    <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)_15rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <aside className="rich-only lg:sticky lg:top-24 lg:self-start">
        <DocIndex docs={docs} current={study.slug} />
        <p className="mt-6 text-sm">
          <Link href="/hire" className="text-signal-text underline underline-offset-4">
            About the author
          </Link>
        </p>
      </aside>
      <article>
        <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
          {study.rfc} · {study.status}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-tight text-ink">
          {study.title}
        </h1>
        <dl className="mt-6 grid border border-line sm:grid-cols-2">
          {[
            ['Author', 'Vinoth Periyasamy'],
            ['Level', `Senior Software Engineer · ${years}`],
            ['Role', study.role],
            ['Team', study.team],
            ['Timeline', study.period],
            ['Employer', study.employer],
            ['Stack', study.stack.join(' · ')],
          ].map(([label, value]) => (
            <div
              key={label}
              className="border-t border-line px-3 py-3 first:border-t-0 sm:[&:nth-child(-n+2)]:border-t-0"
            >
              <dt className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
                {label}
              </dt>
              <dd className="mt-1 text-sm text-ink">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          <Link href="/read" className="text-sm text-signal-text underline underline-offset-4">
            Back to the library
          </Link>
        </p>
        <div className="prose mt-6">
          <MDXRemote
            source={study.content}
            components={{
              ...mdxComponents,
              Architecture: function ArchitectureFigure() {
                return (
                  <div className="rich-only not-prose my-6">
                    <DrawOnView>
                      <ArchitectureDiagram id={study.diagram as DiagramId} />
                    </DrawOnView>
                  </div>
                )
              },
            }}
          />
        </div>
        <aside
          className="mt-8 border border-line bg-rail p-4 lg:hidden"
          aria-label="Review comments"
        >
          <Notes notes={study.notes} />
        </aside>
      </article>
      <aside className="rich-only hidden lg:block" aria-label="Review comments">
        <div className="lg:sticky lg:top-24">
          <Notes notes={study.notes} />
        </div>
      </aside>
    </div>
  )
}

function Notes({ notes }: { notes: { kind: string; text: string }[] }) {
  return (
    <>
      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
        Review comments
      </p>
      <ul className="mt-3 grid gap-3">
        {notes.map((note) => (
          <li key={note.kind} className="border-l-2 border-signal bg-sheet px-3 py-2">
            <p className="font-mono text-[10px] tracking-[0.14em] text-signal-text uppercase">
              {note.kind}
            </p>
            <p className="mt-1 text-sm text-ink">{note.text}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
