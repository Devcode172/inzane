import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Film,
  Megaphone,
  Menu,
  Moon,
  Palette,
  Search,
  Sun,
  Workflow,
  X,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/agencyData';
import { InzaneLogo } from './InzaneLogo';
import './Header.css';

interface HeaderProps {
  currentPath: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigateRoute: (path: string) => void;
  onOpenProposal: () => void;
}

const serviceIcons: Record<ServiceItem['iconKey'], React.ReactNode> = {
  web: <Code2 size={16} color="#fb2000" />,
  meta: <Megaphone size={16} color="#fb2000" />,
  google: <Search size={16} color="#fb2000" />,
  ghl: <Workflow size={16} color="#fb2000" />,
  video: <Film size={16} color="#fb2000" />,
  design: <Palette size={16} color="#fb2000" />,
};

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  theme,
  onToggleTheme,
  onNavigateRoute,
  onOpenProposal,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header className={`site-header-wrap ${scrolled ? 'site-header-wrap--scrolled' : ''}`}>
      <div className="container main-header">
        <a
          href="/"
          className="brand-lockup"
          aria-label="inzane.marketing home"
          onClick={(e) => {
            e.preventDefault();
            handleRouteClick('/');
          }}
        >
          <InzaneLogo variant="full" theme={theme} size={36} />
        </a>

        {/* Clean Editorial Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main navigation">
          <button
            type="button"
            className={`desktop-nav__link ${
              currentPath === '/' ? 'desktop-nav__link--active' : ''
            }`}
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
              <ChevronDown size={14} className={servicesOpen ? 'rotated' : ''} />
            </button>

            {servicesOpen && (
              <div className="mega-dropdown">
                <div className="mega-dropdown__panel">
                  <div className="mega-spotlight">
                    <span className="mega-spotlight__eyebrow">CAPABILITIES</span>
                    <h3 className="mega-spotlight__title">Full-Stack Growth</h3>
                    <p className="mega-spotlight__desc">
                      Web engineering, paid ads, GoHighLevel CRM, and creative working as one system.
                    </p>
                    <button
                      type="button"
                      className="mega-spotlight__btn"
                      onClick={() => handleRouteClick('/services')}
                    >
                      <span>All Services</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div className="mega-services-grid">
                    {SERVICES.map((service) => {
                      const isActive = currentPath === `/services/${service.slug}`;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          className={`mega-service-row ${
                            isActive ? 'mega-service-row--active' : ''
                          }`}
                          onClick={() => handleRouteClick(`/services/${service.slug}`)}
                        >
                          <span className="mega-service-row__icon" aria-hidden="true">
                            {serviceIcons[service.iconKey]}
                          </span>
                          <span className="mega-service-row__text">
                            <span className="mega-service-row__title">{service.shortTitle}</span>
                            <span className="mega-service-row__sub">
                              {service.tags.slice(0, 2).join(' / ')}
                            </span>
                          </span>
                          <ArrowUpRight size={14} className="mega-service-row__arrow" />
                        </button>
                      );
                    })}
                  </div>
                </div>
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
            className="theme-toggle-btn"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="header-cta-pill"
            onClick={onOpenProposal}
          >
            <span>Contact Us</span>
            <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            className="menu-toggle-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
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
