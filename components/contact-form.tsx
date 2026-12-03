'use client'

import Script from 'next/script'
import { useState } from 'react'
import { contactSchema, type ContactFieldErrors } from '@/lib/contact-schema'
import { EMAIL } from '@/lib/site'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

declare global {
  interface Window {
    turnstile?: {
      getResponse: (widgetId?: string) => string | undefined
    }
  }
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [formError, setFormError] = useState('')
  const [fields, setFields] = useState<ContactFieldErrors>({})

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('subject') ?? ''),
      message: String(data.get('message') ?? ''),
      leave_blank: String(data.get('leave_blank') ?? ''),
      turnstileToken: window.turnstile?.getResponse() || undefined,
    }

    const parsed = contactSchema.safeParse(payload)
    if (!parsed.success) {
      const next: ContactFieldErrors = {}
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]
        if (typeof key === 'string' && !(key in next)) {
          next[key as keyof ContactFieldErrors] = issue.message
        }
      }
      setFields(next)
      setStatus('error')
      setFormError('Check the highlighted fields.')
      return
    }

    setFields({})
    setStatus('submitting')
    setFormError('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      const body = (await response.json()) as {
        ok?: boolean
        error?: string
        fields?: ContactFieldErrors
      }
      if (!response.ok || !body.ok) {
        setStatus('error')
        setFormError(body.error || 'The message could not be sent.')
        setFields(body.fields ?? {})
        return
      }
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
      setFormError('The message could not be sent. Email directly instead.')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="border border-line bg-paper px-4 py-6">
        <p className="font-display text-2xl tracking-tight text-ink">Message received.</p>
        <p className="mt-2 text-sm text-muted">I will reply to the address you gave.</p>
        <button type="button" className="btn mt-5" onClick={() => setStatus('idle')}>
          Write another
        </button>
      </div>
    )
  }

  return (
    <form className="relative grid gap-4" onSubmit={onSubmit} noValidate>
      <div className="hp" aria-hidden="true">
        <label htmlFor="leave_blank">Leave this field blank</label>
        <input id="leave_blank" name="leave_blank" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={fields.name ? true : undefined}
            aria-describedby={fields.name ? 'name-error' : undefined}
          />
          {fields.name ? (
            <p id="name-error" className="field-error">
              {fields.name}
            </p>
          ) : null}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={fields.email ? true : undefined}
            aria-describedby={fields.email ? 'email-error' : undefined}
          />
          {fields.email ? (
            <p id="email-error" className="field-error">
              {fields.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="field">
        <label htmlFor="subject">Subject</label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          aria-invalid={fields.subject ? true : undefined}
          aria-describedby={fields.subject ? 'subject-error' : undefined}
        />
        {fields.subject ? (
          <p id="subject-error" className="field-error">
            {fields.subject}
          </p>
        ) : null}
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          aria-invalid={fields.message ? true : undefined}
          aria-describedby={fields.message ? 'message-error' : undefined}
        />
        {fields.message ? (
          <p id="message-error" className="field-error">
            {fields.message}
          </p>
        ) : null}
      </div>

      {turnstileSiteKey ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />
          <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
        </>
      ) : null}

      {formError ? (
        <p role="alert" className="text-sm text-signal-text">
          {formError}{' '}
          <a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>
            Email {EMAIL}
          </a>
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending' : 'Send message'}
        </button>
        <a
          className="text-sm text-signal-text underline underline-offset-4"
          href={`mailto:${EMAIL}`}
        >
          Or email {EMAIL}
        </a>
      </div>
    </form>
  )
}
