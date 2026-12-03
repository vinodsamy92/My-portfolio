import Link from 'next/link'
import { ThemeSwitcher } from '@/components/theme-switcher'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-8 border-t border-line bg-paper">
      <div className="mx-auto grid w-full max-w-[1120px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            Sheet set preview
          </p>
          <div className="mt-3">
            <ThemeSwitcher />
          </div>
          <p className="mt-3 max-w-[62ch] text-sm text-muted">
            Drafting Table is the default. Field Ledger and Signal Bench are alternates for review.
            Add <span className="font-mono text-ink">?theme=ledger</span> or{' '}
            <span className="font-mono text-ink">?theme=bench</span> to any URL. The choice is saved
            in this browser.
          </p>
        </div>
        <div className="grid content-start gap-3 text-sm">
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted uppercase">
            {year} · Vinoth Periyasamy
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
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
          </div>
          <p className="max-w-[36ch] text-xs text-muted">
            The résumé file is a placeholder slot. Replace public/resume.pdf before launch.
          </p>
        </div>
      </div>
    </footer>
  )
}
