'use client'

import { useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { suggestions } from '@/lib/site'

type Passage = { id: string; label: string; href: string; text: string; score: number }
type Trace = { step: string; detail: string }
type Mode = 'passages' | 'generated' | 'refused'

type ResponseBody = {
  ok?: boolean
  mode?: Mode
  answer?: string
  passages?: Passage[]
  trace?: Trace[]
  error?: string
}

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

declare global {
  interface Window {
    turnstile?: { getResponse: (widgetId?: string) => string | undefined }
  }
}

export function AskBox({
  showTrace = false,
  heading = 'ask',
}: {
  showTrace?: boolean
  heading?: string
}) {
  const [question, setQuestion] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [body, setBody] = useState<ResponseBody | null>(null)

  async function ask(next = question) {
    const trimmed = next.trim()
    setQuestion(trimmed)
    setError('')
    setBody(null)
    if (trimmed.length < 3) {
      setError('Ask a longer question.')
      return
    }
    setPending(true)
    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          turnstileToken: window.turnstile?.getResponse() || undefined,
          leave_blank: '',
        }),
      })
      const data = (await response.json()) as ResponseBody
      if (!response.ok || !data.ok) {
        setError(data.error || 'The question could not be answered.')
        return
      }
      setBody(data)
    } catch {
      setError('The question could not be answered.')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={showTrace ? 'grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]' : 'grid gap-6'}>
      <div>
        <form
          className="relative"
          onSubmit={(event) => {
            event.preventDefault()
            void ask()
          }}
        >
          <label htmlFor={heading} className="sr-only">
            Question
          </label>
          <input
            id={heading}
            value={question}
            maxLength={400}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="What did Vinoth build at Agilisium, and at what level?"
            className="w-full border border-ink bg-sheet px-4 py-4 pr-28 text-ink"
          />
          <button
            type="submit"
            className="btn btn-primary absolute top-2 right-2"
            disabled={pending}
          >
            {pending ? 'Asking' : 'Ask'}
          </button>
          <div className="hp" aria-hidden="true">
            <label htmlFor={`${heading}-blank`}>Leave blank</label>
            <input id={`${heading}-blank`} tabIndex={-1} autoComplete="off" />
          </div>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button key={item} type="button" className="chip" onClick={() => void ask(item)}>
              {item}
            </button>
          ))}
        </div>
        {turnstileSiteKey ? (
          <>
            <Script
              src="https://challenges.cloudflare.com/turnstile/v0/api.js"
              strategy="lazyOnload"
            />
            <div className="cf-turnstile mt-3" data-sitekey={turnstileSiteKey} />
          </>
        ) : null}
        {error ? (
          <p role="alert" className="mt-4 text-sm text-signal-text">
            {error}
          </p>
        ) : null}
        {body ? <Answer body={body} /> : null}
      </div>
      {showTrace ? <TracePanel trace={body?.trace ?? []} passages={body?.passages ?? []} /> : null}
    </div>
  )
}

function Answer({ body }: { body: ResponseBody }) {
  if (body.mode === 'refused') {
    return (
      <div className="mt-5 border border-line bg-sheet p-4" role="status">
        <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Refused</p>
        <p className="mt-2 text-ink">{body.answer}</p>
      </div>
    )
  }

  if (body.mode === 'generated' && body.answer) {
    return (
      <div className="mt-5 border border-line bg-sheet p-4" role="status">
        <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          Answer · grounded in {body.passages?.length ?? 0} sources
        </p>
        <p className="mt-2 whitespace-pre-wrap text-ink">{body.answer}</p>
        <CitationList passages={body.passages ?? []} />
      </div>
    )
  }

  return (
    <div className="mt-5 border border-line bg-sheet p-4" role="status">
      <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
        Passages · no generation
      </p>
      <p className="mt-2 text-sm text-muted">
        No model key is configured, or the answer budget is used. These are the matching notes.
        Nothing was written by a model.
      </p>
      <ul className="mt-4 grid gap-3">
        {(body.passages ?? []).map((passage, index) => (
          <li key={passage.id} className="border-t border-line pt-3">
            <Link href={passage.href} className="text-signal-text underline underline-offset-4">
              [{index + 1}] {passage.label}
            </Link>
            <p className="mt-1 text-sm text-ink">{passage.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CitationList({ passages }: { passages: Passage[] }) {
  if (passages.length === 0) return null
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {passages.map((passage, index) => (
        <li key={passage.id}>
          <Link href={passage.href} className="chip">
            [{index + 1}] {passage.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function TracePanel({ trace, passages }: { trace: Trace[]; passages: Passage[] }) {
  return (
    <aside className="border border-ink bg-ink p-4 text-paper" aria-label="Retrieval trace">
      <p className="font-mono text-[11px] tracking-[0.16em] uppercase">Retrieval trace</p>
      <ol className="mt-4 grid gap-3">
        {trace.length === 0 ? (
          <li className="text-sm text-[#c5ceda]">
            Ask a question to see the query and the passages.
          </li>
        ) : (
          trace.map((item, index) => (
            <li key={`${item.step}-${index}`}>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#f0a48c] uppercase">
                {index + 1} · {item.step}
              </p>
              <p className="mt-1 text-sm break-words">{item.detail}</p>
            </li>
          ))
        )}
      </ol>
      {passages.length > 0 ? (
        <ul className="mt-4 grid gap-2">
          {passages.map((passage) => (
            <li key={passage.id} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-mono text-[11px]">{passage.id}</span>
              <span className="tabular-nums">{passage.score.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-6 text-xs text-[#c5ceda]">
        No key or quota hit returns the same sources, with no generated sentence. Rate-limited. No
        personal data is stored.
      </p>
    </aside>
  )
}
