import React from 'react';

interface InzaneLogoProps {
  variant?: 'mark' | 'wordmark' | 'full';
  theme?: 'light' | 'dark';
  size?: number;
}

export const InzaneLogo: React.FC<InzaneLogoProps> = ({
  variant = 'full',
  theme = 'light',
  size = 38,
}) => {
  const ink = theme === 'dark' ? '#ffffff' : '#121417';
  const subInk = theme === 'dark' ? 'rgba(255, 255, 255, 0.68)' : '#4e4b66';
  const accent = '#fb2000';

  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="inzaneMarkGrad" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={theme === 'dark' ? '#232830' : '#1a1d23'} />
          <stop offset="100%" stopColor="#121417" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="12"
        fill="url(#inzaneMarkGrad)"
        stroke={theme === 'dark' ? 'rgba(255,255,255,0.16)' : 'rgba(18,20,23,0.12)'}
        strokeWidth="1.5"
      />
      {/* Signature scarlet tittle dot on 'i' */}
      <circle cx="14" cy="12" r="3.4" fill={accent} />
      {/* Bold geometric 'i' stem */}
      <rect x="11.3" y="18.2" width="5.4" height="14.8" rx="2.7" fill="#ffffff" />
      {/* Dynamic forward growth 'Z' / momentum ribbon */}
      <path
        d="M21.5 18.2H33.2L22.5 31.2H33.5"
        stroke={accent}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (variant === 'mark') return mark;

  const wordmark = (
    <span
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        justifyContent: 'center',
        lineHeight: 1,
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: theme === 'dark' ? '1.55rem' : '1.42rem',
          fontWeight: 800,
          letterSpacing: '-0.045em',
          color: ink,
          display: 'inline-flex',
          alignItems: 'baseline',
        }}
      >
        <span style={{ position: 'relative', display: 'inline-block' }}>
          ı
          <span
            style={{
              position: 'absolute',
              top: '0.06em',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '0.22em',
              height: '0.22em',
              borderRadius: '50%',
              backgroundColor: accent,
            }}
            aria-hidden="true"
          />
        </span>
        nzane
      </span>
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.58rem',
          fontWeight: 700,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: subInk,
          marginTop: '3px',
          paddingLeft: '1px',
        }}
      >
        MARKETING
      </span>
    </span>
  );

  if (variant === 'wordmark') return wordmark;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.7rem',
      }}
    >
      {mark}
      {wordmark}
    </span>
  );
};
