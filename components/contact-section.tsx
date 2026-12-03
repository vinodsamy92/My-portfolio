import { ContactForm } from '@/components/contact-form'
import { Sheet } from '@/components/sheet'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '@/lib/site'

export function ContactSection() {
  return (
    <Sheet
      id="contact"
      number="06 · Contact"
      title="Write with the constraint."
      meta={[
        { label: 'Email', value: EMAIL },
        { label: 'GitHub', value: 'vinodsamy92' },
        { label: 'LinkedIn', value: 'vinoth-periyasamy' },
        { label: 'Phone', value: 'On request' },
        { label: 'Mail', value: 'Resend, if configured' },
      ]}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="max-w-[46ch]">
          <p className="text-ink">
            If you have a product problem with a deadline, write with the constraint. I read every
            note.
          </p>
          <ul className="mt-6 grid gap-3 text-sm">
            <li>
              <a className="text-signal-text underline underline-offset-4" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                className="text-signal-text underline underline-offset-4"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                className="text-signal-text underline underline-offset-4"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li className="text-muted">Phone: available on request. No number is published.</li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </Sheet>
  )
}
