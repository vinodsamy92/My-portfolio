import { describe, expect, it } from 'vitest'
import { createRateLimiter } from '@/lib/rate-limit'

describe('createRateLimiter', () => {
  it('allows a burst up to the max and then blocks until the window moves', () => {
    let now = 1_000
    const limiter = createRateLimiter({ windowMs: 100, max: 2, now: () => now })

    expect(limiter.check('a').ok).toBe(true)
    expect(limiter.check('a').ok).toBe(true)
    const blocked = limiter.check('a')
    expect(blocked.ok).toBe(false)

    now = 1_101
    expect(limiter.check('a').ok).toBe(true)
  })

  it('counts keys separately', () => {
    const limiter = createRateLimiter({ windowMs: 1000, max: 1, now: () => 0 })
    expect(limiter.check('one').ok).toBe(true)
    expect(limiter.check('two').ok).toBe(true)
    expect(limiter.check('one').ok).toBe(false)
  })
})
