import Link from 'next/link'
import { projects } from '@/lib/profile'

export function WorkRegister() {
  return (
    <ol className="grid">
      {projects.map((project) => (
        <li key={project.number} className="border-t border-line py-5">
          <article className="grid gap-3 md:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:gap-6">
            <p className="font-mono text-xs tracking-[0.16em] text-muted">{project.number}</p>
            <div>
              <h3 className="font-display text-2xl tracking-tight text-ink">
                {project.href ? (
                  <Link href={project.href} className="text-ink underline-offset-4 hover:underline">
                    {project.title}
                  </Link>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
                {project.summary}
              </p>
            </div>
            <div className="flex flex-wrap items-start gap-3 md:flex-col md:items-end">
              <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                {project.kind}
              </p>
              <p className="font-mono text-[11px] tracking-[0.12em] text-muted">{project.period}</p>
              {project.href ? (
                <Link href={project.href} className="btn">
                  Case study
                </Link>
              ) : (
                <p className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                  No public URL on file
                </p>
              )}
            </div>
          </article>
        </li>
      ))}
    </ol>
  )
}
