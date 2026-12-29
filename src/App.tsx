import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { CaseStudyItem, SERVICES, ServiceItem } from './data/agencyData';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhoWeAre } from './components/WhoWeAre';
import { Testimonials } from './components/Testimonials';
import { ServicesGrid } from './components/ServicesGrid';
import { GrowthSystems } from './components/GrowthSystems';
import { DarkBanner } from './components/DarkBanner';
import { RecognitionPillars } from './components/RecognitionPillars';
import { TechMarquee } from './components/TechMarquee';
import { EngagementModels } from './components/EngagementModels';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { ScrollToTop } from './components/ScrollToTop';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { RoiCalculatorPage } from './pages/RoiCalculatorPage';

const normalizePath = (rawPath: string) => {
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
};

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('inzane-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [selectedCase, setSelectedCase] = useState<CaseStudyItem | null>(null);
  const [prefillTopic, setPrefillTopic] = useState<string | undefined>(undefined);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedCase) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedCase]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('inzane-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateRoute = (path: string) => {
    const target = normalizePath(path);
    if (target !== currentPath) {
      window.history.pushState({}, '', target);
      setCurrentPath(target);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenProposal = (topic?: string) => {
    if (topic) setPrefillTopic(topic);
    navigateRoute('/contact');
  };

  const handleSelectService = (service: ServiceItem) => {
    navigateRoute(`/services/${service.slug}`);
  };

  const matchedService = currentPath.startsWith('/services/')
    ? SERVICES.find((s) => `/services/${s.slug}` === currentPath)
    : undefined;

  useEffect(() => {
    const seoMap: Record<string, { title: string; desc: string }> = {
      '/': {
        title: 'inzane.marketing | Performance Marketing & Digital Growth Agency',
        desc: 'Sub-second web engineering, profit-driven Meta & Google Ads, automated GoHighLevel pipelines, and creative production under one roof.',
      },
      '/services': {
        title: 'Services | inzane.marketing',
        desc: 'Explore Web Development, Paid Ads Marketing, Email Marketing, GoHighLevel CRM automation, Video Editing, Graphic Design, and SEO by inzane.marketing.',
      },
      '/portfolio': {
        title: 'Portfolio & Case Studies | inzane.marketing',
        desc: 'Real client results across web development, Meta & Google Ads, GoHighLevel automation, and creative production.',
      },
      '/about-us': {
        title: 'About Us | inzane.marketing',
        desc: 'Meet the builders, media buyers, GoHighLevel architects, and creative designers behind inzane.marketing.',
      },
      '/our-team': {
        title: 'Our Team | inzane.marketing',
        desc: 'Meet Zain Bin Abid, Talha, Abdullah Abid, Abdul Basit, and Noman, the five specialists behind inzane.marketing.',
      },
      '/contact': {
        title: 'Contact Us | inzane.marketing',
        desc: 'Start a conversation with inzane.marketing. Reach us by phone, WhatsApp, email, or submit your project brief.',
      },
      '/privacy-policy': {
        title: 'Privacy Policy | inzane.marketing',
        desc: 'Read how inzane.marketing collects, uses, and protects your personal and project information.',
      },
      '/terms-and-conditions': {
        title: 'Terms & Conditions | inzane.marketing',
        desc: 'Review the Terms & Conditions for using inzane.marketing and partnering with our agency.',
      },
      '/roi-calculator': {
        title: 'ROI Calculator | inzane.marketing',
        desc: 'Estimate your monthly leads, orders, ROAS, and revenue growth from paid ads, web CRO, and GoHighLevel automation.',
      },
    };

    const meta = matchedService
      ? {
          title: `${matchedService.title} | inzane.marketing`,
          desc: matchedService.description,
        }
      : seoMap[currentPath] ?? seoMap['/'];

    const pageUrl = `https://inzane.marketing${currentPath === '/' ? '/' : currentPath}`;
    document.title = meta.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', meta.desc);
    setMeta('link[rel="canonical"]', 'href', pageUrl);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.desc);
    setMeta('meta[property="og:url"]', 'content', pageUrl);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.desc);
  }, [currentPath, matchedService]);

  const renderPage = () => {
    if (matchedService) {
      return (
        <ServiceDetailPage
          service={matchedService}
          onNavigateRoute={navigateRoute}
          onOpenProposal={handleOpenProposal}
        />
      );
    }

    switch (currentPath) {
      case '/services':
        return (
          <ServicesOverviewPage
            onNavigateRoute={navigateRoute}
            onOpenProposal={handleOpenProposal}
          />
        );
      case '/about-us':
        return (
          <AboutPage
            onNavigateRoute={navigateRoute}
            onOpenProposal={handleOpenProposal}
          />
        );
      case '/our-team':
        return (
          <TeamPage
            onNavigateRoute={navigateRoute}
            onOpenProposal={handleOpenProposal}
          />
        );
      case '/portfolio':
        return (
          <PortfolioPage
            onNavigateRoute={navigateRoute}
            onSelectCase={(cs) => setSelectedCase(cs)}
            onOpenProposal={handleOpenProposal}
          />
        );
      case '/contact':
        return (
          <ContactPage
            prefillTopic={prefillTopic}
            onNavigateRoute={navigateRoute}
          />
        );
      case '/privacy-policy':
        return <PrivacyPolicyPage onNavigateRoute={navigateRoute} />;
      case '/terms-and-conditions':
        return <TermsPage onNavigateRoute={navigateRoute} />;
      case '/roi-calculator':
        return (
          <RoiCalculatorPage
            onNavigateRoute={navigateRoute}
            onOpenProposal={handleOpenProposal}
          />
        );
      default:
        return (
          <>
            <Hero
              onOpenProposal={() => handleOpenProposal()}
              onExploreServices={() => navigateRoute('/services')}
            />
            <WhoWeAre onNavigateRoute={navigateRoute} />
            <ServicesGrid
              onSelectService={handleSelectService}
              onBookCall={(topic) => handleOpenProposal(topic)}
            />
            <GrowthSystems onOpenProposal={handleOpenProposal} />
            <RecognitionPillars />
            <TechMarquee />
            <EngagementModels onSelectModel={handleOpenProposal} />
            <DarkBanner onOpenProposal={() => handleOpenProposal()} />
            <Testimonials onOpenProposal={() => handleOpenProposal()} />
            <FaqSection onOpenProposal={() => handleOpenProposal()} />
          </>
        );
    }
  };

  return (
    <>
      <Preloader />
      <Header
        currentPath={currentPath}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateRoute={navigateRoute}
        onOpenProposal={() => handleOpenProposal()}
      />

      <main>{renderPage()}</main>

      <Footer onNavigateRoute={navigateRoute} />

      <DetailModal
        service={null}
        caseStudy={selectedCase}
        onClose={() => setSelectedCase(null)}
        onRequestProposal={(topic) => handleOpenProposal(topic)}
      />

      <ScrollToTop
        onScrollTop={() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0);
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      />
    </>
  );
}

export default App;
