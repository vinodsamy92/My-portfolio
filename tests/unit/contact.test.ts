import { afterEach, describe, expect, it, vi } from 'vitest'
import { contactSchema, fieldErrors } from '@/lib/contact-schema'
import { handleContact } from '@/lib/contact-handler'
import { contactRateLimit } from '@/lib/rate-limit'

const valid = {
  name: 'Amina Shah',
  email: 'amina@example.com',
  subject: 'A commerce checkout',
  message: 'We need a senior engineer for a checkout rebuild this quarter.',
  leave_blank: '',
}

function request(body: unknown, ip = '203.0.113.10') {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(body),
  })
}

describe('contactSchema', () => {
  it('accepts a complete message', () => {
    expect(contactSchema.parse(valid)).toMatchObject({ email: 'amina@example.com' })
  })

  it('rejects a short message and a bad email', () => {
    const parsed = contactSchema.safeParse({
      ...valid,
      email: 'not-an-email',
      message: 'too short',
    })
    expect(parsed.success).toBe(false)
    if (!parsed.success) {
      const errors = fieldErrors(parsed.error)
      expect(errors.email).toMatch(/valid email/i)
      expect(errors.message).toMatch(/10 characters/i)
    }
  })
})

describe('handleContact', () => {
  afterEach(() => {
    contactRateLimit.reset()
    delete process.env.RESEND_API_KEY
    delete process.env.CONTACT_TO_EMAIL
    delete process.env.TURNSTILE_SECRET_KEY
    vi.restoreAllMocks()
  })

  it('rejects an invalid body', async () => {
    const result = await handleContact(request({ name: 'A' }))
    expect(result.status).toBe(400)
    expect(result.body.ok).toBe(false)
    expect(result.body.fields?.name).toBeTruthy()
  })

  it('pretends success when the honeypot is filled and does not require mail config', async () => {
    const result = await handleContact(request({ ...valid, leave_blank: 'http://spam.example' }))
    expect(result.status).toBe(200)
    expect(result.body.ok).toBe(true)
  })

  it('returns not_configured instead of throwing when Resend keys are absent', async () => {
    const result = await handleContact(request(valid))
    expect(result.status).toBe(503)
    expect(result.body.code).toBe('not_configured')
  })

  it('rejects a missing Turnstile token when the secret is set', async () => {
    process.env.TURNSTILE_SECRET_KEY = 'secret'
    const result = await handleContact(request(valid))
    expect(result.status).toBe(400)
    expect(result.body.code).toBe('turnstile')
  })

  it('rate limits a noisy address', async () => {
    const ip = '198.51.100.8'
    for (let i = 0; i < 5; i += 1) {
      const result = await handleContact(request({ name: 'x' }, ip))
      expect(result.status).toBe(400)
    }
    const blocked = await handleContact(request(valid, ip))
    expect(blocked.status).toBe(429)
    expect(blocked.body.code).toBe('rate_limited')
  })
})
