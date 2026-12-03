import type { Metadata } from 'next'
import Link from 'next/link'
import { Sheet } from '@/components/sheet'
import { WorkRegister } from '@/components/work-register'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Selected work by Vinoth Periyasamy: Walgreens commerce, Adobe Interactive Demo Builder, and retrieval systems at Agilisium.',
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return (
    <Sheet
      id="register"
      number="02 · Register"
      title="The work register."
      meta={[
        { label: 'Sheet', value: '02' },
        { label: 'Case studies', value: '3' },
        { label: 'Unlinked', value: '2' },
        { label: 'Back', value: 'Home' },
      ]}
    >
      <p className="max-w-[65ch] text-sm text-muted">
        <Link className="text-signal-text underline underline-offset-4" href="/#work">
          Return to the cover sheet
        </Link>
      </p>
      <div className="mt-6">
        <WorkRegister />
      </div>
    </Sheet>
  )
}
