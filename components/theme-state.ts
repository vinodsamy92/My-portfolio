'use client'

import { useSyncExternalStore } from 'react'
import { isThemeId, type ThemeId } from '@/lib/themes'

type Mode = 'light' | 'dark'
type Source = 'system' | 'choice'

export type ThemeSnapshot = {
  theme: ThemeId
  mode: Mode
  source: Source
}

const SERVER_SNAPSHOT: ThemeSnapshot = {
  theme: 'drafting',
  mode: 'light',
  source: 'system',
}

let cacheKey = ''
let cacheValue: ThemeSnapshot = SERVER_SNAPSHOT

function readSnapshot(): ThemeSnapshot {
  const themeAttr = document.documentElement.dataset.theme
  const theme: ThemeId = isThemeId(themeAttr) ? themeAttr : 'drafting'
  const mode: Mode = document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light'
  let source: Source = 'system'
  try {
    const stored = localStorage.getItem('vp-mode')
    source = stored === 'light' || stored === 'dark' ? 'choice' : 'system'
  } catch {
    source = 'system'
  }
  return { theme, mode, source }
}

function getSnapshot(): ThemeSnapshot {
  const next = readSnapshot()
  const key = `${next.theme}|${next.mode}|${next.source}`
  if (key === cacheKey) return cacheValue
  cacheKey = key
  cacheValue = next
  return next
}

function getServerSnapshot(): ThemeSnapshot {
  return SERVER_SNAPSHOT
}

function subscribe(callback: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)')
  const onMedia = () => {
    try {
      const stored = localStorage.getItem('vp-mode')
      if (stored !== 'light' && stored !== 'dark') {
        const next = media.matches ? 'dark' : 'light'
        document.documentElement.dataset.mode = next
        document.documentElement.style.colorScheme = next
      }
    } catch {
      /* storage unavailable */
    }
    callback()
  }
  const onTheme = () => callback()
  media.addEventListener('change', onMedia)
  window.addEventListener('vp-theme', onTheme)
  return () => {
    media.removeEventListener('change', onMedia)
    window.removeEventListener('vp-theme', onTheme)
  }
}

export function useThemeState(): ThemeSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

function emit() {
  cacheKey = ''
  window.dispatchEvent(new Event('vp-theme'))
}

export function setColorMode(next: Mode | 'system') {
  const root = document.documentElement
  if (next === 'system') {
    try {
      localStorage.removeItem('vp-mode')
    } catch {
      /* ignore */
    }
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    root.dataset.mode = system
    root.style.colorScheme = system
  } else {
    try {
      localStorage.setItem('vp-mode', next)
    } catch {
      /* ignore */
    }
    root.dataset.mode = next
    root.style.colorScheme = next
  }
  emit()
}

export function setTheme(next: ThemeId) {
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem('vp-theme', next)
  } catch {
    /* ignore */
  }
  const url = new URL(window.location.href)
  url.searchParams.set('theme', next)
  window.history.replaceState(null, '', url)
  emit()
}
