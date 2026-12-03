import { ImageResponse } from 'next/og'

export const alt = 'Vinoth Periyasamy, senior software engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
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
        <span>SHEET 00 · COVER</span>
        <span style={{ color: '#9A3412' }}>VINOTHPERIYASAMY.IN</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 84, lineHeight: 0.95, letterSpacing: -2 }}>Vinoth Periyasamy</div>
        <div style={{ marginTop: 24, fontSize: 32 }}>Senior software engineer</div>
        <div style={{ marginTop: 12, fontSize: 28, color: '#1F4E8C' }}>React and Node.js</div>
      </div>
      <div style={{ display: 'flex', fontSize: 22 }}>Drafting table · paper and midnight ink</div>
    </div>,
    { ...size },
  )
}
