import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name needs at least 2 characters.').max(80, 'Name is too long.'),
  email: z.string().trim().email('Enter a valid email address.').max(120, 'Email is too long.'),
  subject: z.string().trim().min(2, 'Add a subject.').max(140, 'Subject is too long.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message should be at least 10 characters.')
    .max(5000, 'Message is too long.'),
  leave_blank: z.string().max(200).optional().default(''),
  turnstileToken: z.string().max(2048).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>

export type ContactFieldErrors = Partial<Record<keyof ContactInput, string>>

export function fieldErrors(error: z.ZodError): ContactFieldErrors {
  const flat = error.flatten().fieldErrors
  const entries = Object.entries(flat) as [keyof ContactInput, string[] | undefined][]
  const result: ContactFieldErrors = {}
  for (const [key, messages] of entries) {
    const message = messages?.[0]
    if (message) result[key] = message
  }
  return result
}
