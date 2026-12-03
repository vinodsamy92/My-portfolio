import type { Metadata } from 'next'
import { ContactSection } from '@/components/contact-section'
import { Hero } from '@/components/hero'
import { Practice } from '@/components/practice'
import { Record } from '@/components/record'
import { Services } from '@/components/services'
import { Sheet } from '@/components/sheet'
import { Testimonials } from '@/components/testimonials'
import { WorkRegister } from '@/components/work-register'
import { SITE_DESCRIPTION, SITE_TITLE } from '@/lib/site'

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <div className="grid gap-6">
      <Hero />
      <Practice />
      <Sheet
        id="work"
        number="02 · Work"
        title="Selected sheets."
        meta={[
          { label: 'Case studies', value: '3' },
          { label: 'Notes only', value: '2, no public URL' },
          { label: 'Clients named', value: 'Walgreens, Adobe' },
          { label: 'Links', value: 'No dead href="#"' },
          { label: 'Rev', value: 'A' },
        ]}
      >
        <p className="max-w-[65ch] text-sm text-muted">
          Three projects have a case study. Two more are recorded from the same notes and have no
          public URL, so they are not linked.
        </p>
        <div className="mt-6">
          <WorkRegister />
        </div>
      </Sheet>
      <Record />
      <Services />
      <Testimonials />
      <ContactSection />
    </div>
  )
}
