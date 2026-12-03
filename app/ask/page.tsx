import type { Metadata } from 'next'
import Script from 'next/script'
import { AskBox } from '@/components/ask-box'

export const metadata: Metadata = {
  title: 'Ask',
  description:
    'Ask questions about Vinoth Periyasamy. Answers come only from the notes on this site, with the passages shown.',
  alternates: { canonical: '/ask' },
}

export default function AskPage() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 py-8 sm:px-6">
      {siteKey ? (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
      ) : null}
      <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
        Ask my portfolio · answers only from my own writing
      </p>
      <h1 className="mt-2 font-display text-5xl tracking-tight text-ink">
        Don’t scroll for it. Ask.
      </h1>
      <p className="mt-3 max-w-[62ch] text-muted">
        A React and Node.js engineer since 2018. This assistant answers from the design notes, the
        experience record, and the freelance sheet. It shows the passages it used.
      </p>
      <div className="mt-6">
        <AskBox showTrace heading="ask-page" />
      </div>
    </div>
  )
}
