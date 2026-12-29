import React from 'react';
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
import './ServiceDetailPage.css';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

const iconMap: Record<ServiceItem['iconKey'], React.ReactNode> = {
  web: <Code2 size={18} color="#fb2000" />,
  ads: <Megaphone size={18} color="#fb2000" />,
  email: <Mail size={18} color="#fb2000" />,
  ghl: <Workflow size={18} color="#fb2000" />,
  video: <Film size={18} color="#fb2000" />,
  design: <Palette size={18} color="#fb2000" />,
  seo: <Search size={18} color="#fb2000" />,
};

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigateRoute,
  onOpenProposal,
}) => {
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <section className="sd-hero">
        <div className="container sd-hero-grid">
          <div>
            <nav className="page-hero__crumb" aria-label="Breadcrumb">
              <button type="button" onClick={() => onNavigateRoute('/')}>
                Home
              </button>
              <ChevronRight size={14} />
              <button type="button" onClick={() => onNavigateRoute('/services')}>
                Services
              </button>
              <ChevronRight size={14} />
              <span>{service.shortTitle}</span>
            </nav>

            <h1 className="sd-hero-title">{service.heroHeadline}</h1>
            <p className="sd-hero-sub">{service.heroSub}</p>

            <div className="sd-hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onOpenProposal(service.title)}
              >
                <span>Start Your {service.shortTitle} Project</span>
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

          <aside className="sd-outcome-card" aria-label="Service benchmarks">
            <span className="sd-outcome-card__label">BENCHMARKS WE AIM FOR</span>
            <div className="sd-outcome-metrics">
              {service.metrics.map((m) => (
                <div key={m.label} className="sd-outcome-metric">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="sd-outcome-tags">
              {service.tags.map((tag) => (
                <span key={tag} className="sd-outcome-tag">
                  {tag}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section sd-subservices">
        <div className="container">
          <div className="sd-subservices__head">
            <h2 className="section-heading">
              What We Offer Under {service.shortTitle}
            </h2>
            <p className="sd-subservices__sub">
              Every specialized area we handle within {service.title.toLowerCase()}, built to work
              together cleanly.
            </p>
          </div>

          <div
            className={`sd-subservices-grid ${
              service.subServices.length === 4 ? 'sd-subservices-grid--4' : ''
            }`}
          >
            {service.subServices.map((sub) => (
              <article key={sub.title} className="sd-sub-card">
                <h3 className="sd-sub-card__title">{sub.title}</h3>
                <p className="sd-sub-card__summary">{sub.summary}</p>
                <ul className="sd-sub-card__points">
                  {sub.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={15} color="#fb2000" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="sd-sub-card__cta"
                  onClick={() => onOpenProposal(sub.title)}
                >
                  <span>Discuss {sub.title}</span>
                  <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section sd-scope">
        <div className="container sd-scope-grid">
          <div className="sd-box sd-box--accent">
            <h2 className="sd-box__title">What You Get</h2>
            <ul className="sd-list">
              {service.deliverables.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#fb2000" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sd-box">
            <h2 className="sd-box__title">Why It Works</h2>
            <ul className="sd-list">
              {service.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#fb2000" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section sd-process">
        <div className="container">
          <h2 className="section-heading">How We Execute</h2>
          <div className="sd-process-grid">
            {service.process.map((p) => {
              const [num, ...rest] = p.step.split('. ');
              const stepTitle = rest.join('. ');
              return (
                <article key={p.step} className="sd-step-card">
                  <span className="sd-step-card__num">STEP {num}</span>
                  <h3>{stepTitle}</h3>
                  <p>{p.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section sd-other">
        <div className="container">
          <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)' }}>
            Explore Other Services
          </h2>
          <div className="sd-other-grid">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                className="sd-other-card"
                onClick={() => onNavigateRoute(`/services/${other.slug}`)}
              >
                <div className="sd-other-card__top">
                  {iconMap[other.iconKey]}
                  <ArrowRight size={16} color="#fb2000" />
                </div>
                <span className="sd-other-card__title">{other.title}</span>
                <span className="sd-other-card__desc">{other.description}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <DarkBanner
        title={`Ready to Get Started With ${service.shortTitle}?`}
        subtitle={`Let’s look at your current ${service.shortTitle.toLowerCase()} setup, spot what is holding back results, and map out a clear plan for your business.`}
        ctaText={`Discuss ${service.shortTitle}`}
        onOpenProposal={() => onOpenProposal(service.title)}
      />
    </div>
  );
};
