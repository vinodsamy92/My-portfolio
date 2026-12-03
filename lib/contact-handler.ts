import { Resend } from 'resend'
import { contactSchema } from '@/lib/contact-schema'
import { contactRateLimit } from '@/lib/rate-limit'

export type ContactResponse = {
  status: number
  body: {
    ok: boolean
    error?: string
    code?: 'not_configured' | 'invalid' | 'rate_limited' | 'turnstile' | 'send_failed'
    fields?: Record<string, string>
  }
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  return request.headers.get('x-real-ip') ?? 'unknown'
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) return { required: false, ok: true }
  if (!token) return { required: true, ok: false }

  const body = new URLSearchParams({ secret, response: token })
  if (ip !== 'unknown') body.set('remoteip', ip)

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body,
  })
  if (!response.ok) return { required: true, ok: false }
  const data = (await response.json()) as { success?: boolean }
  return { required: true, ok: Boolean(data.success) }
}

export async function handleContact(request: Request): Promise<ContactResponse> {
  const limit = contactRateLimit.check(clientKey(request))
  if (!limit.ok) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'rate_limited',
        error:
          'Too many messages from this network. Try again in a few minutes, or email directly.',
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

  const parsed = contactSchema.safeParse(payload)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (typeof key === 'string' && !fields[key]) fields[key] = issue.message
    }
    return {
      status: 400,
      body: { ok: false, code: 'invalid', error: 'Check the highlighted fields.', fields },
    }
  }

  if (parsed.data.leave_blank.trim() !== '') {
    return { status: 200, body: { ok: true } }
  }

  try {
    const turnstile = await verifyTurnstile(parsed.data.turnstileToken, clientKey(request))
    if (turnstile.required && !turnstile.ok) {
      return {
        status: 400,
        body: {
          ok: false,
          code: 'turnstile',
          error: 'The spam check failed. Try again, or email directly.',
        },
      }
    }
  } catch (error) {
    console.error('Turnstile verification failed', error)
    return {
      status: 502,
      body: { ok: false, code: 'turnstile', error: 'The spam check could not be completed.' },
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  if (!apiKey || !to) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'not_configured',
        error: 'Mail is not configured on this server yet. Email directly instead.',
      },
    }
  }

  try {
    const resend = new Resend(apiKey)
    const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>'
    const result = await resend.emails.send({
      from,
      to: [to],
      replyTo: parsed.data.email,
      subject: `Portfolio: ${parsed.data.subject}`,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
    })

    if (result.error) {
      console.error('Resend rejected the message', result.error)
      return {
        status: 502,
        body: {
          ok: false,
          code: 'send_failed',
          error: 'The message could not be sent. Email directly instead.',
        },
      }
    }
  } catch (error) {
    console.error('Contact send failed', error)
    return {
      status: 502,
      body: {
        ok: false,
        code: 'send_failed',
        error: 'The message could not be sent. Email directly instead.',
      },
    }
  }

  return { status: 200, body: { ok: true } }
}
