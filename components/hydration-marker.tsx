'use client'

import { useEffect } from 'react'

/** Marks the document after hydration so tests can wait for client handlers. */
export function HydrationMarker() {
  useEffect(() => {
    document.documentElement.dataset.hydrated = 'true'
  }, [])
  return null
}
