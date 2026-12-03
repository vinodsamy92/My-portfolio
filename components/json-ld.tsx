import { EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_URL } from '@/lib/site'

export function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Vinoth Periyasamy',
    jobTitle: 'Senior Software Engineer',
    url: SITE_URL,
    email: `mailto:${EMAIL}`,
    sameAs: [GITHUB_URL, LINKEDIN_URL],
    knowsAbout: [
      'React',
      'Node.js',
      'TypeScript',
      'JavaScript',
      'AWS',
      'Python',
      'Retrieval augmented generation',
    ],
  }

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}
