import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/agencyData';
import './FaqSection.css';

interface FaqSectionProps {
  onOpenProposal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenProposal }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section faq-section">
      <div className="container faq-layout">
        <div className="faq-sidebar">
          <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="faq-heading">Clear Answers Before We Start</h2>
          <p className="faq-sub">
            Everything you need to know about our timelines, ad tracking, GoHighLevel setup, and
            how we partner with your team.
          </p>

          <div className="faq-cta-box">
            <p className="faq-cta-box__title">Have a specific project in mind?</p>
            <p className="faq-cta-box__text">
              Book a free 20-minute call and get a clear roadmap for your website, ads, or CRM.
            </p>
            <button type="button" className="btn-primary faq-cta-btn" onClick={onOpenProposal}>
              <span>Ask Us Directly</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="faq-accordion" role="region" aria-label="Frequently Asked Questions">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`faq-card ${isOpen ? 'faq-card--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-card__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="faq-card__question">{item.question}</span>
                  <span className="faq-card__icon" aria-hidden="true">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                {isOpen && <p className="faq-card__answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
