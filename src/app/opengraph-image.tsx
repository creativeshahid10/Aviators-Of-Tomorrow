import { ImageResponse } from 'next/og'
import { AOT_THEME_DEFAULTS } from '@/lib/constants/theme'

export const runtime = 'edge'
export const alt = 'Aviators Of Tomorrow — DGCA Pilot Ground School & Cadet Prep'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background:
            `radial-gradient(circle at 20% 20%, rgba(14,165,233,0.28), ${AOT_THEME_DEFAULTS.cockpitNavy} 65%)`,
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '24px',
            fontWeight: 700,
            color: AOT_THEME_DEFAULTS.skyLight,
            letterSpacing: '0.1em',
          }}
        >
          AVIATORS OF TOMORROW • INDIA&apos;S #1 DGCA GROUND SCHOOL
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '64px', fontWeight: 900, lineHeight: 1.1 }}>
            Clear DGCA Ground Exams on Your 1st Attempt
          </div>
          <div style={{ fontSize: '28px', color: AOT_THEME_DEFAULTS.mutedText }}>
            Airline Captain Mentorship • IndiGo, Air India &amp; Akasa Cadet Prep • 98%+ Pass Track
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid rgba(148,163,184,0.3)',
            paddingTop: '24px',
            fontSize: '24px',
            color: AOT_THEME_DEFAULTS.ctaGold,
            fontWeight: 700,
          }}
        >
          <span>Delhi NCR &amp; Live Online Batches</span>
          <span>aviatorsoftomorrow.com • +91 93106 70588</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
