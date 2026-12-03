'use client'

import { setColorMode, useThemeState } from '@/components/theme-state'

export function CompactModeButton() {
  const state = useThemeState()
  const next = state.mode === 'dark' ? 'light' : 'dark'
  return (
    <button type="button" className="btn" onClick={() => setColorMode(next)}>
      <span className="sr-only">Switch to </span>
      <span className="when-light">Midnight ink</span>
      <span className="when-dark">Paper</span>
    </button>
  )
}

export function ModeSwitch() {
  const state = useThemeState()

  return (
    <div className="segment" role="group" aria-label="Color mode">
      <button
        type="button"
        aria-pressed={state.source === 'system'}
        onClick={() => setColorMode('system')}
      >
        System
      </button>
      <button
        type="button"
        aria-pressed={state.source === 'choice' && state.mode === 'light'}
        onClick={() => setColorMode('light')}
      >
        Paper
      </button>
      <button
        type="button"
        aria-pressed={state.source === 'choice' && state.mode === 'dark'}
        onClick={() => setColorMode('dark')}
      >
        Midnight ink
      </button>
    </div>
  )
}
