import type { Metadata } from 'next'
import { ContactSection } from '@/components/contact-section'
import { services, workingSteps } from '@/lib/profile'

export const metadata: Metadata = {
  title: 'A project',
  description:
    'Sample freelance services and process for Vinoth Periyasamy. Availability is not published yet.',
  alternates: { canonical: '/build' },
}

export default function BuildPage() {
  return (
    <div className="mx-auto w-full max-w-[1000px] px-4 py-8 sm:px-6">
      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
        Project view · sample copy
      </p>
      <h1 className="mt-2 font-display text-5xl tracking-tight text-ink">Scope it with me.</h1>
      <p className="mt-4 max-w-[65ch] text-ink">
        This page is sample copy for freelance work. It is not a contract. Availability is
        [availability TBD].
      </p>
      <section id="services" className="mt-10" aria-labelledby="services-heading">
        <h2 id="services-heading" className="font-display text-3xl tracking-tight">
          What I take on
        </h2>
        <ol className="mt-4">
          {services.map((item) => (
            <li key={item.number} className="border-t border-line py-4">
              <p className="font-mono text-[11px] text-muted">{item.number}</p>
              <h3 className="font-display text-2xl tracking-tight">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="process" className="mt-8" aria-labelledby="process-heading">
        <h2 id="process-heading" className="font-display text-3xl tracking-tight">
          How a first engagement runs
        </h2>
        <ol className="mt-4">
          {workingSteps.map((item) => (
            <li
              key={item.number}
              className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 border-t border-line py-4"
            >
              <span className="font-mono text-xs text-muted">{item.number}</span>
              <div>
                <h3 className="font-display text-2xl tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <div className="mt-10">
        <ContactSection />
      </div>
    </div>
  )
}
