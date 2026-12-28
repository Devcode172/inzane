import React from 'react';
import { ArrowRight, Clock, GitMerge, ShieldCheck, Users } from 'lucide-react';
import './EngagementModels.css';

interface EngagementModelsProps {
  onSelectModel?: (topic: string) => void;
}

const MODELS = [
  {
    id: 'fixed',
    title: 'Fixed Price',
    tag: 'One-time builds',
    description:
      'Agreed scope, timeline, and budget upfront. Ideal for custom websites, landing pages, and GoHighLevel setups.',
    icon: <ShieldCheck size={20} color="#fb2000" strokeWidth={1.85} />,
    featured: false,
  },
  {
    id: 'time-materials',
    title: 'Time & Materials',
    tag: 'Flexible sprints',
    description:
      'Pay only for the hours used each month. Great for ongoing design updates, video edits, and landing page tests.',
    icon: <Clock size={20} color="#fb2000" strokeWidth={1.85} />,
    featured: false,
  },
  {
    id: 'dedicated',
    title: 'Dedicated Team',
    tag: 'Monthly pod',
    description:
      'Your own developer, media buyer, and creative editor working alongside your team every week.',
    icon: <Users size={20} color="#fb2000" strokeWidth={1.85} />,
    featured: false,
  },
  {
    id: 'hybrid',
    title: 'Hybrid Model',
    tag: 'Recommended',
    description:
      'Launch with a fixed-price website or CRM build, then move into a monthly retainer to scale Meta & Google Ads.',
    icon: <GitMerge size={20} color="#fb2000" strokeWidth={1.85} />,
    featured: true,
  },
];

export const EngagementModels: React.FC<EngagementModelsProps> = ({ onSelectModel }) => {
  return (
    <section id="engagement" className="section engagement-section">
      <div className="container">
        <div className="engagement-top">
          <div>
            <span className="eyebrow">ENGAGEMENT MODELS</span>
            <h2 className="engagement-title">How We Work With You</h2>
          </div>
          <p className="engagement-sub">
            Simple, transparent ways to partner, whether you need a single launch or an ongoing
            growth team.
          </p>
        </div>

        <div className="engagement-grid">
          {MODELS.map((model) => (
            <article
              key={model.id}
              className={`engagement-card ${model.featured ? 'engagement-card--featured' : ''}`}
            >
              <div className="engagement-card__head">
                <span className="engagement-card__icon" aria-hidden="true">
                  {model.icon}
                </span>
                <span
                  className={`engagement-card__tag ${
                    model.featured ? 'engagement-card__tag--accent' : ''
                  }`}
                >
                  {model.tag}
                </span>
              </div>

              <h3 className="engagement-card__title">{model.title}</h3>
              <p className="engagement-card__desc">{model.description}</p>

              {onSelectModel && (
                <button
                  type="button"
                  className="engagement-card__link"
                  onClick={() => onSelectModel(`${model.title} Engagement`)}
                >
                  <span>Get started</span>
                  <ArrowRight size={15} />
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
