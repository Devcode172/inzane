import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, CaseStudyItem } from '../data/agencyData';
import { CaseStudies } from '../components/CaseStudies';
import { DarkBanner } from '../components/DarkBanner';
import './Pages.css';

interface PortfolioPageProps {
  onNavigateRoute: (path: string) => void;
  onSelectCase: (cs: CaseStudyItem) => void;
  onOpenProposal: (topic?: string) => void;
}

const CATEGORIES = [
  'All',
  'Web Development',
  'Meta & Google Ads',
  'GoHighLevel',
  'Creative Studio',
] as const;

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onNavigateRoute,
  onSelectCase,
  onOpenProposal,
}) => {
  const [activeCat, setActiveCat] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    activeCat === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCat);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <nav className="page-hero__crumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateRoute('/')}>
              Home
            </button>
            <ChevronRight size={14} />
            <span>Portfolio</span>
          </nav>

          <h1 className="page-hero__title">
            Selected Work Across Web, Paid Ads &amp; Automation
          </h1>
          <p className="page-hero__sub">
            Real client engagements where custom engineering, creative velocity, and CRM automation
            compounded into measurable revenue.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="portfolio-filters" role="tablist" aria-label="Filter portfolio by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCat === cat}
                className={`filter-chip ${activeCat === cat ? 'filter-chip--active' : ''}`}
                onClick={() => setActiveCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="portfolio-grid">
            {filtered.map((item) => (
              <article key={item.id} className="portfolio-card">
                <div
                  className={`portfolio-card__banner ${
                    item.variant === 'dark-scarlet'
                      ? 'ribbed-dark-scarlet'
                      : 'portfolio-card__banner--obsidian'
                  }`}
                >
                  <div className="portfolio-card__top">
                    <span className="portfolio-card__client">{item.client}</span>
                    <span className="portfolio-card__cat">{item.category}</span>
                  </div>
                  <p className="portfolio-card__impact">{item.impact}</p>
                </div>

                <div className="portfolio-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="portfolio-card__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="service-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CaseStudies onSelectCase={onSelectCase} />
      <DarkBanner
        title="Want Results Like These for Your Business?"
        subtitle="Every project above started with fixing broken tracking, slow pages, or missed follow-ups. Let’s map out what that looks like for your brand."
        ctaText="Start Your Project"
        onOpenProposal={() => onOpenProposal()}
      />
    </div>
  );
};
