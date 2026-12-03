import { Sheet } from '@/components/sheet'
import { services, workingSteps } from '@/lib/profile'

export function Services() {
  return (
    <Sheet
      id="services"
      number="04 · Services"
      title="Freelance, written as a sample."
      meta={[
        { label: 'Copy', value: 'Sample, not a contract' },
        { label: 'Availability', value: '[availability TBD]' },
        { label: 'Engagement', value: 'Fixed scope or monthly' },
        { label: 'Contact', value: 'Sheet 06' },
        { label: 'Rev', value: 'Draft' },
      ]}
    >
      <p className="max-w-[65ch] text-ink">
        This sheet is sample copy for the freelance practice. Replace the availability line and
        tighten the offers once the real constraints are known.
      </p>
      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">Offers</h3>
          <ol className="mt-3">
            {services.map((item) => (
              <li key={item.number} className="border-t border-line py-4">
                <p className="font-mono text-[11px] tracking-[0.14em] text-muted">{item.number}</p>
                <h4 className="mt-1 font-display text-2xl tracking-tight text-ink">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            How the work runs
          </h3>
          <ol className="mt-3">
            {workingSteps.map((item) => (
              <li
                key={item.number}
                className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 border-t border-line py-4"
              >
                <span className="font-mono text-xs text-muted">{item.number}</span>
                <div>
                  <h4 className="font-display text-2xl tracking-tight text-ink">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 border border-dashed border-line bg-paper px-4 py-3 text-sm text-ink">
            Availability: [availability TBD]. The owner has not published open dates.
          </p>
          <a className="btn btn-primary mt-5" href="#contact">
            Describe the work
          </a>
        </div>
      </div>
    </Sheet>
  )
}
