import Link from 'next/link'
import { MobileNav } from '@/components/mobile-nav'
import { CompactModeButton, ModeSwitch } from '@/components/mode-switch'
import { navItems } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex min-h-16 w-full max-w-[1120px] items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-ink no-underline">
          <span className="sr-only">Vinoth Periyasamy</span>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center border border-ink font-display text-lg leading-none text-signal-text"
          >
            V
          </span>
          <span
            aria-hidden="true"
            className="hidden font-mono text-[11px] tracking-[0.18em] uppercase sm:inline"
          >
            Periyasamy
          </span>
        </Link>
        <nav className="hidden xl:block" aria-label="Primary">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center gap-2 px-2 text-ink no-underline"
                >
                  <span className="font-mono text-[10px] tracking-[0.14em] text-muted">
                    {item.number}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="md:hidden">
            <CompactModeButton />
          </div>
          <div className="hidden md:block">
            <ModeSwitch />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
