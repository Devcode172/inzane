import React from 'react';
import {
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { DarkBanner } from '../components/DarkBanner';
import './Pages.css';
import './TeamPage.css';

interface TeamPageProps {
  onNavigateRoute: (path: string) => void;
  onOpenProposal: (topic?: string) => void;
}

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  focus: string[];
  upworkUrl?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Zain Bin Abid',
    role: 'Paid Media & Social Ads Strategist',
    bio: 'Plans and manages paid ad campaigns across Facebook, Instagram, TikTok, and Google Ads with a focus on qualified leads and profitable scaling.',
    focus: ['Facebook & IG Ads', 'TikTok Ads', 'Google Ads'],
    upworkUrl: 'https://www.upwork.com/freelancers/metabusinesssuiteexpert?mp_source=share',
  },
  {
    name: 'Talha',
    role: 'WordPress, Shopify & SEO Specialist',
    bio: 'Builds fast WordPress sites and Shopify stores, and leads keyword research, speed optimization, and guest posting for steady organic growth.',
    focus: ['WordPress', 'Shopify', 'Technical SEO'],
    upworkUrl: 'https://www.upwork.com/freelancers/~01595fd30e14352bfa?mp_source=share',
  },
  {
    name: 'Abdullah Abid',
    role: 'GoHighLevel & Email Marketing Specialist',
    bio: 'Builds GoHighLevel pipelines, automated SMS and WhatsApp follow-ups, and Klaviyo email flows so every lead gets converted.',
    focus: ['GoHighLevel', 'Klaviyo', 'CRM Automation'],
    upworkUrl: 'https://www.upwork.com/freelancers/~01bf88d118f319283c?mp_source=share',
  },
  {
    name: 'Abdul Basit',
    role: 'Custom Web & Application Developer',
    bio: 'Engineers bespoke websites and web applications from scratch across multiple programming languages, built for speed and reliability.',
    focus: ['Custom Code', 'Web Apps', 'API Integrations'],
    upworkUrl: 'https://www.upwork.com/freelancers/~015c024e39508e9a44',
  },
  {
    name: 'Noman',
    role: 'Video Production & Brand Designer',
    bio: 'Produces performance ad videos, Reels, and UGC edits alongside clean static ad creatives and brand visuals that improve click-through rates.',
    focus: ['Video Editing', 'Ad Creatives', 'Brand Design'],
  },
];

const TEAM_STANDARDS = [
  {
    icon: <Users size={20} color="#fb2000" />,
    title: 'You Talk Directly to the People Doing the Work',
    description:
      'There are no layers of middlemen translating your feedback. When you have a question about an ad, a landing page, or a video edit, you speak directly with the person building it.',
  },
  {
    icon: <Zap size={20} color="#fb2000" />,
    title: 'Everything Moves Together Under One Roof',
    description:
      'Our developers, media buyer, GoHighLevel specialist, and designer sit on the same team. That means your ads, website pages, and CRM follow-ups always stay in sync.',
  },
  {
    icon: <ShieldCheck size={20} color="#fb2000" />,
    title: 'Honest Work Focused on Real Results',
    description:
      'We do not hide behind confusing reports. Every campaign, store, and automation we ship is measured by leads, booked calls, and revenue.',
  },
];

const OrangeManAvatar: React.FC<{ name: string }> = ({ name }) => (
  <div className="team-avatar" aria-label={`${name} avatar`}>
    <svg
      viewBox="0 0 80 80"
      width="64"
      height="64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="40" cy="29" r="13" fill="#fb2000" />
      <path
        d="M18 68C18 55.2975 27.8497 45.5 40 45.5C52.1503 45.5 62 55.2975 62 68"
        fill="#fb2000"
      />
    </svg>
  </div>
);

export const TeamPage: React.FC<TeamPageProps> = ({
  onNavigateRoute,
  onOpenProposal,
}) => {
  return (
    <div>
      <section className="tm-hero">
        <div className="container">
          <nav className="page-hero__crumb" aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigateRoute('/')}>
              Home
            </button>
            <ChevronRight size={14} />
            <button type="button" onClick={() => onNavigateRoute('/about-us')}>
              About Us
            </button>
            <ChevronRight size={14} />
            <span>Our Team</span>
          </nav>

          <div className="tm-hero-grid">
            <div>
              <h1 className="tm-hero-title">
                The People{' '}
                <span className="tm-hero-title__accent">Behind inzane.marketing</span>
              </h1>
              <p className="tm-hero-sub">
                We are a hands-on team of five specialists. Instead of passing your project around
                to strangers or outsourcing the work, the people you see here are the ones planning
                your ads, writing your code, setting up your CRM, and editing your creatives.
              </p>

              <div className="tm-hero-actions">
                <button type="button" className="btn-primary" onClick={() => onOpenProposal()}>
                  <span>Talk to Our Team</span>
                  <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => onNavigateRoute('/services')}
                >
                  View Our Services
                </button>
              </div>
            </div>

            <aside className="tm-hero-stats" aria-label="Team highlights">
              <div className="tm-stat-box">
                <strong>5</strong>
                <span>Core specialists on your account</span>
              </div>
              <div className="tm-stat-box">
                <strong>7</strong>
                <span>Marketing &amp; web services in-house</span>
              </div>
              <div className="tm-stat-box">
                <strong>100%</strong>
                <span>In-house execution, zero outsourcing</span>
              </div>
              <div className="tm-stat-box">
                <strong>&lt; 24h</strong>
                <span>Direct replies and fast turnaround</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section tm-roster-section">
        <div className="container">
          <div className="tm-section-head">
            <h2 className="section-heading">Meet Our Team</h2>
            <p className="tm-section-sub">
              Each person owns a clear part of your growth setup, so nothing falls through the
              cracks between design, development, ads, and follow-up.
            </p>
          </div>

          <div className="tm-grid">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="tm-card">
                {member.upworkUrl && (
                  <a
                    href={member.upworkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="tm-card__upwork"
                    title={`View ${member.name} on Upwork`}
                    aria-label={`View ${member.name} on Upwork`}
                  >
                    <img
                      src="/upwork-logo.png"
                      alt={`${member.name} Upwork profile`}
                      width={34}
                      height={34}
                      loading="lazy"
                      decoding="async"
                      className="tm-card__upwork-img"
                    />
                  </a>
                )}

                <OrangeManAvatar name={member.name} />

                <div className="tm-card__body">
                  <h3 className="tm-card__name">{member.name}</h3>
                  <p className="tm-card__role">{member.role}</p>
                  <p className="tm-card__bio">{member.bio}</p>
                </div>

                <div className="tm-card__focus" aria-label={`${member.name} focus areas`}>
                  {member.focus.map((item) => (
                    <span key={item} className="tm-card__chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tm-standards-section">
        <div className="container">
          <h2 className="section-heading">What It Is Like Working With Us</h2>

          <div className="tm-standards-grid">
            {TEAM_STANDARDS.map((item) => (
              <article key={item.title} className="tm-standard-card">
                <div className="tm-standard-card__icon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DarkBanner
        title="Want Our 5 Specialists Working on Your Growth?"
        subtitle="Reach out and tell us what you are building. You will speak directly with the people who will handle your ads, website, CRM, and creative."
        ctaText="Message Our Team"
        onOpenProposal={() => onOpenProposal()}
      />
    </div>
  );
};
