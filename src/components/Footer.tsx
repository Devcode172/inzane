import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { SERVICES } from '../data/agencyData';
import { InzaneLogo } from './InzaneLogo';
import './Footer.css';

interface FooterProps {
  onNavigateRoute: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateRoute }) => {
  return (
    <footer id="footer" className="site-footer">
      <div className="container">
        <div className="footer-top">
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
              As your growth partner, we specialize in streamlining operations and driving
              measurable revenue through custom web engineering, paid ads, and automation.
            </p>
            <div className="footer-contacts">
              <a href="mailto:hello@inzane.marketing" className="footer-contact-link">
                <Mail size={16} color="#fb2000" />
                <span>hello@inzane.marketing</span>
              </a>
              <a href="tel:+923296672190" className="footer-contact-link">
                <Phone size={16} color="#fb2000" />
                <span>+92 329 667 2190</span>
              </a>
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
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Pages</h4>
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
                    Portfolio &amp; Case Studies
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/about-us')}>
                    About Us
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
              <h4>Engagement</h4>
              <ul>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/services')}>
                    Fixed Price Sprints
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/services')}>
                    Time &amp; Materials
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/services')}>
                    Dedicated Team Pod
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onNavigateRoute('/services')}>
                    Hybrid Model
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-locations">
          <div className="footer-location-card">
            <MapPin size={18} color="#fb2000" />
            <div>
              <strong>Lahore, Pakistan</strong>
              <span>Global Growth &amp; Engineering Hub • hello@inzane.marketing</span>
            </div>
          </div>

          <div className="footer-socials" aria-label="Social media">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://wa.me/923296672190" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} inzane.marketing. All Rights Reserved.</p>
          <div className="footer-legal">
            <button type="button" onClick={() => onNavigateRoute('/contact')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => onNavigateRoute('/contact')}>
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
