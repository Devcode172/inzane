import React, { useEffect, useState } from 'react';
import './Preloader.css';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = window.sessionStorage.getItem('inzane-preloaded') === '1';
    return reduced || seen;
  });

  useEffect(() => {
    if (isDone) {
      onComplete?.();
      return;
    }

    const duration = 550;
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out with a slight deceleration near 100%
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.sessionStorage.setItem('inzane-preloaded', '1');
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            setIsDone(true);
            onComplete?.();
          }, 300);
        }, 80);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isDone, onComplete]);

  if (isDone) return null;

  const radius = 24.25;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`preloader ${isExiting ? 'preloader--exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading inzane.marketing ${progress}%`}
    >
      <div className="preloader__ribbed-bg" aria-hidden="true" />

      <div className="preloader__center">
        <div
          className={`preloader__wordmark ${
            progress === 100 ? 'preloader__wordmark--complete' : ''
          }`}
          aria-label="inzane"
        >
          <span className="preloader__i-col">
            {/* The tittle (dot on i) hosts the 0% -> 100% circular ring animation */}
            <span
              className={`preloader__tittle ${
                progress === 100 ? 'preloader__tittle--complete' : ''
              }`}
            >
              <svg
                className="preloader__tittle-ring"
                viewBox="0 0 52 52"
                aria-hidden="true"
              >
                <circle
                  className="preloader__tittle-track"
                  cx="26"
                  cy="26"
                  r={radius}
                />
                <circle
                  className="preloader__tittle-progress"
                  cx="26"
                  cy="26"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                />
              </svg>
              <span className="preloader__tittle-core" aria-hidden="true" />
            </span>

            <span className="preloader__i-stem" aria-hidden="true" />
          </span>

          <span className="preloader__letters" aria-hidden="true">
            {['n', 'z', 'a', 'n', 'e'].map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="preloader__letter"
                style={{ animationDelay: `${0.08 + idx * 0.06}s` }}
              >
                {char}
              </span>
            ))}
          </span>
        </div>

        <p className="preloader__tagline">
          PERFORMANCE MARKETING &amp; DIGITAL GROWTH
        </p>
      </div>
    </div>
  );
};
