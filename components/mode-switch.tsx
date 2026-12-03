'use client'

import { setColorMode, useThemeState } from '@/components/theme-state'
import { themes } from '@/lib/themes'

export function CompactModeButton() {
  const state = useThemeState()
  const next = state.mode === 'dark' ? 'light' : 'dark'
  return (
    <button type="button" className="btn" onClick={() => setColorMode(next)}>
      <span className="sr-only">Switch to </span>
      <span className="when-light">
        {themes.map((theme) => (
          <span key={theme.id} className="mode-label" data-for-theme={theme.id}>
            {theme.dark}
          </span>
        ))}
      </span>
      <span className="when-dark">
        {themes.map((theme) => (
          <span key={theme.id} className="mode-label" data-for-theme={theme.id}>
            {theme.light}
          </span>
        ))}
      </span>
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
        {themes.map((theme) => (
          <span key={theme.id} className="mode-label" data-for-theme={theme.id}>
            {theme.light}
          </span>
        ))}
      </button>
      <button
        type="button"
        aria-pressed={state.source === 'choice' && state.mode === 'dark'}
        onClick={() => setColorMode('dark')}
      >
        {themes.map((theme) => (
          <span key={theme.id} className="mode-label" data-for-theme={theme.id}>
            {theme.dark}
          </span>
        ))}
      </button>
    </div>
  )
}
