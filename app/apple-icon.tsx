import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: 180,
        height: 180,
        background: '#F3EEE4',
        color: '#9A3412',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 110,
        fontWeight: 700,
        border: '10px solid #121826',
      }}
    >
      V
    </div>,
    { ...size },
  )
}
