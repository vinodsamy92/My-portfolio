import { createRateLimiter } from '@/lib/rate-limit'

export const askRateLimit = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 8 })

type Store = 'memory' | 'upstash' | 'kv'

function storeConfig(): { url: string; token: string; name: Exclude<Store, 'memory'> } | null {
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN
  if (upstashUrl && upstashToken) return { url: upstashUrl, token: upstashToken, name: 'upstash' }
  const kvUrl = process.env.KV_REST_API_URL
  const kvToken = process.env.KV_REST_API_TOKEN
  if (kvUrl && kvToken) return { url: kvUrl, token: kvToken, name: 'kv' }
  return null
}

async function command(config: { url: string; token: string }, body: unknown) {
  const response = await fetch(config.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) return null
  const data = (await response.json()) as { result?: unknown }
  return data.result ?? null
}

const memoryCounts = new Map<string, { count: number; reset: number }>()

export async function durableRateLimit(key: string): Promise<{ ok: boolean; store: Store }> {
  const config = storeConfig()
  if (config) {
    try {
      const result = await command(config, [
        ['INCR', `ask:rate:${key}`],
        ['EXPIRE', `ask:rate:${key}`, 600, 'NX'],
      ])
      const count = Array.isArray(result) ? Number(result[0]) : Number.NaN
      if (Number.isFinite(count)) return { ok: count <= 8, store: config.name }
    } catch (error) {
      console.error('Durable rate limit failed, using memory', error)
    }
  }
  const now = Date.now()
  const entry = memoryCounts.get(key)
  if (!entry || now > entry.reset) {
    memoryCounts.set(key, { count: 1, reset: now + 10 * 60 * 1000 })
    return { ok: true, store: 'memory' }
  }
  entry.count += 1
  return { ok: entry.count <= 8, store: 'memory' }
}

const memoryBudget = new Map<string, number>()

export async function withinBudget(): Promise<{ ok: boolean; store: Store }> {
  const cap = Number(process.env.ASK_MONTHLY_BUDGET ?? '200')
  const limit = Number.isFinite(cap) && cap > 0 ? cap : 200
  const month = new Date().toISOString().slice(0, 7)
  const budgetKey = `ask:budget:${month}`
  const config = storeConfig()
  if (config) {
    try {
      const result = await command(config, ['INCR', budgetKey])
      const count = Number(result)
      if (Number.isFinite(count)) {
        if (count === 1) await command(config, ['EXPIRE', budgetKey, 60 * 60 * 24 * 40])
        return { ok: count <= limit, store: config.name }
      }
    } catch (error) {
      console.error('Budget counter failed, using memory', error)
    }
  }
  const next = (memoryBudget.get(month) ?? 0) + 1
  memoryBudget.set(month, next)
  return { ok: next <= limit, store: 'memory' }
}

export function resetAskGuards() {
  memoryCounts.clear()
  memoryBudget.clear()
  askRateLimit.reset()
}
