import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, INSIGHTS } from '../data/agencyData';
import './InsightsFaq.css';

export const InsightsFaq: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="insights" className="section insights-section">
      <div className="container">
        <span className="eyebrow">INSIGHTS &amp; STRATEGY</span>
        <h2 className="section-heading">Performance Marketing Insights</h2>

        <div className="insights-grid">
          {INSIGHTS.map((post) => (
            <article key={post.id} className="insight-card">
              <div
                className={`insight-card__thumb ${
                  post.variant === 'scarlet' ? 'ribbed-dark-scarlet' : 'insight-card__thumb--charcoal'
                }`}
              >
                <span className="insight-card__cat">{post.category}</span>
                <div className="insight-card__graphic" aria-hidden="true">
                  <div className="insight-ring" />
                  <div className="insight-ring insight-ring--inner" />
                </div>
              </div>

              <div className="insight-card__body">
                <h3 className="insight-card__title">{post.title}</h3>
                <p className="insight-card__excerpt">{post.excerpt}</p>
                <div className="insight-card__meta">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Clean FAQ Accordion */}
        <div className="faq-block">
          <div className="faq-block__header">
            <span className="eyebrow">FAQ</span>
            <h3 className="faq-block__title">Common Questions About Working With Inzane</h3>
          </div>

          <div className="faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown size={19} className={isOpen ? 'rotated' : ''} />
                  </button>
                  {isOpen && <p className="faq-item__answer">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
