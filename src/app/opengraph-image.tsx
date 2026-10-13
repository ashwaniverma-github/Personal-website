import { ImageResponse } from 'next/og'

export const alt = 'Ashwani Verma - Building products to create small impacts that matter!'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#ffffff',
          color: '#111827',
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 700 }}>Ashwani Verma</div>
        <div style={{ fontSize: 44, color: '#374151', marginTop: 24 }}>
          Building products to create small impacts that matter!
        </div>
        <div style={{ width: '100%', height: 2, background: '#d1d5db', marginTop: 56 }} />
        <div style={{ fontSize: 32, color: '#6b7280', marginTop: 32 }}>ashwaniv.me</div>
      </div>
    ),
    size,
  )
}
