import Link from 'next/link'
import { CompactModeButton, ModeSwitch } from '@/components/mode-switch'
import { MobileNav } from '@/components/mobile-nav'
import { PlainToggle } from '@/components/plain-toggle'
import { navItems } from '@/lib/site'

export function SiteHeader({ years }: { years: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex min-h-16 w-full max-w-[1180px] items-center gap-4 px-4 sm:px-6">
        <Link href="/" className="min-w-0 text-ink no-underline">
          <span className="block font-display text-lg leading-none tracking-tight">
            Vinoth Periyasamy
          </span>
          <span className="mt-1 hidden font-mono text-[10px] tracking-[0.08em] text-muted uppercase sm:block">
            Senior Software Engineer · {years}
          </span>
        </Link>
        <nav className="ml-auto hidden lg:block" aria-label="Primary">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-2 font-mono text-[11px] tracking-[0.12em] text-ink uppercase no-underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a className="btn hidden sm:inline-flex" href="/resume.pdf">
            Résumé
          </a>
          <PlainToggle />
          <a className="btn btn-ink" href="/build#contact">
            Contact
          </a>
          <div className="hidden xl:block">
            <ModeSwitch />
          </div>
          <div className="xl:hidden">
            <CompactModeButton />
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
