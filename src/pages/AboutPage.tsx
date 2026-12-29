import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Film,
  MapPin,
  Megaphone,
  ShieldCheck,
  Target,
  Workflow,
  Zap,
} from 'lucide-react';
import { DarkBanner } from '../components/DarkBanner';
import './Pages.css';
import './AboutPage.css';

interface AboutPageProps {
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

const PRINCIPLES = [
  {
    icon: <Zap size={22} color="#fb2000" />,
    title: 'No Silos, No Blame Shifting',
    description:
      'When your ad agency blames your website and your web developer blames your ads, nothing gets fixed. We own the landing page, the tracking, the ad creative, and the CRM follow-up together.',
  },
  {
    icon: <Target size={22} color="#fb2000" />,
    title: 'Fix Tracking Before Scaling Spend',
    description:
      'We never push budget into broken pixels. Before a campaign scales, we verify server-side Meta CAPI, Google Enhanced Conversions, GA4, and CRM deal-stage sync.',
  },
  {
    icon: <ShieldCheck size={22} color="#fb2000" />,
    title: 'Direct Access to the Builders',
    description:
      'You work directly with the developers, media buyers, and editors building your campaigns. No layers of account managers translating your feedback.',
  },
];

const POD_ROLES = [
  {
    icon: <Code2 size={20} color="#fb2000" />,
    title: 'Web & CRO Engineers',
    desc: 'Build fast custom-coded, WordPress, and Shopify pages designed to turn paid clicks into qualified leads.',
  },
  {
    icon: <Megaphone size={20} color="#fb2000" />,
    title: 'Meta & Google Buyers',
    desc: 'Manage daily budgets, negative keyword lists, creative testing matrices, and ROAS targets.',
  },
  {
    icon: <Workflow size={20} color="#fb2000" />,
    title: 'GoHighLevel Architects',
    desc: 'Wire up instant SMS/WhatsApp follow-ups, sales pipelines, and calendar booking automations.',
  },
  {
    icon: <Film size={20} color="#fb2000" />,
    title: 'Video & Brand Designers',
    desc: 'Edit UGC hooks, Reels, and static ad creatives on a 48-hour cycle to keep CPA low.',
  },
];

const CLIENT_STAGES = [
  {
    title: 'Startups',
    description:
      'You need to launch fast, test your offer in the market, and start generating real leads without burning runway on bloated retainers.',
    items: ['High-converting launch site', 'Initial Meta or Google campaign', 'Automated CRM lead capture'],
  },
  {
    title: 'Emerging Businesses',
    description:
      'You already have traction and a working offer, but inconsistent ad performance, slow landing pages, or missed follow-ups are holding back growth.',
    items: ['CRO landing page rebuilds', 'Weekly video & static ad testing', 'Full GoHighLevel pipeline setup'],
  },
  {
    title: 'Enterprises',
    description:
      'You need a reliable technical and media partner who can plug into your existing sales team, clean up attribution, and scale multi-channel spend.',
    items: ['Custom web & API integrations', 'Multi-market paid acquisition', 'Dedicated cross-functional pod'],
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigateRoute,
  onOpenProposal,
}) => {
  return (
    <div>
      <section className="ab-hero">
        <div className="container ab-hero-grid">
          <div>
            <nav className="page-hero__crumb" aria-label="Breadcrumb">
              <button type="button" onClick={() => onNavigateRoute('/')}>
                Home
              </button>
              <ChevronRight size={14} />
              <span>About Us</span>
            </nav>

            <h1 className="ab-hero-title">
              Built to Replace Slow Agencies With{' '}
              <span className="ab-hero-title__accent">One Accountable Team</span>
            </h1>

            <p className="ab-hero-sub">
              We started inzane.marketing because too many growing businesses were stuck coordinating
              separate freelancers for websites, ads, CRM automation, and video editing. We put all
              seven disciplines under one roof so everything moves faster and converts better.
            </p>

            <div className="ab-hero-actions">
              <button type="button" className="btn-primary" onClick={() => onOpenProposal()}>
                <span>Book a Strategy Call</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => onNavigateRoute('/portfolio')}
              >
                See Our Work
              </button>
            </div>
          </div>

          <aside className="ab-snapshot" aria-label="Agency snapshot">
            <div className="ab-snapshot__grid">
              <div className="ab-snapshot__cell">
                <strong>7</strong>
                <span>Core growth disciplines in-house</span>
              </div>
              <div className="ab-snapshot__cell">
                <strong>&lt; 90s</strong>
                <span>Automated CRM lead response</span>
              </div>
              <div className="ab-snapshot__cell">
                <strong>48h</strong>
                <span>Video &amp; ad creative sprint cycle</span>
              </div>
              <div className="ab-snapshot__cell">
                <strong>100%</strong>
                <span>Direct access to builders</span>
              </div>
            </div>

            <div className="ab-snapshot__note">
              <MapPin size={16} color="#fb2000" />
              <span>Based in Lahore, Pakistan. Partnering with brands worldwide.</span>
            </div>
          </aside>
        </div>
      </section>

      <section className="section ab-story">
        <div className="container ab-story-grid">
          <blockquote className="ab-story-quote">
            “Good marketing fails every day when it sends paid traffic to a slow website or an
            unanswered inbox.”
          </blockquote>

          <div className="ab-story-prose">
            <p>
              Most businesses do not have a traffic problem. They have a connection problem. Their
              Meta or Google ads bring in clicks, but the landing page takes four seconds to load,
              or the inquiry sits in an email inbox for six hours before anyone replies.
            </p>
            <p>
              That is why we work differently. Whether you hire us for a custom website, paid ads,
              GoHighLevel automation, or creative production, we look at the entire path from the
              first scroll in the feed to the booked call on your calendar.
            </p>
          </div>
        </div>
      </section>

      <section className="section ab-principles">
        <div className="container">
          <h2 className="section-heading">How We Work</h2>

          <div className="ab-principles-grid">
            {PRINCIPLES.map((item) => (
              <article key={item.title} className="ab-principle-card">
                <div className="ab-principle-card__icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section ab-pod">
        <div className="container">
          <div className="ab-pod-header">
            <h2 className="section-heading">Who Is Behind Your Growth</h2>
            <p className="ab-pod-sub">
              Every client account is supported by specialists across code, media buying,
              automation, and creative production.
            </p>
          </div>

          <div className="ab-pod-grid">
            {POD_ROLES.map((role) => (
              <article key={role.title} className="ab-pod-card">
                <div className="ab-pod-card__icon" aria-hidden="true">
                  {role.icon}
                </div>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section ab-stages">
        <div className="container">
          <h2 className="section-heading">Who We Partner With</h2>

          <div className="ab-stages-grid">
            {CLIENT_STAGES.map((stage) => (
              <article key={stage.title} className="ab-stage-card">
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
                <ul className="ab-stage-card__list">
                  {stage.items.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={15} color="#fb2000" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DarkBanner
        title="Ready to Work With One Accountable Team?"
        subtitle="Stop juggling separate freelancers for your website, ads, and CRM. Partner with a team that owns the full journey from click to closed sale."
        ctaText="Book a Strategy Call"
        onOpenProposal={() => onOpenProposal()}
      />
    </div>
  );
};
