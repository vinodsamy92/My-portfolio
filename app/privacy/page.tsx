import type { Metadata } from 'next'
import Link from 'next/link'
import { EMAIL, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How this portfolio handles a message you send.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <article className="border border-line bg-sheet px-6 py-10 sm:px-10">
      <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Privacy</p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink">What this site keeps.</h1>
      <div className="prose mt-6">
        <p>
          {SITE_URL} is a personal portfolio. It does not run advertising or a third-party analytics
          product.
        </p>
        <p>
          If you use the contact form, the name, email, subject, and message are sent to Vinoth
          Periyasamy at {EMAIL} through Resend, when that service is configured. The message is used
          to reply to you. It is not sold.
        </p>
        <p>
          A hidden field is checked so automated posts can be dropped. If Cloudflare Turnstile keys
          are configured, the form also asks Cloudflare to score the submission. If those keys are
          empty, Turnstile is not loaded.
        </p>
        <p>
          The color mode and the theme preview are stored in localStorage on your machine. That
          choice does not leave the browser.
        </p>
        <p>To ask for a message to be deleted, email {EMAIL}.</p>
        <p>
          <Link href="/">Back to the cover sheet</Link>
        </p>
      </div>
    </article>
  )
}
