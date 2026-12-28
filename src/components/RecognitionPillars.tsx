import React from 'react';
import { CheckCircle2, Cpu, Gauge, Layers, ShieldCheck, Target } from 'lucide-react';
import './RecognitionPillars.css';

const ADVANTAGE_PILLARS = [
  {
    num: '01',
    icon: <Layers size={22} color="#fb2000" />,
    title: 'One Unified Growth Pod',
    description:
      'Most agencies silo web design, ad buying, and CRM into separate vendors. At Inzane, your developers, media buyers, GoHighLevel engineers, and video editors operate as a single embedded team.',
    points: ['Zero vendor handoff delays', 'Shared Slack & live KPI dashboards'],
  },
  {
    num: '02',
    icon: <Target size={22} color="#fb2000" />,
    title: 'Revenue-First Attribution',
    description:
      'Vanity impressions don’t scale a business. Every Meta & Google campaign is wired with server-side CAPI and offline CRM conversion sync so we optimize around real profit, CAC, and booked pipeline.',
    points: ['Server-side CAPI & GA4 accuracy', 'Daily CPA & ROAS governance'],
  },
  {
    num: '03',
    icon: <Gauge size={22} color="#fb2000" />,
    title: 'Velocity Without Compromise',
    description:
      'We pair sub-second landing pages with weekly creative testing sprints and sub-90-second GoHighLevel SMS/WhatsApp follow-ups, turning paid attention into closed revenue faster.',
    points: ['48h creative & hook iterations', 'Automated < 90s speed-to-lead'],
  },
];

const CERTIFICATIONS = [
  { icon: <ShieldCheck size={17} color="#fb2000" />, label: 'Meta Business Partner' },
  { icon: <Target size={17} color="#fb2000" />, label: 'Google Ads Certified' },
  { icon: <Cpu size={17} color="#fb2000" />, label: 'GoHighLevel Pro Builders' },
  { icon: <Gauge size={17} color="#fb2000" />, label: '98+ Core Web Vitals Standard' },
];

export const RecognitionPillars: React.FC = () => {
  return (
    <section id="about" className="section why-section">
      <div className="container">
        <div className="why-header">
          <div>
            <span className="eyebrow">WHY INZANE</span>
            <h2 className="why-heading">
              Why Ambitious Brands Switch to{' '}
              <span className="why-heading__accent">Inzane Marketing</span>
            </h2>
          </div>

          <div className="why-header__right">
            <p className="why-header__copy">
              We replace fragmented freelancers and slow retainer agencies with one accountable
              growth engine, connecting code, paid traffic, automation, and creative.
            </p>
            <div className="why-kpis">
              <div className="why-kpi">
                <strong>360°</strong>
                <span>In-House Execution</span>
              </div>
              <div className="why-kpi">
                <strong>&lt; 90s</strong>
                <span>CRM Lead Response</span>
              </div>
              <div className="why-kpi">
                <strong>100%</strong>
                <span>Transparent ROI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Obsidian Advantage Grid */}
        <div className="why-obsidian-box">
          <div className="why-pillars-grid">
            {ADVANTAGE_PILLARS.map((pillar) => (
              <article key={pillar.num} className="why-pillar-card">
                <div className="why-pillar-card__top">
                  <div className="why-pillar-card__icon" aria-hidden="true">
                    {pillar.icon}
                  </div>
                </div>

                <h3 className="why-pillar-card__title">{pillar.title}</h3>
                <p className="why-pillar-card__desc">{pillar.description}</p>

                <ul className="why-pillar-card__points">
                  {pillar.points.map((pt) => (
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

        {/* Clean Certification Strip */}
        <div className="why-certs">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.label} className="why-cert-pill">
              {cert.icon}
              <span>{cert.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
