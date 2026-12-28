import React from 'react';

interface InzaneLogoProps {
  variant?: 'mark' | 'wordmark' | 'full';
  theme?: 'light' | 'dark';
  size?: number;
}

export const InzaneLogo: React.FC<InzaneLogoProps> = ({
  theme = 'light',
}) => {
  const ink = theme === 'dark' ? '#ffffff' : '#121417';
  const subInk = theme === 'dark' ? 'rgba(255, 255, 255, 0.7)' : '#4e4b66';
  const accent = '#fb2000';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        fontFamily: 'var(--font-display)',
        letterSpacing: '-0.045em',
        lineHeight: 1,
      }}
    >
      <span
        style={{
          fontSize: theme === 'dark' ? '1.65rem' : '1.5rem',
          fontWeight: 800,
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
          fontSize: theme === 'dark' ? '1.1rem' : '1.02rem',
          fontWeight: 600,
          color: subInk,
          marginLeft: '1px',
        }}
      >
        .marketing
      </span>
    </span>
  );
};
