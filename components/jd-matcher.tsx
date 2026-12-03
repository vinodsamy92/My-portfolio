'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { matchJob, type JobDoc } from '@/lib/ask/match'

export function JdMatcher({ skills, docs }: { skills: string[]; docs: JobDoc[] }) {
  const [text, setText] = useState('')
  const result = useMemo(() => matchJob(text, skills, docs), [text, skills, docs])

  return (
    <div className="border border-line bg-sheet p-4">
      <label htmlFor="jd" className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
        Paste a job description
      </label>
      <p className="mt-1 text-sm text-muted">
        A local word match against the skills and notes on this site. No model, no upload.
      </p>
      <textarea
        id="jd"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="mt-3 min-h-36 w-full border border-line bg-paper p-3 text-ink"
      />
      {text.trim().length > 0 ? (
        <div className="mt-4">
          <p className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            Skills named in both
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {result.skills.length === 0 ? (
              <li className="text-sm text-muted">No skill tokens overlap.</li>
            ) : (
              result.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))
            )}
          </ul>
          <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">Notes</p>
          <ul className="mt-2 grid gap-2">
            {result.docs.length === 0 ? (
              <li className="text-sm text-muted">No design note shares those words.</li>
            ) : (
              result.docs.map((doc) => (
                <li key={doc.href}>
                  <Link href={doc.href} className="text-signal-text underline underline-offset-4">
                    {doc.title}
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
