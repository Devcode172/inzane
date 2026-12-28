import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ServicesGrid } from '../components/ServicesGrid';
import { EngagementModels } from '../components/EngagementModels';
import { DarkBanner } from '../components/DarkBanner';
import { ServiceItem } from '../data/agencyData';
import './Pages.css';

interface ServicesOverviewPageProps {
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

export const ServicesOverviewPage: React.FC<ServicesOverviewPageProps> = ({
  onNavigateRoute,
  onOpenProposal,
}) => {
  const handleSelectService = (service: ServiceItem) => {
    onNavigateRoute(`/services/${service.slug}`);
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <nav className="page-hero__crumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateRoute('/')}>
              Home
            </button>
            <ChevronRight size={14} />
            <span>Services</span>
          </nav>

          <span className="eyebrow">OUR SERVICES</span>
          <h1 className="page-hero__title">
            Full-Funnel Marketing, Web Engineering &amp; Automation
          </h1>
          <p className="page-hero__sub">
            Select any service below to explore deliverables, performance benchmarks, and our
            execution process.
          </p>
        </div>
      </section>

      <ServicesGrid
        onSelectService={handleSelectService}
        onBookCall={(topic) => onOpenProposal(topic)}
      />
      <EngagementModels onSelectModel={(topic) => onOpenProposal(topic)} />
      <DarkBanner onOpenProposal={() => onOpenProposal()} />
    </div>
  );
};
