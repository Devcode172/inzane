import React from 'react';
import { GROWTH_SYSTEMS, SystemProduct } from '../data/agencyData';
import './GrowthSystems.css';

interface GrowthSystemsProps {
  onOpenProposal: (prefillTopic?: string) => void;
}

const renderArtwork = (type: SystemProduct['accentType']) => {
  switch (type) {
    case 'web':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="system-art">
          <rect x="12" y="12" width="96" height="66" rx="10" fill="#ffffff" stroke="#e2e5e9" strokeWidth="2" />
          <rect x="12" y="12" width="96" height="16" rx="10" fill="#121417" />
          <circle cx="24" cy="20" r="2.5" fill="#fb2000" />
          <circle cx="33" cy="20" r="2.5" fill="#ffffff" fillOpacity="0.4" />
          <rect x="24" y="38" width="42" height="8" rx="4" fill="#121417" />
          <rect x="24" y="52" width="72" height="6" rx="3" fill="#e2e5e9" />
          <rect x="24" y="63" width="32" height="8" rx="4" fill="#fb2000" />
        </svg>
      );
    case 'ads':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="system-art">
          <rect x="14" y="14" width="92" height="62" rx="12" fill="#121417" />
          <path d="M26 58L46 42L62 49L88 26" stroke="#fb2000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="26" r="5" fill="#ffffff" stroke="#fb2000" strokeWidth="3" />
          <rect x="26" y="24" width="28" height="6" rx="3" fill="#ffffff" fillOpacity="0.25" />
        </svg>
      );
    case 'crm':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="system-art">
          <rect x="16" y="16" width="34" height="22" rx="6" fill="#ffffff" stroke="#dedfe0" strokeWidth="2" />
          <rect x="70" y="16" width="34" height="22" rx="6" fill="#fb2000" />
          <rect x="43" y="54" width="34" height="22" rx="6" fill="#121417" />
          <path d="M50 27H70M33 38V65H43M87 38V65H77" stroke="#fb2000" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'creative':
      return (
        <svg viewBox="0 0 120 90" fill="none" className="system-art">
          <rect x="20" y="12" width="54" height="66" rx="10" fill="#ffffff" stroke="#dedfe0" strokeWidth="2" />
          <rect x="46" y="20" width="54" height="58" rx="10" fill="#121417" />
          <polygon points="68,40 84,49 68,58" fill="#fb2000" />
        </svg>
      );
  }
};

export const GrowthSystems: React.FC<GrowthSystemsProps> = ({ onOpenProposal }) => {
  return (
    <section className="section systems-section">
      <div className="container">
        <span className="eyebrow">GROWTH ARCHITECTURE</span>
        <h2 className="section-heading">Systems We Build for Predictable Revenue</h2>

        <div className="systems-grid">
          {GROWTH_SYSTEMS.map((sys) => (
            <article key={sys.id} className="system-card">
              <div className="system-card__visual">
                {renderArtwork(sys.accentType)}
              </div>
              <div className="system-card__content">
                <h3 className="system-card__title">{sys.name}</h3>
                <p className="system-card__desc">{sys.tagline}</p>
                <button
                  type="button"
                  className="btn-primary btn-primary--full system-card__btn"
                  onClick={() => onOpenProposal(sys.name)}
                >
                  {sys.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
