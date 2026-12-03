import Link from 'next/link'
import { AskBox } from '@/components/ask-box'
import { experience, skillGroups } from '@/lib/profile'
import { experienceLabel } from '@/lib/years'

export default function HomePage() {
  const years = experienceLabel(new Date())
  const skills = skillGroups.flatMap((group) => group.items).slice(0, 6)
  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 py-8 sm:px-6">
      <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
        Senior Software Engineer · {years} · React, Node.js, AWS, RAG
      </p>
      <h1 className="mt-3 max-w-[16ch] font-display text-[clamp(3rem,7vw,5.4rem)] leading-[0.92] font-medium tracking-[-0.03em] text-ink">
        Why are you here?
      </h1>
      <p className="mt-4 max-w-[62ch] text-lg text-ink">
        Vinoth Periyasamy. Three paths, one set of notes. Hiring, a project, or the design docs.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link className="btn btn-ink" href="/hire">
          Hiring?
        </Link>
        <Link className="btn btn-primary" href="/build">
          Have a project?
        </Link>
        <Link className="btn" href="/build#contact">
          Contact
        </Link>
      </div>

      <div className="rich-only mt-8 grid gap-4 lg:grid-cols-3">
        <article className="lens-hire flex flex-col border border-ink bg-marker p-5">
          <p className="font-mono text-[11px] tracking-[0.16em] uppercase">01 · I’m hiring</p>
          <h2 className="mt-3 font-display text-3xl tracking-tight">One page, no digging.</h2>
          <p className="mt-2 text-sm">Level, years, stack, and the notes, with a résumé file.</p>
          <ul className="mt-4 grid gap-1 text-sm">
            <li>Senior Software Engineer · {years}</li>
            <li>{skills.join(' · ')}</li>
          </ul>
          <Link className="btn mt-6" href="/hire">
            Open the recruiter view
          </Link>
        </article>
        <article className="flex flex-col border border-diagram bg-sheet p-5">
          <p className="font-mono text-[11px] tracking-[0.16em] text-diagram uppercase">
            02 · I have a project
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink">Scope it with me.</h2>
          <p className="mt-2 text-sm text-muted">
            Sample services and a written process. Availability is still [availability TBD].
          </p>
          <Link className="btn mt-6" href="/build">
            Start a brief
          </Link>
        </article>
        <article className="flex flex-col border border-line bg-sheet p-5">
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            03 · I’m here to read
          </p>
          <h2 className="mt-3 font-display text-3xl tracking-tight text-ink">Show me the work.</h2>
          <ul className="mt-3 grid gap-1 text-sm text-ink">
            <li>Walgreens commerce</li>
            <li>Adobe Interactive Demo Builder</li>
            <li>Retrieval on AWS</li>
          </ul>
          <Link className="btn mt-6" href="/read">
            Open the library
          </Link>
        </article>
      </div>

      <div className="plain-only mt-8">
        <ul className="grid gap-2 text-ink">
          <li>
            <Link className="text-signal-text underline underline-offset-4" href="/hire">
              Hiring view
            </Link>{' '}
            — summary, experience, résumé, job-description match.
          </li>
          <li>
            <Link className="text-signal-text underline underline-offset-4" href="/build">
              Project view
            </Link>{' '}
            — sample services, process, contact.
          </li>
          <li>
            <Link className="text-signal-text underline underline-offset-4" href="/read">
              Design notes
            </Link>{' '}
            — Walgreens, Adobe IDB, Agilisium, and two thinner notes.
          </li>
        </ul>
      </div>

      <p className="mt-8 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
        {experience.map((item) => (
          <span key={item.company}>
            {item.year} {item.company}
          </span>
        ))}
      </p>

      <section className="mt-12" aria-labelledby="ask-heading">
        <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
          Ask my portfolio · answers only from these notes
        </p>
        <h2 id="ask-heading" className="mt-2 font-display text-4xl tracking-tight text-ink">
          Don’t scroll for it. Ask.
        </h2>
        <div className="mt-4">
          <AskBox />
        </div>
        <p className="mt-3 text-sm">
          <Link href="/ask" className="text-signal-text underline underline-offset-4">
            Open Ask with the retrieval trace
          </Link>
        </p>
      </section>
    </div>
  )
}
