import { Sheet } from '@/components/sheet'

const placeholders = [
  { id: 'T-01', kind: 'Client' },
  { id: 'T-02', kind: 'Client' },
  { id: 'T-03', kind: 'Colleague' },
]

export function Testimonials() {
  return (
    <Sheet
      id="notes"
      number="05 · Notes"
      title="Quotes, not yet supplied."
      meta={[
        { label: 'Status', value: 'Placeholder' },
        { label: 'Count', value: '3 empty cards' },
        { label: 'Names', value: 'Not invented' },
        { label: 'Action', value: 'Owner to replace' },
        { label: 'Rev', value: 'Hold' },
      ]}
    >
      <p className="max-w-[65ch] text-sm text-muted">
        These cards are placeholders. They are not testimonials. No name, company, or quote has been
        written in for this version.
      </p>
      <ul className="mt-6 grid gap-4 lg:grid-cols-3">
        {placeholders.map((card) => (
          <li key={card.id} className="flex min-h-52 flex-col border border-line bg-paper p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="stamp">Placeholder</span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-muted">{card.id}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink">
              A {card.kind.toLowerCase()} quote will go here. The name, role, and company are
              waiting on the owner.
            </p>
            <p className="mt-auto pt-6 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
              {card.kind} · name TBD
            </p>
          </li>
        ))}
      </ul>
    </Sheet>
  )
}
