import { tokenize } from '@/lib/ask/search'

export type JobDoc = {
  title: string
  href: string
  stack: string[]
}

export function matchJob(description: string, skills: string[], docs: JobDoc[]) {
  const tokens = new Set(tokenize(description))
  if (tokens.size === 0) return { skills: [] as string[], docs: [] as JobDoc[] }

  const skillHits = skills.filter((skill) => tokenize(skill).some((token) => tokens.has(token)))
  const docHits = docs.filter((doc) =>
    tokenize(`${doc.title} ${doc.stack.join(' ')}`).some(
      (token) => token.length > 2 && tokens.has(token),
    ),
  )
  return { skills: skillHits, docs: docHits }
}
