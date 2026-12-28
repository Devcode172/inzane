import React, { useState } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/agencyData';
import { InzaneLogo } from './InzaneLogo';
import './Header.css';

interface HeaderProps {
  currentPath: string;
  onNavigateRoute: (path: string) => void;
  onOpenProposal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigateRoute,
  onOpenProposal,
}) => {
  const [showPromo, setShowPromo] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const handleRouteClick = (path: string) => {
    setMenuOpen(false);
    setServicesOpen(false);
    setExpandedGroup(null);
    onNavigateRoute(path);
  };

  const toggleGroup = (group: string) => {
    setExpandedGroup((prev) => (prev === group ? null : group));
  };

  return (
    <header className="site-header-wrap">
      {showPromo && (
        <div className="promo-bar">
          <div className="container promo-bar__inner">
            <p className="promo-bar__text">
              New: Scale faster with custom Web Builds, Meta &amp; Google Ads + GoHighLevel Automation:{' '}
              <button
                type="button"
                className="promo-bar__highlight"
                onClick={onOpenProposal}
              >
                Book a Free Strategy Session
              </button>
            </p>
            <button
              type="button"
              className="promo-bar__close"
              aria-label="Dismiss announcement"
              onClick={() => setShowPromo(false)}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="main-header">
        <div className="container main-header__inner">
          <a
            href="/"
            className="brand-lockup"
            aria-label="inzane.marketing home"
            onClick={(e) => {
              e.preventDefault();
              handleRouteClick('/');
            }}
          >
            <InzaneLogo variant="full" size={36} />
          </a>

          {/* Front-facing desktop navigation menu */}
          <nav className="desktop-nav" aria-label="Main navigation">
            <button
              type="button"
              className={`desktop-nav__link ${currentPath === '/' ? 'desktop-nav__link--active' : ''}`}
              onClick={() => handleRouteClick('/')}
            >
              Home
            </button>

            <div
              className="desktop-nav__dropdown"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className={`desktop-nav__link desktop-nav__trigger ${
                  currentPath.startsWith('/services') ? 'desktop-nav__link--active' : ''
                }`}
                aria-expanded={servicesOpen}
                onClick={() => handleRouteClick('/services')}
              >
                <span>Services</span>
                <ChevronDown size={15} className={servicesOpen ? 'rotated' : ''} />
              </button>

              {servicesOpen && (
                <div className="desktop-dropdown-panel">
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      className={
                        currentPath === `/services/${service.slug}` ? 'dropdown-item--active' : ''
                      }
                      onClick={() => handleRouteClick(`/services/${service.slug}`)}
                    >
                      {service.title} <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className={`desktop-nav__link ${
                currentPath === '/portfolio' ? 'desktop-nav__link--active' : ''
              }`}
              onClick={() => handleRouteClick('/portfolio')}
            >
              Portfolio
            </button>
            <button
              type="button"
              className={`desktop-nav__link ${
                currentPath === '/about-us' ? 'desktop-nav__link--active' : ''
              }`}
              onClick={() => handleRouteClick('/about-us')}
            >
              About Us
            </button>
            <button
              type="button"
              className={`desktop-nav__link ${
                currentPath === '/contact' ? 'desktop-nav__link--active' : ''
              }`}
              onClick={() => handleRouteClick('/contact')}
            >
              Contact
            </button>
          </nav>

          <div className="main-header__actions">
            <button
              type="button"
              className="header-cta-pill"
              onClick={onOpenProposal}
            >
              Contact Us
            </button>
            <button
              type="button"
              className="menu-toggle-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="drawer-overlay" role="dialog" aria-label="Mobile navigation">
          <div className="container drawer-menu">
            <button
              type="button"
              className="drawer-link"
              onClick={() => handleRouteClick('/')}
            >
              Home
            </button>

            <div className="drawer-row">
              <button
                type="button"
                className="drawer-row__trigger"
                onClick={() => toggleGroup('services')}
              >
                <span>Services</span>
                <ChevronDown
                  size={18}
                  className={expandedGroup === 'services' ? 'rotated' : ''}
                />
              </button>
              {expandedGroup === 'services' && (
                <div className="drawer-sublinks">
                  <button type="button" onClick={() => handleRouteClick('/services')}>
                    All Services Overview <ArrowUpRight size={14} />
                  </button>
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => handleRouteClick(`/services/${service.slug}`)}
                    >
                      {service.shortTitle} <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="drawer-link"
              onClick={() => handleRouteClick('/portfolio')}
            >
              Portfolio
            </button>
            <button
              type="button"
              className="drawer-link"
              onClick={() => handleRouteClick('/about-us')}
            >
              About Us
            </button>
            <button
              type="button"
              className="drawer-link"
              onClick={() => handleRouteClick('/contact')}
            >
              Contact
            </button>

            <div className="drawer-footer-cta">
              <button
                type="button"
                className="btn-primary btn-primary--full"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenProposal();
                }}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
