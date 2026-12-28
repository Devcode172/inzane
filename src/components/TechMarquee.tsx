import React from 'react';
import {
  BarChart3,
  Code2,
  Cpu,
  Film,
  Layers,
  Megaphone,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import './TechMarquee.css';

interface ToolItem {
  name: string;
  category: string;
  icon: React.ReactNode;
}

const ROW_1_TOOLS: ToolItem[] = [
  { name: 'Meta Ads', category: 'Paid Social', icon: <Megaphone size={17} color="#fb2000" /> },
  { name: 'Google Ads', category: 'Search & PMax', icon: <Search size={17} color="#fb2000" /> },
  { name: 'GoHighLevel', category: 'CRM & Pipelines', icon: <Workflow size={17} color="#fb2000" /> },
  { name: 'React & Next.js', category: 'Web Engineering', icon: <Code2 size={17} color="#fb2000" /> },
  { name: 'WordPress', category: 'CMS & Speed', icon: <Layers size={17} color="#fb2000" /> },
  { name: 'Google Analytics 4', category: 'Attribution', icon: <BarChart3 size={17} color="#fb2000" /> },
  { name: 'Google Tag Manager', category: 'Tracking', icon: <Cpu size={17} color="#fb2000" /> },
  { name: 'Elementor Pro', category: 'Landing Pages', icon: <Sparkles size={17} color="#fb2000" /> },
];

const ROW_2_TOOLS: ToolItem[] = [
  { name: 'Adobe Premiere Pro', category: 'Video Ads', icon: <Film size={17} color="#121417" /> },
  { name: 'Figma', category: 'UI/UX Systems', icon: <Palette size={17} color="#121417" /> },
  { name: 'Adobe Photoshop', category: 'Ad Creatives', icon: <Sparkles size={17} color="#121417" /> },
  { name: 'Adobe Illustrator', category: 'Brand Identity', icon: <Palette size={17} color="#121417" /> },
  { name: 'Shopify Plus', category: 'eCommerce', icon: <ShoppingBag size={17} color="#121417" /> },
  { name: 'Zapier', category: 'Workflows', icon: <Zap size={17} color="#121417" /> },
  { name: 'Looker Studio', category: 'Live Reporting', icon: <BarChart3 size={17} color="#121417" /> },
  { name: 'Stripe', category: 'Payments', icon: <Cpu size={17} color="#121417" /> },
];

const STACK_GROUPS = [
  {
    title: 'Acquisition & Attribution',
    desc: 'Meta CAPI, Google Ads, GA4, GTM & Looker Studio wired for clean revenue tracking.',
  },
  {
    title: 'Web & CRM Automation',
    desc: 'React, Next.js, WordPress, Shopify & GoHighLevel connected for sub-90s lead routing.',
  },
  {
    title: 'Creative & Design Suite',
    desc: 'Premiere Pro, Figma, Illustrator & Photoshop powering weekly ad testing sprints.',
  },
];

export const TechMarquee: React.FC = () => {
  return (
    <section className="section tools-section">
      <div className="container">
        <div className="tools-header">
          <div>
            <div className="tools-badge">
              <span className="tools-badge__dot" />
              <span>OUR TOOLS</span>
            </div>
            <h2 className="tools-heading">
              The Modern Stack Powering{' '}
              <span className="tools-heading__accent">Every Growth Campaign</span>
            </h2>
          </div>

          <p className="tools-header__sub">
            Best-in-class platforms across paid acquisition, web engineering, CRM automation, and
            creative production, integrated into one seamless pipeline.
          </p>
        </div>
      </div>

      <div className="tools-stage" aria-label="Marketing and development technology stack">
        <div className="tools-marquee-row">
          <div className="tools-track tools-track--left">
            {[...ROW_1_TOOLS, ...ROW_1_TOOLS].map((tool, idx) => (
              <div key={`r1-${idx}`} className="tool-card">
                <span className="tool-card__icon" aria-hidden="true">
                  {tool.icon}
                </span>
                <div className="tool-card__meta">
                  <span className="tool-card__name">{tool.name}</span>
                  <span className="tool-card__cat">{tool.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tools-marquee-row">
          <div className="tools-track tools-track--right">
            {[...ROW_2_TOOLS, ...ROW_2_TOOLS].map((tool, idx) => (
              <div key={`r2-${idx}`} className="tool-card tool-card--alt">
                <span className="tool-card__icon tool-card__icon--alt" aria-hidden="true">
                  {tool.icon}
                </span>
                <div className="tool-card__meta">
                  <span className="tool-card__name">{tool.name}</span>
                  <span className="tool-card__cat">{tool.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="tools-groups">
          {STACK_GROUPS.map((group) => (
            <div key={group.title} className="tools-group-card">
              <h3>{group.title}</h3>
              <p>{group.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
