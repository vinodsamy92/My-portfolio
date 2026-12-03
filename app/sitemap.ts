import type { MetadataRoute } from 'next'
import { getCaseStudies } from '@/lib/case-studies'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticRoutes = ['', '/work', '/privacy', '/terms'].map((path) => ({
    url: `${SITE_URL}${path || '/'}`,
    lastModified: now,
  }))
  const studies = getCaseStudies().map((study) => ({
    url: `${SITE_URL}/work/${study.slug}`,
    lastModified: now,
  }))
  return [...staticRoutes, ...studies]
}
