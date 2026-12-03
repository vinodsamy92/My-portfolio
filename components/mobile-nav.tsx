'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { navItems } from '@/lib/site'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        Menu
      </button>
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[70] flex flex-col bg-paper px-5 py-6"
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Menu</p>
            <button ref={closeRef} type="button" className="btn" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <nav className="mt-8" aria-label="Primary">
            <ul className="grid">
              {navItems.map((item) => (
                <li key={item.href} className="border-t border-line">
                  <a
                    href={item.href}
                    className="flex min-h-12 items-center py-3 font-display text-3xl tracking-tight text-ink no-underline"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  )
}
