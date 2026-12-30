import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { CaseStudyItem, FAQS, SERVICES, ServiceItem } from './data/agencyData';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhoWeAre } from './components/WhoWeAre';
import { Testimonials } from './components/Testimonials';
import { ServicesGrid } from './components/ServicesGrid';
import { DarkBanner } from './components/DarkBanner';
import { TechMarquee } from './components/TechMarquee';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { ScrollToTop } from './components/ScrollToTop';

const ServicesOverviewPage = lazy(() =>
  import('./pages/ServicesOverviewPage').then((m) => ({ default: m.ServicesOverviewPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const TeamPage = lazy(() =>
  import('./pages/TeamPage').then((m) => ({ default: m.TeamPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const RoiCalculatorPage = lazy(() =>
  import('./pages/RoiCalculatorPage').then((m) => ({ default: m.RoiCalculatorPage }))
);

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
    const seoMap: Record<string, { title: string; desc: string; keywords: string; label?: string }> = {
      '/': {
        title: 'inzane.marketing | Performance Marketing & Web Development Agency',
        desc: 'Full-stack digital growth agency for custom, WordPress & Shopify web development, Meta & Google Ads, Email Marketing, GoHighLevel CRM, SEO, and video production.',
        keywords:
          'performance marketing and web development agency, gohighlevel automation and paid ads agency, full stack digital growth agency, custom website and paid ads agency',
      },
      '/services': {
        title: 'Digital Marketing & Web Services | inzane.marketing',
        desc: 'Explore 7 core growth services: Web Development, Paid Ads Marketing, Email Marketing, GoHighLevel CRM, Video Editing, Graphic Design, and SEO.',
        keywords:
          'digital marketing and web development services, paid ads and crm automation agency, wordpress shopify and seo agency, full service growth marketing',
        label: 'Services',
      },
      '/services/web-development': {
        title: 'Custom, WordPress & Shopify Web Development | inzane.marketing',
        desc: 'Fast, conversion-focused websites built in custom code, WordPress, and Shopify. Engineered for speed, mobile UX, SEO, and lead generation.',
        keywords:
          'custom wordpress and shopify web development, high converting landing page development, fast custom coded website for businesses, ecommerce shopify store development agency',
        label: 'Web Development',
      },
      '/services/paid-ad-marketing': {
        title: 'Paid Ads Marketing (Meta, TikTok & Google Ads) | inzane.marketing',
        desc: 'Profit-driven Facebook Ads, Instagram Ads, TikTok Ads, and Google Ads management with server-side CAPI tracking and creative testing.',
        keywords:
          'facebook instagram tiktok and google ads agency, meta ads management with capi tracking, high roas paid ads marketing agency, performance media buying agency',
        label: 'Paid Ads Marketing',
      },
      '/services/email-marketing': {
        title: 'Email Marketing & Klaviyo Retention Flows | inzane.marketing',
        desc: 'Automated Klaviyo email marketing, abandoned cart recovery, welcome sequences, and segmented campaigns that turn subscribers into repeat buyers.',
        keywords:
          'klaviyo email marketing agency for ecommerce, automated email flows and cart recovery, retention email marketing specialist, klaviyo welcome and winback sequences',
        label: 'Email Marketing',
      },
      '/services/gohighlevel': {
        title: 'GoHighLevel CRM & Funnel Automation Experts | inzane.marketing',
        desc: 'Complete GoHighLevel setup, automated SMS and WhatsApp follow-ups, booking calendars, and sales pipelines built for sub-90s lead response.',
        keywords:
          'gohighlevel crm setup and automation expert, gohighlevel funnel and whatsapp automation, gohighlevel lead follow up pipelines, ghl agency automation',
        label: 'GoHighLevel Automation',
      },
      '/services/video-editing': {
        title: 'Performance Video Editing & Ad Creatives | inzane.marketing',
        desc: 'Scroll-stopping ad video editing, Reels, TikTok hooks, and UGC edits designed to boost watch time and lower cost per acquisition.',
        keywords:
          'performance video editing for meta and tiktok ads, ugc ad video editor for ecommerce, short form reels ad editing service, video ad creative production',
        label: 'Video Editing',
      },
      '/services/graphic-design': {
        title: 'Graphic Design & Ad Creative Production | inzane.marketing',
        desc: 'High-converting static ad creatives, brand identity systems, social media visuals, and landing page graphics built for modern brands.',
        keywords:
          'static ad creative design for facebook ads, conversion focused brand and ad design, social media ad graphic designer, ecommerce ad creative design',
        label: 'Graphic Design',
      },
      '/services/seo': {
        title: 'SEO Services: Keyword Research, Speed & Guest Posting | inzane.marketing',
        desc: 'Technical SEO, buyer-intent keyword research, Core Web Vitals speed optimization, and authority guest posting to grow organic Google rankings.',
        keywords:
          'technical seo keyword research and guest posting, core web vitals speed optimization service, white hat guest posting and seo agency, buyer intent seo services',
        label: 'SEO',
      },
      '/portfolio': {
        title: 'Client Portfolio & Case Studies | inzane.marketing',
        desc: 'See real client results across custom web development, Paid Ads Marketing, GoHighLevel automation, and creative production.',
        keywords:
          'performance marketing case studies, meta ads and shopify roas results, gohighlevel crm case studies, web development portfolio',
        label: 'Portfolio',
      },
      '/about-us': {
        title: 'About Us | Full-Stack Growth Agency | inzane.marketing',
        desc: 'Learn how inzane.marketing unites web developers, media buyers, GoHighLevel specialists, and designers under one accountable roof.',
        keywords:
          'about inzane marketing, in house web development and paid ads agency, lahore digital marketing agency global clients',
        label: 'About Us',
      },
      '/our-team': {
        title: 'Our Team | Meet Our Specialists | inzane.marketing',
        desc: 'Meet Zain Bin Abid, Talha, Abdullah Abid, Abdul Basit, and Noman Amir: our in-house team for paid ads, WordPress, Shopify, SEO, GoHighLevel, custom web dev, and design.',
        keywords:
          'inzane marketing team, paid ads strategist zain bin abid, wordpress shopify seo specialist talha, gohighlevel expert abdullah abid, custom web developer abdul basit, video editor noman amir',
        label: 'Our Team',
      },
      '/contact': {
        title: 'Contact Us | Book a Strategy Call | inzane.marketing',
        desc: 'Get in touch with inzane.marketing via WhatsApp (+92 306 778 8910), email, or our project brief form for web, ads, CRM, SEO, or creative work.',
        keywords:
          'contact inzane marketing, book digital marketing strategy call, hire gohighlevel and paid ads agency, hire custom wordpress shopify developer',
        label: 'Contact Us',
      },
      '/privacy-policy': {
        title: 'Privacy Policy | inzane.marketing',
        desc: 'Read how inzane.marketing collects, uses, stores, and protects your personal and project information.',
        keywords: 'inzane marketing privacy policy, client data protection',
        label: 'Privacy Policy',
      },
      '/terms-and-conditions': {
        title: 'Terms & Conditions | inzane.marketing',
        desc: 'Review the Terms & Conditions for using inzane.marketing and partnering with our digital growth agency.',
        keywords: 'inzane marketing terms and conditions, agency service terms',
        label: 'Terms & Conditions',
      },
      '/roi-calculator': {
        title: 'Free Marketing & Paid Ads ROI Calculator | inzane.marketing',
        desc: 'Estimate your monthly leads, orders, ROAS, and net revenue lift from Paid Ads, Web CRO, and GoHighLevel CRM automation.',
        keywords:
          'free paid ads roi and roas calculator, marketing funnel conversion rate calculator, meta and google ads roas estimator, lead generation roi calculator',
        label: 'ROI Calculator',
      },
    };

    const meta =
      seoMap[currentPath] ??
      (matchedService
        ? {
            title: `${matchedService.title} | inzane.marketing`,
            desc: matchedService.description,
            keywords: matchedService.tags.join(', '),
            label: matchedService.shortTitle,
          }
        : seoMap['/']);

    const pageUrl = `https://inzane.marketing${currentPath === '/' ? '/' : currentPath}`;
    document.title = meta.title;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', meta.desc);
    setMeta('meta[name="keywords"]', 'content', meta.keywords);
    setMeta('link[rel="canonical"]', 'href', pageUrl);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.desc);
    setMeta('meta[property="og:url"]', 'content', pageUrl);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.desc);

    // Update dynamic route JSON-LD schema
    const graph: Record<string, unknown>[] = [];

    if (currentPath !== '/') {
      const crumbs: Array<{ '@type': string; position: number; name: string; item: string }> = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://inzane.marketing/' },
      ];
      if (matchedService) {
        crumbs.push({
          '@type': 'ListItem',
          position: 2,
          name: 'Services',
          item: 'https://inzane.marketing/services',
        });
        crumbs.push({
          '@type': 'ListItem',
          position: 3,
          name: matchedService.shortTitle,
          item: pageUrl,
        });
      } else if (currentPath === '/our-team') {
        crumbs.push({
          '@type': 'ListItem',
          position: 2,
          name: 'About Us',
          item: 'https://inzane.marketing/about-us',
        });
        crumbs.push({
          '@type': 'ListItem',
          position: 3,
          name: 'Our Team',
          item: pageUrl,
        });
      } else if (meta.label) {
        crumbs.push({
          '@type': 'ListItem',
          position: 2,
          name: meta.label,
          item: pageUrl,
        });
      }
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: crumbs,
      });
    }

    if (currentPath === '/') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    } else if (matchedService) {
      graph.push({
        '@type': 'Service',
        name: matchedService.title,
        description: meta.desc,
        url: pageUrl,
        provider: {
          '@id': 'https://inzane.marketing/#organization',
        },
        areaServed: 'Worldwide',
      });
    } else if (currentPath === '/roi-calculator') {
      graph.push({
        '@type': 'SoftwareApplication',
        name: 'inzane.marketing ROI Calculator',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: pageUrl,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      });
    }

    let scriptEl = document.getElementById('route-schema') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'route-schema';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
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
      case '/':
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
            <TechMarquee />
            <DarkBanner onOpenProposal={() => handleOpenProposal()} />
            <Testimonials onOpenProposal={() => handleOpenProposal()} />
            <FaqSection onOpenProposal={() => handleOpenProposal()} />
          </>
        );
      default:
        return (
          <section className="section">
            <div
              className="container"
              style={{
                textAlign: 'center',
                paddingBlock: 'clamp(4rem, 10vw, 7rem)',
                maxWidth: '560px',
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3rem, 8vw, 5rem)',
                  fontWeight: 800,
                  lineHeight: 1,
                  color: 'var(--color-accent)',
                }}
              >
                404
              </p>
              <h1 style={{ marginTop: '0.75rem', fontSize: 'clamp(1.75rem, 3.5vw, 2.35rem)' }}>
                Page Not Found
              </h1>
              <p style={{ marginTop: '0.85rem', color: 'var(--color-body)', lineHeight: 1.65 }}>
                The page you are looking for does not exist or may have been moved.
              </p>
              <div style={{ marginTop: '1.75rem' }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => navigateRoute('/')}
                >
                  Go Home
                </button>
              </div>
            </div>
          </section>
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

      <main>
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>{renderPage()}</Suspense>
      </main>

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
