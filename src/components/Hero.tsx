import React from 'react';
import { ArrowUpRight, Code2, Megaphone, Sparkles, Workflow } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onOpenProposal: () => void;
  onExploreServices: () => void;
}

const PLATFORM_LOGOS = [
  {
    name: 'Shopify Plus',
    role: 'eCommerce Scale',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M17.8 5.9C17.7 5.7 17.5 5.6 17.3 5.6C17.1 5.6 15.6 5.5 15.6 5.5C15.6 5.5 14.3 4.2 14.1 4C13.9 3.8 13.5 3.9 13.4 3.9C13.4 3.9 13 4 12.4 4.2C12 3.1 11.2 2.1 9.9 2.1H9.6C9.1 1.6 8.5 1.4 8 1.4C5.4 1.5 4.2 4.6 3.8 6.4L2 7C1.5 7.2 1.5 7.2 1.4 7.7L0.4 19.3L14.5 22L20.5 20.5L17.8 5.9Z"
          transform="translate(1.5 0.5) scale(0.95)"
          fill="#95BF47"
        />
        <path
          d="M17.3 5.6C17.1 5.6 15.6 5.5 15.6 5.5C15.6 5.5 14.3 4.2 14.1 4C14 3.9 13.8 3.9 13.7 3.9V21.8L20.5 20.5L17.8 5.9C17.7 5.7 17.5 5.6 17.3 5.6Z"
          transform="translate(1.5 0.5) scale(0.95)"
          fill="#5E8E3E"
        />
        <path
          d="M10.4 8.7L9.8 10.7C9.8 10.7 9.1 10.3 8.3 10.3C7.1 10.4 7.1 11.1 7.1 11.3C7.2 12.3 9.7 12.6 9.9 14.9C10 16.7 8.9 17.9 7.3 18C5.4 18.1 4.3 17 4.3 17L4.7 15.2C4.7 15.2 5.8 16 6.6 16C7.2 16 7.4 15.5 7.4 15.2C7.3 13.9 5.3 14 5.1 11.9C5 10.1 6.2 8.3 8.7 8.2C9.7 8.1 10.4 8.7 10.4 8.7Z"
          transform="translate(1.5 0.5) scale(0.95)"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    name: 'Meta Partner',
    role: 'Paid Social & CAPI',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="metaGrad" x1="2" y1="12" x2="22" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0081FB" />
            <stop offset="50%" stopColor="#0064E0" />
            <stop offset="100%" stopColor="#0052CC" />
          </linearGradient>
        </defs>
        <path
          d="M16.92 6.5C15.1 6.5 13.72 7.82 12.66 9.52C11.42 7.56 10.02 6.5 7.98 6.5C4.76 6.5 2.4 9.52 2.4 13.16C2.4 15.88 3.92 17.6 6.18 17.6C8.08 17.6 9.38 16.58 11.16 13.52L12.06 11.96L12.96 13.52C14.74 16.58 16.04 17.6 17.94 17.6C20.2 17.6 21.6 15.88 21.6 13.16C21.6 9.52 19.86 6.5 16.92 6.5ZM9.62 12.56C8.16 14.9 7.28 15.56 6.24 15.56C5.08 15.56 4.44 14.66 4.44 13.14C4.44 10.68 5.84 8.54 7.92 8.54C9.24 8.54 10.16 9.48 11.24 11.34L10.36 12.82L9.62 12.56ZM17.88 15.56C16.84 15.56 15.96 14.9 14.5 12.56L13.76 11.34C14.84 9.48 15.76 8.54 17.08 8.54C19.16 8.54 19.56 10.68 19.56 13.14C19.56 14.66 18.92 15.56 17.88 15.56Z"
          fill="url(#metaGrad)"
        />
      </svg>
    ),
  },
  {
    name: 'Google Ads',
    role: 'Search & PMax',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M14.3 4.4L20.3 15.8C20.9 17 20.4 18.5 19.2 19.1C18 19.7 16.5 19.2 15.9 18L9.9 6.6C9.3 5.4 9.8 3.9 11 3.3C12.2 2.7 13.7 3.2 14.3 4.4Z"
          fill="#4285F4"
        />
        <path
          d="M9.7 4.4L3.7 15.8C3.1 17 3.6 18.5 4.8 19.1C6 19.7 7.5 19.2 8.1 18L14.1 6.6C14.7 5.4 14.2 3.9 13 3.3C11.8 2.7 10.3 3.2 9.7 4.4Z"
          fill="#FBBC05"
        />
        <circle cx="6.1" cy="17.1" r="2.7" fill="#34A853" />
      </svg>
    ),
  },
  {
    name: 'GoHighLevel',
    role: 'CRM & Automation',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.5L16.5 7.2H13.8V19.5H10.2V7.2H7.5L12 2.5Z"
          fill="#188BF6"
        />
        <path
          d="M5.6 9.5L9.2 13.2H7.1V19.5H4.1V13.2H2L5.6 9.5Z"
          fill="#10B981"
        />
        <path
          d="M18.4 9.5L22 13.2H19.9V19.5H16.9V13.2H14.8L18.4 9.5Z"
          fill="#F59E0B"
        />
      </svg>
    ),
  },
  {
    name: 'WordPress',
    role: 'CMS & Speed',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2C6.486 2 2 6.486 2 12C2 17.514 6.486 22 12 22C17.514 22 22 17.514 22 12C22 6.486 17.514 2 12 2ZM3.5 12C3.5 10.74 3.78 9.55 4.27 8.48L8.53 20.15C5.53 18.7 3.5 15.6 3.5 12ZM12 20.5C11.16 20.5 10.35 20.38 9.59 20.15L12.15 12.71L14.77 19.89C14.79 19.93 14.81 19.97 14.83 20.01C13.94 20.33 12.99 20.5 12 20.5ZM13.17 8.03C13.68 8 14.14 7.95 14.14 7.95C14.6 7.89 14.55 7.22 14.09 7.25C14.09 7.25 12.71 7.36 11.82 7.36C10.98 7.36 9.58 7.25 9.58 7.25C9.12 7.22 9.07 7.92 9.53 7.95C9.53 7.95 9.96 8 10.42 8.03L11.74 11.65L9.89 17.21L6.81 8.03C7.33 8 7.79 7.95 7.79 7.95C8.25 7.89 8.2 7.22 7.74 7.25C7.74 7.25 6.36 7.36 5.47 7.36C5.31 7.36 5.12 7.35 4.92 7.34C6.44 5.03 9.04 3.5 12 3.5C14.21 3.5 16.22 4.35 17.73 5.73C17.69 5.73 17.65 5.72 17.61 5.72C16.77 5.72 16.17 6.45 16.17 7.23C16.17 7.93 16.58 8.53 17.01 9.23C17.34 9.8 17.72 10.53 17.72 11.58C17.72 12.31 17.44 13.16 17.07 14.34L16.22 17.18L13.17 8.03ZM16.26 19.37L18.88 11.79C19.37 10.57 19.53 9.59 19.53 8.72C19.53 8.4 19.51 8.11 19.47 7.84C20.12 9.08 20.5 10.49 20.5 12C20.5 15.16 18.77 17.91 16.26 19.37Z"
          fill="#21759B"
        />
      </svg>
    ),
  },
  {
    name: 'React & Next.js',
    role: 'Custom Web Apps',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#00D8FF" />
        <ellipse cx="12" cy="12" rx="9.2" ry="3.8" stroke="#00D8FF" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.2" ry="3.8" transform="rotate(60 12 12)" stroke="#00D8FF" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9.2" ry="3.8" transform="rotate(120 12 12)" stroke="#00D8FF" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenProposal, onExploreServices }) => {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-stage">
        {/* Floating glassmorphic tiles flanking the hero */}
        <div className="hero-float hero-float--left-top" aria-hidden="true">
          <div className="glass-tile">
            <Megaphone size={26} color="#fb2000" />
            <span>Meta Ads</span>
          </div>
        </div>
        <div className="hero-float hero-float--left-bottom" aria-hidden="true">
          <div className="glass-tile">
            <Code2 size={24} color="#fb2000" />
            <span>Web Dev</span>
          </div>
        </div>
        <div className="hero-float hero-float--right-top" aria-hidden="true">
          <div className="glass-tile">
            <Workflow size={26} color="#fb2000" />
            <span>GoHighLevel</span>
          </div>
        </div>
        <div className="hero-float hero-float--right-bottom" aria-hidden="true">
          <div className="glass-tile">
            <Sparkles size={24} color="#fb2000" />
            <span>Google Ads</span>
          </div>
        </div>

        <div className="hero-content">
          <span className="hero-pill">
            <span className="hero-pill__dot" />
            Startups • Emerging Businesses • Enterprises
          </span>

          <h1 className="hero-title">
            Performance Marketing &amp; Digital Growth{' '}
            <span className="hero-title__accent">Engineered to Scale</span>
          </h1>

          <p className="hero-subtitle">
            We build the complete growth engine, uniting sub-second web engineering, profit-driven
            Meta &amp; Google Ads, automated GoHighLevel pipelines, and thumb-stopping creative to
            scale your pipeline predictably.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn-primary hero-cta" onClick={onOpenProposal}>
              Talk to an Expert
            </button>
            <button
              type="button"
              className="hero-secondary-link"
              onClick={onExploreServices}
            >
              Explore Services <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Signature Promodo Vertical-Ribbed Frosted Scarlet Band */}
      <div className="hero-ribbed-band ribbed-scarlet-band">
        <div className="hero-ribbed-band__fade" aria-hidden="true" />
        <div className="container hero-ribbed-band__inner">
          <span className="hero-ribbed-band__eyebrow">PLATFORMS WE MASTER &amp; SCALE</span>
          <div className="hero-partner-logos">
            {PLATFORM_LOGOS.map((item) => (
              <div key={item.name} className="hero-platform-card">
                <span className="hero-platform-card__badge">{item.icon}</span>
                <div className="hero-platform-card__meta">
                  <span className="hero-platform-card__name">{item.name}</span>
                  <span className="hero-platform-card__role">{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
