import { z } from 'zod'
import { buildCorpus } from '@/lib/ask/corpus'
import { durableRateLimit } from '@/lib/ask/guard'
import { search, shouldRefuse, type SearchHit } from '@/lib/ask/search'
import { clientKey, verifyTurnstile } from '@/lib/turnstile'

const askSchema = z.object({
  question: z
    .string()
    .trim()
    .min(3, 'Ask a longer question.')
    .max(400, 'Keep the question under 400 characters.'),
  turnstileToken: z.string().max(2048).optional(),
  leave_blank: z.string().max(200).optional().default(''),
})

export type AskPassage = {
  id: string
  label: string
  href: string
  text: string
  score: number
}

export type AskTrace = { step: string; detail: string }

export type AskResult = {
  status: number
  body: {
    ok: boolean
    mode?: 'passages' | 'generated' | 'refused'
    answer?: string
    passages?: AskPassage[]
    trace?: AskTrace[]
    error?: string
    code?: 'invalid' | 'rate_limited' | 'turnstile' | 'refused'
  }
}

const corpus = buildCorpus()

function passagesFrom(hits: SearchHit[]): AskPassage[] {
  return hits.map((hit) => ({
    id: hit.chunk.id,
    label: hit.chunk.label,
    href: hit.chunk.href,
    text: hit.chunk.text.slice(0, 700),
    score: Number(hit.score.toFixed(2)),
  }))
}

async function generate(question: string, passages: AskPassage[]): Promise<string | null> {
  const key = process.env.AI_API_KEY
  if (!key) return null
  const base = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
  const model = process.env.AI_MODEL || 'gpt-4o-mini'
  const numbered = passages
    .map((passage, index) => `[${index + 1}] ${passage.label}\n${passage.text}`)
    .join('\n\n')
  const response = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      temperature: 0.1,
      messages: [
        {
          role: 'system',
          content:
            'Answer only from the numbered passages. Cite them as [1] or [2]. If they do not contain the answer, reply exactly: That is not in my notes. Do not add employers, dates, metrics, or decisions that are not in the passages.',
        },
        { role: 'user', content: `Question: ${question}\n\nPassages:\n${numbered}` },
      ],
    }),
  })
  if (!response.ok) {
    console.error('Ask model request failed', response.status)
    return null
  }
  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[]
  }
  const text = data.choices?.[0]?.message?.content?.trim()
  return text || null
}

export async function handleAsk(request: Request): Promise<AskResult> {
  const limit = await durableRateLimit(clientKey(request))
  if (!limit.ok) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'rate_limited',
        error: 'Too many questions from this network. Try again in a few minutes.',
      },
    }
  }

  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return {
      status: 400,
      body: { ok: false, code: 'invalid', error: 'The request was not valid JSON.' },
    }
  }

  const parsed = askSchema.safeParse(payload)
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'invalid',
        error: parsed.error.issues[0]?.message ?? 'Check the question.',
      },
    }
  }

  if (parsed.data.leave_blank.trim() !== '') {
    return {
      status: 200,
      body: {
        ok: true,
        mode: 'refused',
        answer: 'That is not in my notes.',
        passages: [],
        trace: [],
      },
    }
  }

  try {
    const turnstile = await verifyTurnstile(parsed.data.turnstileToken, clientKey(request))
    if (turnstile.required && !turnstile.ok) {
      return {
        status: 400,
        body: { ok: false, code: 'turnstile', error: 'The spam check failed. Try again.' },
      }
    }
  } catch (error) {
    console.error('Ask Turnstile failed', error)
    return {
      status: 502,
      body: { ok: false, code: 'turnstile', error: 'The spam check could not be completed.' },
    }
  }

  const question = parsed.data.question
  const hits = search(question, corpus, 4)
  const passages = passagesFrom(hits)
  const trace: AskTrace[] = [
    { step: 'query', detail: question },
    {
      step: 'retrieve',
      detail: passages.length
        ? passages.map((passage) => `${passage.id} ${passage.score}`).join(' · ')
        : 'no overlapping tokens',
    },
  ]

  if (shouldRefuse(question, hits)) {
    trace.push({ step: 'guard', detail: 'refuse · not in the notes' })
    return {
      status: 200,
      body: {
        ok: true,
        mode: 'refused',
        code: 'refused',
        answer: 'That is not in my notes.',
        passages: [],
        trace,
      },
    }
  }

  const provider = process.env.AI_PROVIDER || 'openai'
  const hasKey = Boolean(process.env.AI_API_KEY)
  if (!hasKey) {
    trace.push({ step: 'answer', detail: 'no key · passages only, no generation' })
    return { status: 200, body: { ok: true, mode: 'passages', passages, trace } }
  }

  const { withinBudget } = await import('@/lib/ask/guard')
  const budget = await withinBudget()
  if (!budget.ok) {
    trace.push({ step: 'answer', detail: 'budget used · passages only' })
    return { status: 200, body: { ok: true, mode: 'passages', passages, trace } }
  }

  try {
    const answer = await generate(question, passages)
    if (!answer) {
      trace.push({ step: 'answer', detail: `${provider} failed · passages only` })
      return { status: 200, body: { ok: true, mode: 'passages', passages, trace } }
    }
    trace.push({ step: 'answer', detail: `${provider} · cited passages only` })
    const refused = answer.toLowerCase().includes('not in my notes')
    return {
      status: 200,
      body: {
        ok: true,
        mode: refused ? 'refused' : 'generated',
        answer,
        passages: refused ? [] : passages,
        trace,
        code: refused ? 'refused' : undefined,
      },
    }
  } catch (error) {
    console.error('Ask generation failed', error)
    trace.push({ step: 'answer', detail: 'generation error · passages only' })
    return { status: 200, body: { ok: true, mode: 'passages', passages, trace } }
  }
}
