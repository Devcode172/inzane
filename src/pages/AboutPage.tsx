import React from 'react';
import { ChevronRight } from 'lucide-react';
import { RecognitionPillars } from '../components/RecognitionPillars';
import { TechMarquee } from '../components/TechMarquee';
import { InsightsFaq } from '../components/InsightsFaq';
import { DarkBanner } from '../components/DarkBanner';
import './Pages.css';

interface AboutPageProps {
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateRoute,
  onOpenProposal,
}) => {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <nav className="page-hero__crumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateRoute('/')}>
              Home
            </button>
            <ChevronRight size={14} />
            <span>About Us</span>
          </nav>

          <span className="eyebrow">ABOUT INZANE MARKETING</span>
          <h1 className="page-hero__title">
            Your Embedded Growth Partner for Web, Paid Media &amp; Automation
          </h1>
          <p className="page-hero__sub">
            We bridge the gap between high-speed web engineering, data-backed Meta &amp; Google Ads,
            and GoHighLevel CRM automation, helping startups, emerging brands, and enterprises scale
            predictably.
          </p>

          <div className="page-hero__actions">
            <button type="button" className="btn-primary" onClick={() => onOpenProposal()}>
              Book a Strategy Call
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => onNavigateRoute('/portfolio')}
            >
              Explore Our Work
            </button>
          </div>
        </div>
      </section>

      <RecognitionPillars />
      <TechMarquee />
      <InsightsFaq />
      <DarkBanner onOpenProposal={() => onOpenProposal()} />
    </div>
  );
};
