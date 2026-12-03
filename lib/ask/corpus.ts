import { getCaseStudies } from '@/lib/case-studies'
import { experience, services, skillGroups, workingSteps } from '@/lib/profile'
import { type SearchChunk } from '@/lib/ask/search'
import { slugify } from '@/lib/slug'
import { CAREER_START } from '@/lib/years'

export function splitMarkdown(markdown: string): { heading: string; text: string }[] {
  const sections: { heading: string; text: string }[] = []
  const parts = markdown.split(/^##\s+/m)
  const preamble = parts[0]?.trim()
  if (preamble) sections.push({ heading: 'Summary', text: preamble })
  for (const part of parts.slice(1)) {
    const breakAt = part.indexOf('\n')
    const heading = (breakAt === -1 ? part : part.slice(0, breakAt)).trim()
    const text = (breakAt === -1 ? '' : part.slice(breakAt + 1)).trim()
    if (heading && text) sections.push({ heading, text })
  }
  return sections
}

export function buildCorpus(): SearchChunk[] {
  const chunks: SearchChunk[] = []

  chunks.push({
    id: 'about#practice',
    href: '/hire#summary',
    label: 'About · Practice',
    title: 'Practice',
    text: `Vinoth Periyasamy is a senior software engineer. The earliest role on file is ${CAREER_START.year}. He works in React and Node.js and also takes freelance clients. Months and end dates are not recorded.`,
  })

  for (const item of experience) {
    chunks.push({
      id: `experience#${slugify(item.company)}`,
      href: '/hire#experience',
      label: `Experience · ${item.company}`,
      title: `${item.role} at ${item.company}`,
      text: `${item.year}. ${item.role} at ${item.company}. Focus: ${item.focus}. ${item.note}`,
    })
  }

  for (const group of skillGroups) {
    chunks.push({
      id: `skills#${slugify(group.label)}`,
      href: '/hire#skills',
      label: `Skills · ${group.label}`,
      title: group.label,
      text: group.items.join(', '),
    })
  }

  for (const service of services) {
    chunks.push({
      id: `services#${service.number}`,
      href: '/build#services',
      label: `Freelance · ${service.title}`,
      title: service.title,
      text: `${service.text} Availability is not published. [availability TBD]. This services copy is a sample.`,
    })
  }

  for (const step of workingSteps) {
    chunks.push({
      id: `process#${step.number}`,
      href: '/build#process',
      label: `Process · ${step.title}`,
      title: step.title,
      text: step.text,
    })
  }

  for (const study of getCaseStudies()) {
    chunks.push({
      id: `${study.slug}#summary`,
      href: `/read/${study.slug}`,
      label: `${study.rfc} · ${study.title}`,
      title: study.title,
      text: `${study.summary} Client: ${study.client}. Role: ${study.role}. Period: ${study.period}. Employer: ${study.employer}. Team: ${study.team}. Stack: ${study.stack.join(', ')}. Domain: ${study.domain}. Status: ${study.status}.`,
    })
    for (const section of splitMarkdown(study.content)) {
      const id = slugify(section.heading)
      chunks.push({
        id: `${study.slug}#${id}`,
        href: `/read/${study.slug}#${id}`,
        label: `${study.rfc} · ${section.heading}`,
        title: `${study.title}: ${section.heading}`,
        text: section.text.replace(/<[^>]+>/g, ' '),
      })
    }
  }

  return chunks
}
