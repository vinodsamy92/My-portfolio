'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'

export type LibraryDoc = {
  rfc: string
  title: string
  slug: string
  status: string
  domain: string
  period: string
  stack: string[]
  summary: string
}

export function Library({ docs, current }: { docs: LibraryDoc[]; current?: string }) {
  const [domain, setDomain] = useState('All')
  const [stack, setStack] = useState('All')
  const domains = useMemo(() => ['All', ...new Set(docs.map((doc) => doc.domain))], [docs])
  const stacks = useMemo(() => ['All', ...new Set(docs.flatMap((doc) => doc.stack))], [docs])
  const visible = docs.filter((doc) => {
    const domainOk = domain === 'All' || doc.domain === domain
    const stackOk = stack === 'All' || doc.stack.includes(stack)
    return domainOk && stackOk
  })

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {domains.map((item) => (
          <button
            key={item}
            type="button"
            className="chip"
            aria-pressed={domain === item}
            onClick={() => setDomain(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {stacks.map((item) => (
          <button
            key={item}
            type="button"
            className="chip"
            aria-pressed={stack === item}
            onClick={() => setStack(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className="mt-6 grid">
        {visible.map((doc) => (
          <li key={doc.slug} className="border-t border-line py-4">
            <Link
              href={`/read/${doc.slug}`}
              className="text-ink no-underline"
              aria-current={current === doc.slug ? 'page' : undefined}
            >
              <span className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
                {doc.rfc} · {doc.status} · {doc.period}
              </span>
              <span className="mt-1 block font-display text-2xl tracking-tight">{doc.title}</span>
            </Link>
            <p className="mt-2 max-w-[65ch] text-sm text-muted">{doc.summary}</p>
          </li>
        ))}
      </ul>
      {visible.length === 0 ? (
        <p className="mt-4 text-sm text-muted">No notes match those filters.</p>
      ) : null}
    </div>
  )
}

export function DocIndex({ docs, current }: { docs: LibraryDoc[]; current: string }) {
  return (
    <nav aria-label="RFC index">
      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">RFC index</p>
      <ul className="mt-3 grid gap-2">
        {docs.map((doc) => (
          <li key={doc.slug}>
            <Link
              href={`/read/${doc.slug}`}
              aria-current={current === doc.slug ? 'page' : undefined}
              className={`block px-2 py-2 text-sm no-underline ${
                current === doc.slug ? 'bg-sheet text-ink' : 'text-muted'
              }`}
            >
              <span className="block font-medium text-ink">
                {doc.rfc} · {doc.title}
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase">
                {doc.status} · {doc.domain}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
