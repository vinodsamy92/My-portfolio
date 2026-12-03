import { Sheet } from '@/components/sheet'

const practices = [
  {
    number: '01',
    title: 'Interface',
    text: 'React interfaces with the states people actually meet: empty, slow, wrong, and done.',
  },
  {
    number: '02',
    title: 'Services',
    text: 'Node.js APIs, and Java when that is the system already in production. The contract matters more than the framework.',
  },
  {
    number: '03',
    title: 'Data and delivery',
    text: 'Models, queries, AWS, and a deployment path that someone else can run after I leave.',
  },
]

export function Practice() {
  return (
    <Sheet
      id="practice"
      number="01 · Practice"
      title="The work is the system, not the screen."
      meta={[
        { label: 'Drawn', value: 'V. Periyasamy' },
        { label: 'Discipline', value: 'Product engineering' },
        { label: 'Stack', value: 'React, Node.js' },
        { label: 'Also', value: 'Freelance clients' },
        { label: 'Scale', value: 'NTS' },
      ]}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="max-w-[62ch] text-ink">
          <p>
            I have been shipping software since 2018, mostly React on the front and Node.js or Java
            behind it. The useful version of that is a senior engineer who can scope a problem,
            build the difficult part, and leave the codebase clearer.
          </p>
          <p className="mt-4 text-muted">
            The engagements on file are other people’s products: demo tooling for Adobe, commerce
            for Walgreens, and retrieval work at Agilisium. Freelance work sits beside that, with a
            written scope and a weekly build.
          </p>
        </div>
        <ol className="grid gap-0">
          {practices.map((item) => (
            <li
              key={item.number}
              className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-line py-4"
            >
              <span className="font-mono text-xs tracking-[0.14em] text-muted">{item.number}</span>
              <div>
                <h3 className="font-display text-2xl tracking-tight text-ink">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Sheet>
  )
}
