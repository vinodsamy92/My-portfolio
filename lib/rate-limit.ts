type Bucket = { count: number; reset: number }

export type RateLimitResult = { ok: true; remaining: number } | { ok: false; retryAt: number }

export function createRateLimiter(options: { windowMs: number; max: number; now?: () => number }) {
  const hits = new Map<string, Bucket>()
  const now = options.now ?? (() => Date.now())

  return {
    check(key: string): RateLimitResult {
      const time = now()
      const entry = hits.get(key)
      if (!entry || time > entry.reset) {
        hits.set(key, { count: 1, reset: time + options.windowMs })
        return { ok: true, remaining: options.max - 1 }
      }
      if (entry.count >= options.max) {
        return { ok: false, retryAt: entry.reset }
      }
      entry.count += 1
      return { ok: true, remaining: options.max - entry.count }
    },
    reset() {
      hits.clear()
    },
  }
}

/** 5 messages per 10 minutes per key. In-memory, so each server instance counts on its own. */
export const contactRateLimit = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 5,
})
