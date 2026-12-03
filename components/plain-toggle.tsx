'use client'

import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void) {
  window.addEventListener('vp-plain', callback)
  return () => window.removeEventListener('vp-plain', callback)
}

function snapshot() {
  return document.documentElement.dataset.plain === 'true'
}

function serverSnapshot() {
  return false
}

export function PlainToggle() {
  const plain = useSyncExternalStore(subscribe, snapshot, serverSnapshot)

  return (
    <button
      type="button"
      className="btn"
      aria-pressed={plain}
      onClick={() => {
        const root = document.documentElement
        const next = root.dataset.plain === 'true' ? '0' : '1'
        if (next === '1') root.dataset.plain = 'true'
        else root.removeAttribute('data-plain')
        try {
          localStorage.setItem('vp-plain', next)
        } catch {
          /* ignore */
        }
        window.dispatchEvent(new Event('vp-plain'))
      }}
    >
      Plain view
    </button>
  )
}
