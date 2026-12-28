import React from 'react';
import { ArrowRight, CheckCircle2, Code2, Film, Megaphone, Workflow } from 'lucide-react';
import './WhoWeAre.css';

interface WhoWeAreProps {
  onNavigateRoute: (path: string) => void;
}

const CAPABILITY_CARDS = [
  {
    icon: <Code2 size={20} color="#fb2000" />,
    title: 'Web Engineering',
    desc: 'Sub-second React, WordPress & Shopify builds engineered to convert paid traffic.',
  },
  {
    icon: <Megaphone size={20} color="#fb2000" />,
    title: 'Meta & Google Ads',
    desc: 'Full-funnel paid acquisition backed by CAPI tracking and strict ROAS discipline.',
  },
  {
    icon: <Workflow size={20} color="#fb2000" />,
    title: 'GoHighLevel CRM',
    desc: 'Automated <90s SMS/email follow-ups and sales pipelines that book qualified calls.',
  },
  {
    icon: <Film size={20} color="#fb2000" />,
    title: 'Creative Studio',
    desc: 'Scroll-stopping video editing and graphic design crafted to lower your CPA.',
  },
];

export const WhoWeAre: React.FC<WhoWeAreProps> = ({ onNavigateRoute }) => {
  return (
    <section id="who-we-are" className="section who-section">
      <div className="container who-grid">
        <div className="who-copy">
          <div className="who-badge">
            <span className="who-badge__dot" />
            <span>WHO WE ARE</span>
          </div>

          <h2 className="who-title">
            Your Full-Stack Growth Partner,{' '}
            <span className="who-title__accent">Not Just Another Agency</span>
          </h2>

          <p className="who-copy__lead">
            At <strong>inzane.marketing</strong>, we unify custom web engineering, Meta &amp;
            Google Ads, GoHighLevel automation, and direct-response creative under one roof.
          </p>

          <div className="who-points">
            <div className="who-point">
              <CheckCircle2 size={18} color="#fb2000" />
              <div>
                <strong>Zero Channel Silos</strong>
                <span>Your website, ad campaigns, and CRM speak to each other in real time.</span>
              </div>
            </div>
            <div className="who-point">
              <CheckCircle2 size={18} color="#fb2000" />
              <div>
                <strong>Built for Speed &amp; Scale</strong>
                <span>Weekly creative testing sprints paired with sub-90s automated lead follow-up.</span>
              </div>
            </div>
            <div className="who-point">
              <CheckCircle2 size={18} color="#fb2000" />
              <div>
                <strong>Accountable to Revenue</strong>
                <span>Every build and campaign is measured by ROAS, CAC, and booked pipeline.</span>
              </div>
            </div>
          </div>

          <div className="who-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigateRoute('/about-us')}
            >
              <span>Discover Our Approach</span>
              <ArrowRight size={17} />
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => onNavigateRoute('/portfolio')}
            >
              View Portfolio
            </button>
          </div>
        </div>

        <div className="who-bento">
          <div className="who-cards">
            {CAPABILITY_CARDS.map((card) => (
              <article key={card.title} className="who-card">
                <div className="who-card__icon" aria-hidden="true">
                  {card.icon}
                </div>
                <h3 className="who-card__title">{card.title}</h3>
                <p className="who-card__desc">{card.desc}</p>
              </article>
            ))}
          </div>

          <div className="who-stat-strip">
            <div className="who-stat">
              <strong>360°</strong>
              <span>Web, Ads, CRM &amp; Creative</span>
            </div>
            <div className="who-stat-divider" aria-hidden="true" />
            <div className="who-stat">
              <strong>&lt; 90s</strong>
              <span>Automated Lead Response</span>
            </div>
            <div className="who-stat-divider" aria-hidden="true" />
            <div className="who-stat">
              <strong>ROI-First</strong>
              <span>Transparent Attribution</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
