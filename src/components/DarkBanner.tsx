import React from 'react';
import './DarkBanner.css';

interface DarkBannerProps {
  onOpenProposal: () => void;
  title?: string;
  subtitle?: string;
  ctaText?: string;
}

export const DarkBanner: React.FC<DarkBannerProps> = ({
  onOpenProposal,
  title = 'Increase Sales Without Wasting Ad Spend',
  subtitle = 'Whether you’re a startup, emerging brand, or established enterprise, don’t settle for average growth. Let’s build your conversion engine.',
  ctaText = 'Contact Us',
}) => {
  return (
    <section className="section dark-banner-section">
      <div className="container">
        <div className="dark-banner ribbed-dark-scarlet">
          <div className="dark-banner__content">
            <h2 className="dark-banner__title">{title}</h2>
            <p className="dark-banner__sub">{subtitle}</p>
            <button type="button" className="btn-primary dark-banner__btn" onClick={onOpenProposal}>
              {ctaText}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
