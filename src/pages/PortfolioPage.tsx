import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  MessageSquare,
  Play,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { CaseStudyItem, PORTFOLIO_ITEMS, PortfolioItem } from '../data/agencyData';
import { DarkBanner } from '../components/DarkBanner';
import './Pages.css';
import './PortfolioPage.css';

interface PortfolioPageProps {
  onNavigateRoute: (path: string) => void;
  onSelectCase: (cs: CaseStudyItem) => void;
  onOpenProposal: (topic?: string) => void;
}

const CATEGORIES = [
  'All',
  'Web Development',
  'Paid Ads',
  'GoHighLevel',
  'SEO & Email',
  'Creative Studio',
] as const;

const toCaseStudy = (item: PortfolioItem): CaseStudyItem => ({
  id: item.id,
  client: item.client,
  industry: item.industry,
  title: item.title,
  tags: item.tags,
  metrics: item.metrics,
  summary: item.summary,
  challenge: item.challenge,
  solution: item.solution,
  variant: 'dark-scarlet',
});

const PortfolioVisual: React.FC<{ item: PortfolioItem }> = ({ item }) => {
  switch (item.visualType) {
    case 'shopify':
      return (
        <div className="pf-visual pf-visual--shopify" aria-hidden="true">
          <div className="pf-mock-browser">
            <div className="pf-mock-browser__bar">
              <span className="pf-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="pf-url">kora-leather.co/shop</span>
              <span className="pf-pill-green">1.1s LCP</span>
            </div>
            <div className="pf-mock-shop">
              <div className="pf-mock-shop__thumb">
                <ShoppingBag size={24} color="#fb2000" />
              </div>
              <div className="pf-mock-shop__info">
                <strong>Full-Grain Messenger</strong>
                <span>4.9 ★ (184 Reviews) · In Stock</span>
                <div className="pf-mock-shop__cta">
                  <span>Express Checkout</span>
                  <em>+68% Conv.</em>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ads':
      return (
        <div className="pf-visual pf-visual--ads" aria-hidden="true">
          <div className="pf-mock-panel">
            <div className="pf-mock-panel__head">
              <span>Campaign Attribution · Live</span>
              <span className="pf-pill-green">CAPI Verified</span>
            </div>
            <div className="pf-mock-bars">
              <div className="pf-bar-item">
                <div className="pf-bar-item__label">
                  <span>Google Search (High Intent)</span>
                  <strong>4.4x ROAS</strong>
                </div>
                <div className="pf-bar-track">
                  <div className="pf-bar-fill pf-bar-fill--accent" style={{ width: '88%' }} />
                </div>
              </div>
              <div className="pf-bar-item">
                <div className="pf-bar-item__label">
                  <span>Meta Video Retargeting</span>
                  <strong>3.5x ROAS</strong>
                </div>
                <div className="pf-bar-track">
                  <div className="pf-bar-fill" style={{ width: '74%' }} />
                </div>
              </div>
            </div>
            <div className="pf-mock-panel__foot">
              <span>Booked Consultations</span>
              <strong>-38% Cost / Patient</strong>
            </div>
          </div>
        </div>
      );

    case 'ghl':
      return (
        <div className="pf-visual pf-visual--ghl" aria-hidden="true">
          <div className="pf-mock-flow">
            <div className="pf-flow-node">
              <Sparkles size={15} color="#fb2000" />
              <div>
                <strong>Ad Lead Form</strong>
                <span>Quote Request</span>
              </div>
            </div>
            <div className="pf-flow-line" />
            <div className="pf-flow-node pf-flow-node--highlight">
              <MessageSquare size={15} color="#ffffff" />
              <div>
                <strong>WhatsApp Reply</strong>
                <span>Sent in 45s</span>
              </div>
            </div>
            <div className="pf-flow-line" />
            <div className="pf-flow-node">
              <CalendarCheck size={15} color="#34d399" />
              <div>
                <strong>Survey Booked</strong>
                <span>3.2x Show-Up</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'creative':
      return (
        <div className="pf-visual pf-visual--creative" aria-hidden="true">
          <div className="pf-mock-reel">
            <div className="pf-reel-frame">
              <span className="pf-reel-tag">0:00–0:03 Hook</span>
              <span className="pf-reel-play">
                <Play size={18} fill="#ffffff" color="#ffffff" />
              </span>
              <span className="pf-reel-stat">2.1x CTR</span>
            </div>
            <div className="pf-reel-tracks">
              <div className="pf-track-row">
                <span>Hook A · Problem</span>
                <div className="pf-track-bar pf-track-bar--red" />
              </div>
              <div className="pf-track-row">
                <span>UGC Proof Clip</span>
                <div className="pf-track-bar" />
              </div>
              <div className="pf-track-row">
                <span>Static Offer Card</span>
                <div className="pf-track-bar pf-track-bar--green" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'seo':
      return (
        <div className="pf-visual pf-visual--seo" aria-hidden="true">
          <div className="pf-mock-panel">
            <div className="pf-mock-panel__head">
              <span>Organic Search + Klaviyo</span>
              <span className="pf-pill-green">+145% Traffic</span>
            </div>
            <svg viewBox="0 0 260 66" className="pf-seo-chart" role="presentation">
              <defs>
                <linearGradient id="seoArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fb2000" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#fb2000" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 58 C45 55, 75 46, 115 39 C155 32, 195 19, 260 6 L260 66 L0 66 Z"
                fill="url(#seoArea)"
              />
              <path
                d="M0 58 C45 55, 75 46, 115 39 C155 32, 195 19, 260 6"
                fill="none"
                stroke="#ff5738"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="260" cy="6" r="4" fill="#ffffff" stroke="#fb2000" strokeWidth="2" />
            </svg>
            <div className="pf-mock-panel__foot">
              <span>
                <TrendingUp size={13} color="#34d399" /> Top 3 Keywords + Guest Posts
              </span>
              <strong>28% Email Rev.</strong>
            </div>
          </div>
        </div>
      );

    case 'webapp':
      return (
        <div className="pf-visual pf-visual--webapp" aria-hidden="true">
          <div className="pf-mock-browser">
            <div className="pf-mock-browser__bar">
              <span className="pf-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="pf-url">craftroast.co/subscribe</span>
              <span className="pf-pill-green">98 Speed</span>
            </div>
            <div className="pf-mock-config">
              <div className="pf-config-chips">
                <span className="pf-chip-active">Medium Roast</span>
                <span>Pour-Over Grind</span>
                <span>Every 2 Weeks</span>
              </div>
              <div className="pf-config-foot">
                <span>
                  <CheckCircle2 size={14} color="#34d399" /> Stripe Recurring Active
                </span>
                <strong>+92% Subs</strong>
              </div>
            </div>
          </div>
        </div>
      );
  }
};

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
      <section className="pf-hero">
        <div className="container pf-hero-grid">
          <div>
            <nav className="page-hero__crumb" aria-label="Breadcrumb">
              <button type="button" onClick={() => onNavigateRoute('/')}>
                Home
              </button>
              <ChevronRight size={14} />
              <span>Portfolio</span>
            </nav>

            <h1 className="pf-hero-title">
              Real Projects Built for{' '}
              <span className="pf-hero-title__accent">Speed, Leads &amp; Sales</span>
            </h1>

            <p className="pf-hero-sub">
              A look at recent websites, paid ad accounts, GoHighLevel follow-up systems, SEO
              cleanups, and creative campaigns we built for growing brands.
            </p>

            <div className="pf-hero-actions">
              <button type="button" className="btn-primary" onClick={() => onOpenProposal()}>
                <span>Start a Project</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => onNavigateRoute('/services')}
              >
                Explore Services
              </button>
            </div>
          </div>

          <aside className="pf-hero-panel" aria-label="Portfolio overview">
            <div className="pf-hero-panel__grid">
              <div className="pf-stat-card">
                <strong>6</strong>
                <span>Featured client builds across eCommerce &amp; services</span>
              </div>
              <div className="pf-stat-card">
                <strong>1.1s</strong>
                <span>Mobile storefront speed after Shopify cleanup</span>
              </div>
              <div className="pf-stat-card">
                <strong>45s</strong>
                <span>Automated GoHighLevel WhatsApp lead response</span>
              </div>
              <div className="pf-stat-card">
                <strong>+145%</strong>
                <span>Organic search traffic growth via SEO &amp; content</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section pf-work-section">
        <div className="container">
          <div className="pf-toolbar">
            <div>
              <h2 className="section-heading">Selected Client Work</h2>
              <p className="pf-toolbar__sub">
                Filter by discipline or open any project to see the challenge and how we solved it.
              </p>
            </div>

            <div className="pf-filters" role="tablist" aria-label="Filter portfolio by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCat === cat}
                  className={`pf-filter-btn ${activeCat === cat ? 'pf-filter-btn--active' : ''}`}
                  onClick={() => setActiveCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="pf-grid">
            {filtered.map((item) => (
              <article key={item.id} className="pf-card">
                <div className="pf-card__media">
                  <PortfolioVisual item={item} />
                  <div className="pf-card__media-badges">
                    <span className="pf-card__cat">{item.category}</span>
                    <span className="pf-card__year">{item.year}</span>
                  </div>
                </div>

                <div className="pf-card__body">
                  <div className="pf-card__client-row">
                    <span className="pf-card__client">{item.client}</span>
                    <span className="pf-card__industry">{item.industry}</span>
                  </div>

                  <h3 className="pf-card__title">{item.title}</h3>
                  <p className="pf-card__summary">{item.summary}</p>

                  <div className="pf-card__metrics">
                    {item.metrics.map((metric) => (
                      <div key={metric.label} className="pf-card__metric">
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pf-card__footer">
                    <div className="pf-card__tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="pf-card__tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="pf-card__action"
                      onClick={() => onSelectCase(toCaseStudy(item))}
                    >
                      <span>Read Breakdown</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DarkBanner
        title="Want Results Like These for Your Business?"
        subtitle="Every project above started with fixing broken tracking, slow pages, or missed follow-ups. Let’s map out what that looks like for your brand."
        ctaText="Start Your Project"
        onOpenProposal={() => onOpenProposal()}
      />
    </div>
  );
};
