import Link from 'next/link'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-10 border-t border-line bg-paper">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center gap-x-4 gap-y-3 px-4 py-6 text-sm sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">
          {year} · Vinoth Periyasamy
        </p>
        <a className="text-signal-text underline underline-offset-4" href={`mailto:${EMAIL}`}>
          Email
        </a>
        <a
          className="text-signal-text underline underline-offset-4"
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          className="text-signal-text underline underline-offset-4"
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a className="text-signal-text underline underline-offset-4" href="/resume.pdf">
          Résumé
        </a>
        <Link className="text-signal-text underline underline-offset-4" href="/privacy">
          Privacy
        </Link>
        <Link className="text-signal-text underline underline-offset-4" href="/terms">
          Terms
        </Link>
        <p className="text-xs text-muted">
          The résumé file is a placeholder. Replace public/resume.pdf.
        </p>
      </div>
    </footer>
  )
}
