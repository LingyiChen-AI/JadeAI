import { ImageResponse } from 'next/og';
import { SITE_NAME } from '@/lib/seo';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #064e3b 0%, #0f172a 55%, #111827 100%)',
          color: '#ffffff',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        {/* Top brand badge */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                fontWeight: 800,
                color: '#ffffff',
              }}
            >
              J
            </div>
            <span style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-0.02em' }}>
              {SITE_NAME}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 22px',
              borderRadius: '999px',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid rgba(52, 211, 153, 0.45)',
              color: '#6ee7b7',
              fontSize: '20px',
              fontWeight: 600,
            }}
          >
            100% Free & Open Source
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
            }}
          >
            Build Your Perfect ATS-Friendly Resume with AI
          </div>
          <div
            style={{
              fontSize: '26px',
              lineHeight: 1.45,
              color: '#cbd5e1',
            }}
          >
            50+ Professional Templates · Drag & Drop Editor · AI Mock Interview · Zero-Watermark PDF & DOCX Export
          </div>
        </div>

        {/* Bottom feature pills */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '14px' }}>
            {['50+ Templates', 'ATS JD Match', 'AI Copilot', 'PDF / DOCX'].map((pill) => (
              <div
                key={pill}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  fontSize: '18px',
                  color: '#f1f5f9',
                  fontWeight: 600,
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div style={{ fontSize: '20px', color: '#94a3b8', fontWeight: 500 }}>
            jadeai.cturing.cn
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
