import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Film,
  Mail,
  Megaphone,
  Palette,
  Search,
  Workflow,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/agencyData';
import './ServicesGrid.css';

interface ServicesGridProps {
  onSelectService: (service: ServiceItem) => void;
  onBookCall?: (topic?: string) => void;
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

export const ServicesGrid: React.FC<ServicesGridProps> = ({
  onSelectService,
  onBookCall,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex] ?? SERVICES[0];

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <h2 className="services-heading">Our Services</h2>

        <div className="services-split">
          {/* Left Tab List */}
          <div className="services-tabs" role="tablist" aria-label="Agency Services">
            {SERVICES.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`service-tab ${isActive ? 'service-tab--active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="service-tab__num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="service-tab__text">
                    <span className="service-tab__title">{service.title}</span>
                    <span className="service-tab__sub">
                      {service.tags.join(' / ')}
                    </span>
                  </span>
                  {isActive && (
                    <ArrowRight size={17} className="service-tab__arrow" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="service-panel" role="tabpanel">
            <div className="service-panel__head">
              <span className="service-panel__icon" aria-hidden="true">
                {iconMap[activeService.iconKey]}
              </span>
              <div>
                <h3 className="service-panel__title">{activeService.title}</h3>
                <p className="service-panel__tags">{activeService.tags.join(' / ')}</p>
              </div>
            </div>

            <hr className="service-panel__divider" />

            <p className="service-panel__desc">{activeService.description}</p>

            <span className="service-panel__label">WHAT WE DO</span>

            <ul className="service-panel__list">
              {activeService.highlights.map((item) => (
                <li key={item}>
                  <span className="service-panel__check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.75} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="service-panel__metrics">
              {activeService.metrics.map((m) => (
                <div key={m.label} className="service-panel__metric">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <hr className="service-panel__divider" />

            <div className="service-panel__actions">
              <button
                type="button"
                className="service-panel__cta"
                onClick={() =>
                  onBookCall
                    ? onBookCall(activeService.title)
                    : onSelectService(activeService)
                }
              >
                <span>Book a Discovery Call</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="service-panel__link"
                onClick={() => onSelectService(activeService)}
              >
                <span>How we run {activeService.shortTitle}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
