import React from 'react';
import { ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';
import './Pages.css';

interface ContactPageProps {
  prefillTopic?: string;
  onNavigateRoute: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefillTopic,
  onNavigateRoute,
}) => {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <nav className="page-hero__crumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateRoute('/')}>
              Home
            </button>
            <ChevronRight size={14} />
            <span>Contact Us</span>
          </nav>

          <span className="eyebrow">CONTACT US</span>
          <h1 className="page-hero__title">Let’s Build Your Next Growth Engine</h1>
          <p className="page-hero__sub">
            Reach out directly by phone, email, or submit your project details below for a free
            strategy audit within 24 hours.
          </p>

          <div className="contact-cards-grid">
            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <Phone size={20} />
              </div>
              <h3>Call or WhatsApp</h3>
              <a href="tel:+923296672190">+92 329 667 2190</a>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <Mail size={20} />
              </div>
              <h3>Email Us</h3>
              <a href="mailto:hello@inzane.marketing">hello@inzane.marketing</a>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-card__icon">
                <MapPin size={20} />
              </div>
              <h3>Location</h3>
              <p>Lahore, Pakistan • Serving Clients Globally</p>
            </div>
          </div>
        </div>
      </section>

      <LeadForm prefillTopic={prefillTopic} />
    </div>
  );
};
