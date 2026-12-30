import React from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { SERVICES } from '../data/agencyData';
import { InzaneLogo } from './InzaneLogo';
import './Footer.css';

interface FooterProps {
  onNavigateRoute: (path: string) => void;
}

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/145684320/' },
  { label: 'Instagram', href: 'https://www.instagram.com/inzanemarketing/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61598426933739' },
  { label: 'WhatsApp', href: 'https://wa.me/923067788910' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  return (
    <footer id="footer" className="site-footer">
      <div className="container">
        {/* Top Conversion Strip */}
        <div className="footer-cta-strip">
          <div>
            <h2 className="footer-cta-strip__title">
              Ready to build your next growth engine?
            </h2>
            <p className="footer-cta-strip__sub">
              Web engineering, Meta &amp; Google Ads, GoHighLevel CRM, and creative under one roof.
            </p>
          </div>
          <div className="footer-cta-strip__actions">
            <button
              type="button"
              className="btn-primary footer-cta-btn"
              onClick={() => onNavigateRoute('/contact')}
            >
              <span>Book a Call</span>
              <ArrowRight size={16} />
            </button>
            <button
              type="button"
              className="footer-secondary-btn"
              onClick={() => onNavigateRoute('/services')}
            >
              View Services
            </button>
          </div>
        </div>

        {/* Main Directory */}
        <div className="footer-main">
          <div className="footer-brand">
            <a
              href="/"
              className="footer-wordmark"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/');
              }}
            >
              <InzaneLogo variant="full" theme="dark" size={38} />
            </a>
            <p className="footer-brand__desc">
              Full-stack performance marketing, custom web development, and GoHighLevel automation
              for startups, emerging businesses, and enterprises.
            </p>

            <div className="footer-contact-cards">
              <a href="mailto:zain@inzane.marketing" className="footer-contact-pill">
                <Mail size={15} color="#fb2000" />
                <span>zain@inzane.marketing</span>
              </a>
              <a href="tel:+923067788910" className="footer-contact-pill">
                <Phone size={15} color="#fb2000" />
                <span>+92 306 778 8910</span>
              </a>
              <div className="footer-contact-pill">
                <MapPin size={15} color="#fb2000" />
                <span>Lahore, Pakistan (Serving Clients Globally)</span>
              </div>
            </div>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => onNavigateRoute(`/services/${service.slug}`)}
                    >
                      {service.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/')}>
                    Home
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/services')}>
                    All Services
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/portfolio')}>
                    Portfolio
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/roi-calculator')}>
                    ROI Calculator
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/about-us')}>
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/our-team')}>
                    Our Team
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/contact')}>
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <ul className="footer-social-list">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      <span>{item.label}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} inzane.marketing. All Rights Reserved.</p>
          <div className="footer-legal">
            <button type="button" onClick={() => onNavigateRoute('/privacy-policy')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => onNavigateRoute('/terms-and-conditions')}>
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
