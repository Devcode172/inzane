import React from 'react';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/agencyData';
import { DarkBanner } from '../components/DarkBanner';
import './Pages.css';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  service,
  onNavigateRoute,
  onOpenProposal,
}) => {
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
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

          <span className="eyebrow">{service.tags.join(' • ')}</span>
          <h1 className="page-hero__title">{service.heroHeadline}</h1>
          <p className="page-hero__sub">{service.heroSub}</p>

          <div className="page-hero__actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onOpenProposal(service.title)}
            >
              Start Your {service.shortTitle} Project
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => onNavigateRoute('/portfolio')}
            >
              View Case Studies
            </button>
          </div>

          <div className="service-metrics-grid">
            {service.metrics.map((m) => (
              <div key={m.label} className="service-metric-card">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container service-split">
          <div className="deliverables-box">
            <span className="eyebrow">WHAT YOU GET</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
              Core Deliverables
            </h2>
            <ul className="deliverables-list">
              {service.deliverables.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={19} color="#fb2000" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow">HOW WE EXECUTE</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
              Our 4-Step Execution Framework
            </h2>
            <div className="process-grid">
              {service.process.map((p) => (
                <div key={p.step} className="process-card">
                  <h4>{p.step}</h4>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <span className="eyebrow">EXPLORE MORE CAPABILITIES</span>
          <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)' }}>
            Other Services by Inzane Marketing
          </h2>
          <div className="other-services-grid">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                className="other-service-pill"
                onClick={() => onNavigateRoute(`/services/${other.slug}`)}
              >
                <span>{other.title}</span>
                <ArrowRight size={17} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <DarkBanner onOpenProposal={() => onOpenProposal(service.title)} />
    </div>
  );
};
