import { ImageResponse } from 'next/og';
import { PROFILE, SITE_URL } from '@/utils/constants/profile.constant';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${PROFILE.name} — ${PROFILE.roleEs}`;

const COLORS = {
  background: '#111116',
  border: '#393844',
  foreground: '#f4f0e8',
  secondary: '#b8b5c1',
  muted: '#9794a2',
  primary: '#9a90ff',
};

const STACK = [
  'Next.js',
  'NestJS',
  'TypeScript',
  'PostgreSQL',
  'React',
  'Python',
];

export function renderOgImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '70px 76px',
        background: COLORS.background,
        color: COLORS.foreground,
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 20,
          letterSpacing: 4,
          textTransform: 'uppercase',
          color: COLORS.secondary,
        }}
      >
        <span>Portfolio / {new Date().getFullYear()}</span>
        <span style={{ color: COLORS.primary }}>
          {SITE_URL.replace(/^https?:\/\//, '')}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            display: 'flex',
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: -5,
            lineHeight: 1,
          }}
        >
          <span>Diego Iván</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: -5,
            lineHeight: 1,
            color: COLORS.primary,
          }}
        >
          <span>Páez</span>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 20,
            fontSize: 32,
            color: COLORS.foreground,
          }}
        >
          <span>Desarrollador Full Stack &amp; Tech Lead</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: `1px solid ${COLORS.border}`,
          paddingTop: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: 12,
            flexWrap: 'wrap',
            fontSize: 18,
            color: COLORS.secondary,
          }}
        >
          {STACK.map((item) => (
            <span
              key={item}
              style={{
                display: 'flex',
                padding: '8px 14px',
                border: `1px solid ${COLORS.border}`,
                borderRadius: 999,
              }}
            >
              {item}
            </span>
          ))}
        </div>
        <span style={{ display: 'flex', fontSize: 18, color: COLORS.muted }}>
          Tucumán, Argentina
        </span>
      </div>
    </div>,
    { ...OG_SIZE }
  );
}
