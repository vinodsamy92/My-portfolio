'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ModeSwitch } from '@/components/mode-switch'
import { navItems } from '@/lib/site'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key !== 'Tab') return
      const panel = document.getElementById(panelId)
      if (!panel) return
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>('a, button')).filter(
        (node) => !node.hasAttribute('disabled'),
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (!open && previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open, panelId])

  return (
    <div className="xl:hidden">
      <button
        type="button"
        className="btn"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        Index
      </button>
      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site index"
          className="fixed inset-0 z-[70] flex flex-col bg-paper px-5 py-6"
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">Index</p>
            <button ref={closeRef} type="button" className="btn" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <div className="mt-8 md:hidden">
            <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
              Color mode
            </p>
            <ModeSwitch />
          </div>
          <nav className="mt-8" aria-label="Primary">
            <ul className="grid gap-2">
              {navItems.map((item) => (
                <li key={item.href} className="border-t border-line">
                  <a
                    href={item.href}
                    className="flex min-h-12 items-baseline gap-4 py-3 text-ink no-underline"
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-mono text-xs tracking-[0.16em] text-muted">
                      {item.number}
                    </span>
                    <span className="font-display text-3xl tracking-tight">{item.label}</span>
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
