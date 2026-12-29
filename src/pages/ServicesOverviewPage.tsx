import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Film,
  Mail,
  Megaphone,
  Palette,
  Search,
  Workflow,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/agencyData';
import { DarkBanner } from '../components/DarkBanner';
import './Pages.css';
import './ServicesOverviewPage.css';

interface ServicesOverviewPageProps {
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

const iconMap: Record<ServiceItem['iconKey'], React.ReactNode> = {
  web: <Code2 size={20} color="#fb2000" />,
  ads: <Megaphone size={20} color="#fb2000" />,
  email: <Mail size={20} color="#fb2000" />,
  ghl: <Workflow size={20} color="#fb2000" />,
  video: <Film size={20} color="#fb2000" />,
  design: <Palette size={20} color="#fb2000" />,
  seo: <Search size={20} color="#fb2000" />,
};

const GROUPS = [
  { id: 'all', label: 'All Services' },
  { id: 'acquisition', label: 'Ads & SEO' },
  { id: 'engineering', label: 'Web, Email & CRM' },
  { id: 'creative', label: 'Creative Studio' },
] as const;

const SERVICE_GROUP_MAP: Record<string, 'acquisition' | 'engineering' | 'creative'> = {
  'web-dev': 'engineering',
  'paid-ads': 'acquisition',
  'email-marketing': 'engineering',
  'ghl-automation': 'engineering',
  'video-editing': 'creative',
  'graphic-design': 'creative',
  seo: 'acquisition',
};

const PIPELINE_STEPS = [
  {
    step: 'STAGE 01',
    title: 'Creative & Messaging',
    desc: 'We produce scroll-stopping video hooks and static ads tailored to your buyers.',
  },
  {
    step: 'STAGE 02',
    title: 'Meta & Google Traffic',
    desc: 'Targeted campaigns capture high-intent searchers and cold social audiences.',
  },
  {
    step: 'STAGE 03',
    title: 'High-Speed Web Pages',
    desc: 'Paid clicks land on fast, conversion-focused pages built to turn visitors into leads.',
  },
  {
    step: 'STAGE 04',
    title: 'GoHighLevel Follow-Up',
    desc: 'Automated SMS, email, and calendar workflows convert inquiries into booked calls.',
  },
];

export const ServicesOverviewPage: React.FC<ServicesOverviewPageProps> = ({
  onNavigateRoute,
  onOpenProposal,
}) => {
  const [activeGroup, setActiveGroup] = useState<(typeof GROUPS)[number]['id']>('all');

  const visibleServices =
    activeGroup === 'all'
      ? SERVICES
      : SERVICES.filter((s) => SERVICE_GROUP_MAP[s.id] === activeGroup);

  return (
    <div>
      <section className="sp-hero">
        <div className="container sp-hero-grid">
          <div>
            <nav className="page-hero__crumb" aria-label="Breadcrumb">
              <button type="button" onClick={() => onNavigateRoute('/')}>
                Home
              </button>
              <ChevronRight size={14} />
              <span>Services</span>
            </nav>

            <h1 className="sp-hero-title">
              Seven Growth Disciplines.{' '}
              <span className="sp-hero-title__accent">One Accountable Team.</span>
            </h1>
            <p className="sp-hero-sub">
              Every service we offer is built to work together, connecting fast websites, Meta &amp;
              Google Ads, GoHighLevel automation, and creative production into measurable revenue.
            </p>

            <div className="sp-hero-actions">
              <button type="button" className="btn-primary" onClick={() => onOpenProposal()}>
                <span>Book a Discovery Call</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => onNavigateRoute('/portfolio')}
              >
                View Client Work
              </button>
            </div>
          </div>

          <div className="sp-index-card">
            <span className="sp-index-card__label">JUMP TO A SERVICE</span>
            <div className="sp-index-list">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  className="sp-index-item"
                  onClick={() => onNavigateRoute(`/services/${service.slug}`)}
                >
                  <span className="sp-index-item__left">
                    {iconMap[service.iconKey]}
                    <span className="sp-index-item__name">{service.shortTitle}</span>
                  </span>
                  <span className="sp-index-item__metric">{service.metrics[0]?.value}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section sp-directory">
        <div className="container">
          <div className="sp-directory-top">
            <div>
              <h2 className="section-heading">Explore Deliverables &amp; Scope</h2>
            </div>

            <div className="sp-filter-bar" role="tablist" aria-label="Filter services">
              {GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={activeGroup === group.id}
                  className={`sp-filter-btn ${
                    activeGroup === group.id ? 'sp-filter-btn--active' : ''
                  }`}
                  onClick={() => setActiveGroup(group.id)}
                >
                  {group.label}
                </button>
              ))}
            </div>
          </div>

          <div className="sp-cards-stack">
            {visibleServices.map((service) => (
              <article key={service.id} className="sp-card">
                <div>
                  <div className="sp-card__head">
                    <span className="sp-card__icon" aria-hidden="true">
                      {iconMap[service.iconKey]}
                    </span>
                    <div className="sp-card__tags">
                      {service.tags.map((tag) => (
                        <span key={tag} className="service-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="sp-card__title">{service.title}</h3>
                  <p className="sp-card__desc">{service.heroSub}</p>

                  <div className="sp-card__actions">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => onNavigateRoute(`/services/${service.slug}`)}
                    >
                      <span>View Full Scope</span>
                      <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => onOpenProposal(service.title)}
                    >
                      Request Proposal
                    </button>
                  </div>
                </div>

                <div className="sp-card__right">
                  <span className="sp-card__deliverables-label">KEY DELIVERABLES</span>
                  <ul className="sp-card__deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} color="#fb2000" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="sp-card__metrics">
                    {service.metrics.map((m) => (
                      <div key={m.label} className="sp-card__metric">
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sp-pipeline">
        <div className="container">
          <h2 className="section-heading">How Our Services Work Together</h2>
          <div className="sp-pipeline-grid">
            {PIPELINE_STEPS.map((item) => (
              <div key={item.step} className="sp-step-card">
                <span className="sp-step-card__num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DarkBanner
        title="Not Sure Which Service to Start With?"
        subtitle="Tell us where your leads or sales are slowing down. We will review your setup and recommend the exact mix of web, ads, CRM, SEO, or creative you actually need."
        ctaText="Get a Free Audit"
        onOpenProposal={() => onOpenProposal()}
      />
    </div>
  );
};
