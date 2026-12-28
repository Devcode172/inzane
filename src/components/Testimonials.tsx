import React from 'react';
import { ArrowRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/agencyData';
import './Testimonials.css';

interface TestimonialsProps {
  onOpenProposal: () => void;
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export const Testimonials: React.FC<TestimonialsProps> = ({ onOpenProposal }) => {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <div>
            <div className="testimonials-badge">
              <span className="testimonials-badge__dot" />
              <span>CLIENT RESULTS</span>
            </div>
            <h2 className="testimonials-heading">
              What Clients Say{' '}
              <span className="testimonials-heading__accent">After Working With Us</span>
            </h2>
          </div>

          <div className="testimonials-rating-pill">
            <div className="testimonials-rating-stars" aria-label="4.9 out of 5 stars">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} size={15} fill="#fb2000" color="#fb2000" />
              ))}
            </div>
            <div className="testimonials-rating-text">
              <strong>4.9 / 5.0</strong>
              <span>Based on client reviews</span>
            </div>
          </div>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => {
            const isHighlighted = idx === 0;
            return (
              <article
                key={item.id}
                className={`t-card ${isHighlighted ? 't-card--highlight' : ''}`}
              >
                <div className="t-card__top">
                  <span className="t-card__industry">{item.industry}</span>
                  <span className="t-card__metric">{item.metric}</span>
                </div>

                <div className="t-card__quote-wrap">
                  <Quote
                    size={22}
                    className="t-card__quote-icon"
                    aria-hidden="true"
                  />
                  <p className="t-card__quote">“{item.quote}”</p>
                </div>

                <div className="t-card__footer">
                  <div className="t-card__author-group">
                    <span className="t-card__avatar" aria-hidden="true">
                      {getInitials(item.author)}
                    </span>
                    <div>
                      <p className="t-card__author">{item.author}</p>
                      <p className="t-card__role">
                        {item.role}, {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="t-card__stars" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, sIdx) => (
                      <Star key={sIdx} size={13} fill="#fb2000" color="#fb2000" />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="testimonials-cta-bar">
          <div>
            <h3>Planning a new website, ad campaign, or CRM setup?</h3>
            <p>Let’s talk through your numbers and see if we’re the right fit.</p>
          </div>
          <button
            type="button"
            className="btn-primary testimonials-cta-btn"
            onClick={onOpenProposal}
          >
            <span>Book a Call</span>
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
};
