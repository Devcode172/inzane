import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, CaseStudyItem } from '../data/agencyData';
import './CaseStudies.css';

interface CaseStudiesProps {
  onSelectCase: (cs: CaseStudyItem) => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ onSelectCase }) => {
  return (
    <section id="case-studies" className="section case-studies-section">
      <div className="container">
        <span className="eyebrow">CASE STUDIES</span>
        <h2 className="section-heading">Growth Backed by Real Numbers</h2>

        <div className="cases-grid">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.id} className="case-card">
              <div
                className={`case-card__visual ${
                  cs.variant === 'dark-scarlet' ? 'ribbed-dark-scarlet' : 'case-card__visual--obsidian'
                }`}
              >
                <div className="case-card__visual-top">
                  <span className="case-card__client">{cs.client}</span>
                  <span className="case-card__industry">{cs.industry}</span>
                </div>

                <div className="case-card__metrics">
                  {cs.metrics.map((m) => (
                    <div key={m.label} className="case-metric">
                      <span className="case-metric__value">{m.value}</span>
                      <span className="case-metric__label">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="case-card__body">
                <h3 className="case-card__title">{cs.title}</h3>
                <p className="case-card__tags">{cs.tags.join(' / ')}</p>
                <p className="case-card__summary">{cs.summary}</p>
                <button
                  type="button"
                  className="case-card__link"
                  onClick={() => onSelectCase(cs)}
                >
                  <span>Learn more</span>
                  <ArrowRight size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
