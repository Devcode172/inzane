import { useEffect, useState } from 'react';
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
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';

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
      window.scrollTo({ top: 0, behavior: 'smooth' });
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    </>
  );
}

export default App;
