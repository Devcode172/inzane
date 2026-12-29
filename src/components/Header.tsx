import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  Code2,
  Film,
  Mail,
  Megaphone,
  Menu,
  Moon,
  Palette,
  Search,
  Sun,
  Users,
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
  ads: <Megaphone size={16} color="#fb2000" />,
  email: <Mail size={16} color="#fb2000" />,
  ghl: <Workflow size={16} color="#fb2000" />,
  video: <Film size={16} color="#fb2000" />,
  design: <Palette size={16} color="#fb2000" />,
  seo: <Search size={16} color="#fb2000" />,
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
  const [toolsOpen, setToolsOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleRouteClick = (path: string) => {
    setMenuOpen(false);
    setServicesOpen(false);
    setToolsOpen(false);
    setAboutOpen(false);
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

          <div
            className="desktop-nav__dropdown"
            onMouseEnter={() => setToolsOpen(true)}
            onMouseLeave={() => setToolsOpen(false)}
          >
            <button
              type="button"
              className={`desktop-nav__link desktop-nav__trigger ${
                currentPath === '/roi-calculator' ? 'desktop-nav__link--active' : ''
              }`}
              aria-expanded={toolsOpen}
              onClick={() => handleRouteClick('/roi-calculator')}
            >
              <span>Tools</span>
              <ChevronDown size={14} className={toolsOpen ? 'rotated' : ''} />
            </button>

            {toolsOpen && (
              <div className="mega-dropdown mega-dropdown--compact">
                <div className="mega-dropdown__panel mega-dropdown__panel--compact">
                  <div className="mega-spotlight">
                    <h3 className="mega-spotlight__title">Growth Tools</h3>
                    <p className="mega-spotlight__desc">
                      Free interactive calculators to plan your ad spend, funnel conversion rates, and ROI.
                    </p>
                  </div>

                  <div className="mega-tools-list">
                    <button
                      type="button"
                      className={`mega-service-row ${
                        currentPath === '/roi-calculator' ? 'mega-service-row--active' : ''
                      }`}
                      onClick={() => handleRouteClick('/roi-calculator')}
                    >
                      <span className="mega-service-row__icon" aria-hidden="true">
                        <Calculator size={16} color="#fb2000" />
                      </span>
                      <span className="mega-service-row__text">
                        <span className="mega-service-row__title">ROI Calculator</span>
                        <span className="mega-service-row__sub">
                          Paid Ads / Funnel ROAS Estimator
                        </span>
                      </span>
                      <ArrowUpRight size={14} className="mega-service-row__arrow" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div
            className="desktop-nav__dropdown"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              className={`desktop-nav__link desktop-nav__trigger ${
                currentPath === '/about-us' || currentPath === '/our-team'
                  ? 'desktop-nav__link--active'
                  : ''
              }`}
              aria-expanded={aboutOpen}
              onClick={() => handleRouteClick('/about-us')}
            >
              <span>About Us</span>
              <ChevronDown size={14} className={aboutOpen ? 'rotated' : ''} />
            </button>

            {aboutOpen && (
              <div className="mega-dropdown mega-dropdown--compact">
                <div className="mega-dropdown__panel mega-dropdown__panel--compact">
                  <div className="mega-spotlight">
                    <h3 className="mega-spotlight__title">About inzane.marketing</h3>
                    <p className="mega-spotlight__desc">
                      Learn how our agency operates and meet the five specialists driving every campaign.
                    </p>
                  </div>

                  <div className="mega-tools-list">
                    <button
                      type="button"
                      className={`mega-service-row ${
                        currentPath === '/our-team' ? 'mega-service-row--active' : ''
                      }`}
                      onClick={() => handleRouteClick('/our-team')}
                    >
                      <span className="mega-service-row__icon" aria-hidden="true">
                        <Users size={16} color="#fb2000" />
                      </span>
                      <span className="mega-service-row__text">
                        <span className="mega-service-row__title">Our Team</span>
                        <span className="mega-service-row__sub">
                          Meet the 5 People Behind Your Growth
                        </span>
                      </span>
                      <ArrowUpRight size={14} className="mega-service-row__arrow" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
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
              <div className="drawer-row__head">
                <button
                  type="button"
                  className={`drawer-row__link ${
                    currentPath.startsWith('/services') ? 'drawer-row__link--active' : ''
                  }`}
                  onClick={() => handleRouteClick('/services')}
                >
                  Services
                </button>
                <button
                  type="button"
                  className="drawer-row__toggle"
                  aria-label="Toggle Services submenu"
                  aria-expanded={expandedGroup === 'services'}
                  onClick={() => toggleGroup('services')}
                >
                  <ChevronDown
                    size={18}
                    className={expandedGroup === 'services' ? 'rotated' : ''}
                  />
                </button>
              </div>
              {expandedGroup === 'services' && (
                <div className="drawer-sublinks">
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

            <div className="drawer-row">
              <div className="drawer-row__head">
                <button
                  type="button"
                  className={`drawer-row__link ${
                    currentPath === '/roi-calculator' ? 'drawer-row__link--active' : ''
                  }`}
                  onClick={() => handleRouteClick('/roi-calculator')}
                >
                  Tools
                </button>
                <button
                  type="button"
                  className="drawer-row__toggle"
                  aria-label="Toggle Tools submenu"
                  aria-expanded={expandedGroup === 'tools'}
                  onClick={() => toggleGroup('tools')}
                >
                  <ChevronDown
                    size={18}
                    className={expandedGroup === 'tools' ? 'rotated' : ''}
                  />
                </button>
              </div>
              {expandedGroup === 'tools' && (
                <div className="drawer-sublinks">
                  <button type="button" onClick={() => handleRouteClick('/roi-calculator')}>
                    ROI Calculator <ArrowUpRight size={14} />
                  </button>
                </div>
              )}
            </div>
            <div className="drawer-row">
              <div className="drawer-row__head">
                <button
                  type="button"
                  className={`drawer-row__link ${
                    currentPath === '/about-us' || currentPath === '/our-team'
                      ? 'drawer-row__link--active'
                      : ''
                  }`}
                  onClick={() => handleRouteClick('/about-us')}
                >
                  About Us
                </button>
                <button
                  type="button"
                  className="drawer-row__toggle"
                  aria-label="Toggle About Us submenu"
                  aria-expanded={expandedGroup === 'about'}
                  onClick={() => toggleGroup('about')}
                >
                  <ChevronDown
                    size={18}
                    className={expandedGroup === 'about' ? 'rotated' : ''}
                  />
                </button>
              </div>
              {expandedGroup === 'about' && (
                <div className="drawer-sublinks">
                  <button type="button" onClick={() => handleRouteClick('/our-team')}>
                    Our Team <ArrowUpRight size={14} />
                  </button>
                </div>
              )}
            </div>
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
