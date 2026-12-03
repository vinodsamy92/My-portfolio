import { ImageResponse } from 'next/og'
import { getCaseStudy } from '@/lib/case-studies'

export const alt = 'Case study'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  const title = study?.title ?? 'Case study'
  const client = study?.client ?? 'Vinoth Periyasamy'

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#F3EEE4',
        color: '#121826',
        padding: '64px',
        border: '8px solid #8C7B66',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22 }}>
        <span>CASE STUDY</span>
        <span style={{ color: '#1F4E8C' }}>{client}</span>
      </div>
      <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.05, letterSpacing: -1 }}>
        {title}
      </div>
      <div style={{ display: 'flex', fontSize: 22, color: '#9A3412' }}>
        Vinoth Periyasamy · vinothperiyasamy.in
      </div>
    </div>,
    { ...size },
  )
}
