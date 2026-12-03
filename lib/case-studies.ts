import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

const frontmatterSchema = z.object({
  title: z.string(),
  slug: z.string(),
  client: z.string(),
  summary: z.string(),
  role: z.string(),
  period: z.string(),
  employer: z.string(),
  stack: z.array(z.string()).min(1),
  diagram: z.enum(['walgreens', 'idb', 'rag']),
  order: z.number().int(),
})

export type CaseStudyFrontmatter = z.infer<typeof frontmatterSchema>

export type CaseStudy = CaseStudyFrontmatter & {
  content: string
}

const directory = path.join(process.cwd(), 'content/case-studies')

function readAll(): CaseStudy[] {
  const files = fs.readdirSync(directory).filter((file) => file.endsWith('.mdx'))
  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(directory, file), 'utf8')
      const parsed = matter(raw)
      const data = frontmatterSchema.safeParse(parsed.data)
      if (!data.success) {
        throw new Error(`Invalid case study frontmatter in ${file}: ${data.error.message}`)
      }
      return { ...data.data, content: parsed.content }
    })
    .sort((a, b) => a.order - b.order)
}

export function getCaseStudies(): CaseStudy[] {
  return readAll()
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return readAll().find((study) => study.slug === slug)
}
