import { afterEach, describe, expect, it } from 'vitest'
import { buildCorpus } from '@/lib/ask/corpus'
import { handleAsk } from '@/lib/ask/handler'
import { resetAskGuards } from '@/lib/ask/guard'
import { search, shouldRefuse } from '@/lib/ask/search'
import { matchJob } from '@/lib/ask/match'

const corpus = buildCorpus()

function request(question: string, ip = '203.0.113.20') {
  return new Request('http://localhost/api/ask', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    body: JSON.stringify({ question, leave_blank: '' }),
  })
}

describe('search', () => {
  it('ranks the Agilisium note first for an Agilisium question', () => {
    const hits = search('What did Vinoth build at Agilisium, and at what level?', corpus, 4)
    expect(hits[0]?.chunk.id.toLowerCase()).toContain('agilisium')
    expect(shouldRefuse('What did Vinoth build at Agilisium, and at what level?', hits)).toBe(false)
  })

  it('refuses a question the notes do not cover', () => {
    const query = 'weather forecast in tokyo tomorrow'
    const hits = search(query, corpus, 4)
    expect(shouldRefuse(query, hits)).toBe(true)
  })
})

describe('handleAsk', () => {
  afterEach(() => {
    resetAskGuards()
    delete process.env.AI_API_KEY
    delete process.env.TURNSTILE_SECRET_KEY
  })

  it('returns cited passages and does not generate when no key is set', async () => {
    const result = await handleAsk(request('Walk me through Adobe IDB'))
    expect(result.status).toBe(200)
    expect(result.body.mode).toBe('passages')
    expect(result.body.answer).toBeUndefined()
    expect(result.body.passages?.[0]?.href).toContain('adobe')
    expect(result.body.trace?.some((step) => step.step === 'retrieve')).toBe(true)
  })

  it('refuses out-of-scope questions', async () => {
    const result = await handleAsk(request('What is the weather in Tokyo tomorrow?'))
    expect(result.status).toBe(200)
    expect(result.body.mode).toBe('refused')
    expect(result.body.answer).toBe('That is not in my notes.')
    expect(result.body.passages).toEqual([])
  })

  it('rejects a question that is too long', async () => {
    const result = await handleAsk(request('a'.repeat(401), '203.0.113.21'))
    expect(result.status).toBe(400)
  })
})

describe('matchJob', () => {
  it('matches skills that appear in the description', () => {
    const result = matchJob(
      'We need React and AWS experience',
      ['React', 'Angular', 'AWS (Certified)'],
      [
        {
          title: 'Retrieval for a React product on AWS',
          href: '/read/agilisium-retrieval',
          stack: ['AWS', 'RAG'],
        },
      ],
    )
    expect(result.skills).toContain('React')
    expect(result.skills).toContain('AWS (Certified)')
    expect(result.skills).not.toContain('Angular')
    expect(result.docs).toHaveLength(1)
  })
})
