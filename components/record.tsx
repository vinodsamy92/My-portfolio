import { Sheet } from '@/components/sheet'
import { experience, skillGroups } from '@/lib/profile'

export function Record() {
  return (
    <Sheet
      id="record"
      number="03 · Record"
      title="Where the years went."
      meta={[
        { label: 'From', value: '2018' },
        { label: 'Before 2018', value: 'Nothing on file' },
        { label: 'Dates', value: 'Start years only' },
        { label: 'Latest title', value: 'Senior Software Engineer' },
        { label: 'Rev', value: 'A' },
      ]}
    >
      <p className="max-w-[65ch] text-sm text-muted">
        Dates below are the start years written in the source notes. Months and end dates were not
        recorded. Nothing earlier than 2018 appears in the repository.
      </p>
      <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <ol className="border-l border-line">
          {experience.map((item) => (
            <li key={item.year} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 pb-8 pl-5">
              <p className="font-mono text-sm tracking-[0.08em] text-signal-text tabular-nums">
                {item.year}
              </p>
              <div>
                <h3 className="font-display text-2xl tracking-tight text-ink">{item.role}</h3>
                <p className="mt-1 text-ink">{item.company}</p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                  {item.focus}
                </p>
                <p className="mt-2 text-sm text-muted">{item.note}</p>
              </div>
            </li>
          ))}
        </ol>
        <div>
          <h3 className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Parts list
          </h3>
          <div className="mt-4 grid gap-6">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <h4 className="font-display text-xl tracking-tight text-ink">{group.label}</h4>
                <ul className="mt-2 grid gap-1">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-line py-1.5 font-mono text-sm text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Sheet>
  )
}
