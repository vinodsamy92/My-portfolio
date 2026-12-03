'use client'

import { setTheme, useThemeState } from '@/components/theme-state'
import { themes } from '@/lib/themes'

export function ThemeSwitcher() {
  const state = useThemeState()

  return (
    <div className="segment" role="group" aria-label="Theme preview">
      {themes.map((theme) => (
        <button
          key={theme.id}
          type="button"
          aria-pressed={state.theme === theme.id}
          onClick={() => setTheme(theme.id)}
        >
          {theme.name}
        </button>
      ))}
    </div>
  )
}
