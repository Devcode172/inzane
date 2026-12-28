import React from 'react';
import './DarkBanner.css';

interface DarkBannerProps {
  onOpenProposal: () => void;
}

export const DarkBanner: React.FC<DarkBannerProps> = ({ onOpenProposal }) => {
  return (
    <section className="section dark-banner-section">
      <div className="container">
        <div className="dark-banner ribbed-dark-scarlet">
          <div className="dark-banner__content">
            <span className="dark-banner__eyebrow">READY TO SCALE?</span>
            <h2 className="dark-banner__title">
              Increase Sales Without Wasting Ad Spend
            </h2>
            <p className="dark-banner__sub">
              Whether you’re a startup, emerging brand, or established enterprise, don’t settle for
              average growth. Let’s build your conversion engine.
            </p>
            <button type="button" className="btn-primary dark-banner__btn" onClick={onOpenProposal}>
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
