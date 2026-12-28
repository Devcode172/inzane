import React, { useEffect, useState } from 'react';
import { ChevronsUp } from 'lucide-react';
import './ScrollToTop.css';

interface ScrollToTopProps {
  onScrollTop: () => void;
}

export const ScrollToTop: React.FC<ScrollToTopProps> = ({ onScrollTop }) => {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setVisible(scrollTop > 320);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - progress * circumference;

  return (
    <button
      type="button"
      className={`scroll-top-btn ${visible ? 'scroll-top-btn--visible' : ''}`}
      aria-label="Scroll to top"
      title="Back to top"
      onClick={onScrollTop}
    >
      <svg className="scroll-top-btn__ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle className="scroll-top-btn__track" cx="24" cy="24" r={radius} />
        <circle
          className="scroll-top-btn__progress"
          cx="24"
          cy="24"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={strokeOffset}
        />
      </svg>
      <span className="scroll-top-btn__icon" aria-hidden="true">
        <ChevronsUp size={19} strokeWidth={2.3} />
      </span>
    </button>
  );
};
