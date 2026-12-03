export type SearchChunk = {
  id: string
  href: string
  label: string
  title: string
  text: string
}

export type SearchHit = {
  chunk: SearchChunk
  score: number
}

const STOP = new Set([
  'a',
  'an',
  'the',
  'and',
  'or',
  'of',
  'to',
  'in',
  'on',
  'for',
  'with',
  'at',
  'by',
  'from',
  'is',
  'are',
  'was',
  'were',
  'be',
  'what',
  'which',
  'who',
  'how',
  'did',
  'does',
  'do',
  'has',
  'have',
  'he',
  'his',
  'him',
  'her',
  'she',
  'me',
  'my',
  'you',
  'your',
  'it',
  'its',
  'this',
  'that',
  'about',
  'into',
  'through',
  'show',
  'walk',
])

export function tokenize(value: string): string[] {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9.+#\s-]/g, ' ')
    .split(/[^a-z0-9.+#]+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 1 && !STOP.has(token))
}

function termFrequency(tokens: string[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const token of tokens) counts.set(token, (counts.get(token) ?? 0) + 1)
  return counts
}

/**
 * BM25 over a fixed corpus. k1 and b are the standard Okapi settings.
 * A hit with no shared token scores 0.
 */
export function search(query: string, chunks: SearchChunk[], limit = 4): SearchHit[] {
  const queryTokens = [...new Set(tokenize(query))]
  if (queryTokens.length === 0 || chunks.length === 0) return []

  const docs = chunks.map((chunk) => tokenize(`${chunk.title} ${chunk.label} ${chunk.text}`))
  const average = docs.reduce((sum, tokens) => sum + tokens.length, 0) / docs.length || 1
  const documentFrequency = new Map<string, number>()
  for (const tokens of docs) {
    for (const token of new Set(tokens)) {
      documentFrequency.set(token, (documentFrequency.get(token) ?? 0) + 1)
    }
  }

  const k1 = 1.2
  const b = 0.75
  const total = chunks.length
  const hits: SearchHit[] = []

  chunks.forEach((chunk, index) => {
    const tokens = docs[index] ?? []
    const frequencies = termFrequency(tokens)
    let score = 0
    for (const term of queryTokens) {
      const freq = frequencies.get(term) ?? 0
      if (freq === 0) continue
      const df = documentFrequency.get(term) ?? 0
      const idf = Math.log(1 + (total - df + 0.5) / (df + 0.5))
      const norm = freq * (k1 + 1)
      const denom = freq + k1 * (1 - b + b * (tokens.length / average))
      score += idf * (norm / denom)
    }
    if (score > 0) hits.push({ chunk, score })
  })

  hits.sort((a, b) => b.score - a.score || a.chunk.id.localeCompare(b.chunk.id))
  return hits.slice(0, limit)
}

/** Refuse when the question shares no token with the best passage. */
export function shouldRefuse(query: string, hits: SearchHit[]): boolean {
  const queryTokens = new Set(tokenize(query))
  if (queryTokens.size === 0) return true
  const top = hits[0]
  if (!top) return true
  const haystack = new Set(tokenize(`${top.chunk.title} ${top.chunk.label} ${top.chunk.text}`))
  for (const token of queryTokens) {
    if (haystack.has(token)) return false
  }
  return true
}
