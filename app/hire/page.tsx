import type { Metadata } from 'next'
import Link from 'next/link'
import { JdMatcher } from '@/components/jd-matcher'
import { getCaseStudies } from '@/lib/case-studies'
import { experience, skillGroups } from '@/lib/profile'
import { experienceLabel } from '@/lib/years'

export const metadata: Metadata = {
  title: 'Hiring',
  description:
    'Recruiter view for Vinoth Periyasamy: level, years counted from 2018, experience, skills, résumé, and a local job-description match.',
  alternates: { canonical: '/hire' },
}

export default function HirePage() {
  const years = experienceLabel(new Date())
  const skills = skillGroups.flatMap((group) => [...group.items])
  const docs = getCaseStudies().map((study) => ({
    title: study.title,
    href: `/read/${study.slug}`,
    stack: [...study.stack, study.domain],
  }))

  return (
    <div className="mx-auto w-full max-w-[900px] px-4 py-8 sm:px-6">
      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Recruiter view</p>
      <h1 id="summary" className="mt-2 font-display text-5xl tracking-tight text-ink">
        Senior Software Engineer · {years}
      </h1>
      <p className="mt-4 max-w-[65ch] text-ink">
        Vinoth Periyasamy. The earliest role on file is 2018 at Parallel Reality. Later roles are
        Intellidesign, Photon Interactive, and Agilisium Consulting. The month of the 2018 start is
        not recorded, so the year count uses January.
      </p>
      <p className="mt-3 max-w-[65ch] text-muted">
        The design notes cover Walgreens commerce, Adobe Interactive Demo Builder, retrieval work at
        Agilisium, and two thinner product notes. Measured results are marked when they are missing.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a className="btn btn-primary" href="/resume.pdf">
          Résumé
        </a>
        <Link className="btn" href="/read">
          Design notes
        </Link>
      </div>
      <p className="mt-3 text-xs text-muted">The résumé PDF is a placeholder file.</p>

      <section id="experience" className="mt-12" aria-labelledby="experience-heading">
        <h2 id="experience-heading" className="font-display text-3xl tracking-tight text-ink">
          Experience
        </h2>
        <ol className="mt-4 border-l border-line">
          {experience.map((item) => (
            <li key={item.company} className="pb-6 pl-5">
              <p className="font-mono text-sm text-signal-text">{item.year}</p>
              <h3 className="font-display text-2xl tracking-tight text-ink">{item.role}</h3>
              <p>{item.company}</p>
              <p className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                {item.focus}
              </p>
              <p className="mt-1 text-sm text-muted">{item.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className="mt-8" aria-labelledby="skills-heading">
        <h2 id="skills-heading" className="font-display text-3xl tracking-tight text-ink">
          Skills on file
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <li key={group.label}>
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                {group.label}
              </h3>
              <p className="mt-1 text-ink">{group.items.join(', ')}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="match-heading">
        <h2 id="match-heading" className="font-display text-3xl tracking-tight text-ink">
          Match a job description
        </h2>
        <div className="mt-4">
          <JdMatcher skills={skills} docs={docs} />
        </div>
      </section>
    </div>
  )
}
