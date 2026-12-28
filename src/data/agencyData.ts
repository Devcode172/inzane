export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  heroHeadline: string;
  heroSub: string;
  tags: string[];
  iconKey: 'web' | 'meta' | 'google' | 'ghl' | 'video' | 'design';
  highlights: string[];
  deliverables: string[];
  process: { step: string; detail: string }[];
  metrics: { value: string; label: string }[];
}

export interface PortfolioItem {
  id: string;
  client: string;
  category: 'Web Development' | 'Meta & Google Ads' | 'GoHighLevel' | 'Creative Studio';
  title: string;
  summary: string;
  impact: string;
  tags: string[];
  variant: 'dark-scarlet' | 'dark-obsidian';
}

export interface SystemProduct {
  id: string;
  name: string;
  tagline: string;
  cta: string;
  badge: string;
  accentType: 'web' | 'ads' | 'crm' | 'creative';
}

export interface TestimonialItem {
  id: string;
  industry: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  gradient: string;
}

export interface PillarItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'cpu' | 'target' | 'layers';
}

export interface EngagementModel {
  id: string;
  title: string;
  audience: string;
  description: string;
  bestFor: string;
  iconKey: 'fixed' | 'time' | 'team' | 'hybrid';
}

export interface CaseStudyItem {
  id: string;
  client: string;
  industry: string;
  title: string;
  tags: string[];
  metrics: { value: string; label: string }[];
  summary: string;
  challenge: string;
  solution: string;
  variant: 'dark-scarlet' | 'dark-obsidian';
}

export interface InsightPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  variant: 'scarlet' | 'charcoal';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PARTNER_BRANDS = [
  'Shopify Plus',
  'Meta Partner',
  'Google Ads',
  'GoHighLevel',
  'WordPress',
  'React & Next.js',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    slug: 'web-development',
    title: 'Custom Web Development',
    shortTitle: 'Web Development',
    description:
      'Turn visitors into paying customers with sub-second websites and conversion-engineered landing pages built to outperform your competitors.',
    heroHeadline: 'Websites & Landing Pages Built to Convert Paid Traffic',
    heroSub:
      'We engineer sub-second React, Next.js, Shopify, and custom WordPress experiences designed around conversion rate optimization and scalable growth.',
    tags: ['React & Next.js', 'WordPress', 'CRO'],
    iconKey: 'web',
    highlights: [
      'Sub-second load speeds built to maximize paid ad ROAS',
      'Persuasive UX & landing architecture that doubles conversions',
      'Custom CMS, eCommerce & CRM integrations with zero bloat',
    ],
    deliverables: [
      'Custom UI/UX Wireframes & High-Fidelity Design System',
      'Responsive React / Next.js / WordPress / Shopify Build',
      'Technical SEO, Schema Markup & Core Web Vitals Optimization',
      'GA4, GTM & Conversion Pixel Implementation',
    ],
    process: [
      { step: '01. Conversion Audit', detail: 'Analyze user journeys, funnel drop-offs, and competitor benchmarks.' },
      { step: '02. Architecture & UI', detail: 'Design modular, mobile-first layouts built for clarity and speed.' },
      { step: '03. Engineering & QA', detail: 'Clean production code, cross-device testing, and sub-second load tuning.' },
      { step: '04. Launch & CRO', detail: 'Deploy with full analytics tracking and ongoing A/B split testing.' },
    ],
    metrics: [
      { value: '98+', label: 'Lighthouse Score' },
      { value: '+240%', label: 'Avg. Conv. Lift' },
      { value: '< 1.1s', label: 'Page Load Speed' },
    ],
  },
  {
    id: 'meta-ads',
    slug: 'meta-ads',
    title: 'Meta Ads Management',
    shortTitle: 'Meta Ads',
    description:
      'Dominate Facebook & Instagram feeds with rapid creative testing, server-side CAPI tracking, and aggressive ROAS scaling.',
    heroHeadline: 'Scale Profitably on Facebook & Instagram With Creative Velocity',
    heroSub:
      'We pair server-side Conversions API tracking with weekly creative testing sprints to lower your CPA and scale winning campaigns.',
    tags: ['Facebook & IG', 'CAPI Tracking', 'Scaling'],
    iconKey: 'meta',
    highlights: [
      'Server-side CAPI attribution so every dollar is tracked accurately',
      'Weekly creative testing sprints that crush ad fatigue fast',
      'Full-funnel retargeting engineered for repeat buyer LTV',
    ],
    deliverables: [
      'Full Ad Account Restructure & Funnel Architecture',
      'Meta Conversions API (CAPI) & Domain Verification',
      'Weekly Ad Creative Hooks, Copy & Format Testing',
      'Live ROAS, MER & CPA Performance Reporting',
    ],
    process: [
      { step: '01. Signal & Audit', detail: 'Fix pixel/CAPI tracking gaps and audit historical winning angles.' },
      { step: '02. Creative Matrix', detail: 'Launch structured hook + body + CTA combinations across broad audiences.' },
      { step: '03. Scale Winners', detail: 'Graduate top-performing ads into CBO scaling campaigns with strict CPA caps.' },
      { step: '04. Retention Loops', detail: 'Retarget high-intent visitors and expand customer LTV.' },
    ],
    metrics: [
      { value: '3.8x', label: 'Avg. Blended ROAS' },
      { value: '-42%', label: 'CPA Reduction' },
      { value: '12+', label: 'Weekly Ad Tests' },
    ],
  },
  {
    id: 'google-ads',
    slug: 'google-ads',
    title: 'Google Ads & Search',
    shortTitle: 'Google Ads',
    description:
      'Intercept high-intent buyers at the exact moment they search, capturing ready-to-buy demand while cutting wasted ad spend.',
    heroHeadline: 'Capture High-Intent Buyers at the Exact Moment They Search',
    heroSub:
      'From granular Search campaigns to optimized Google Shopping feeds and Performance Max, we turn search intent into qualified pipeline.',
    tags: ['Search', 'Shopping', 'PMax'],
    iconKey: 'google',
    highlights: [
      'Surgical keyword & negative-list governance that stops budget leaks',
      'High-converting Shopping & Performance Max feed optimization',
      'Offline CRM conversion sync for true revenue attribution',
    ],
    deliverables: [
      'High-Intent Keyword & Competitor Bidding Strategy',
      'Negative Keyword Governance to Cut Wasted Spend',
      'Google Merchant Center & Shopping Feed Optimization',
      'Enhanced Conversions & Offline CRM Conversion Sync',
    ],
    process: [
      { step: '01. Intent Mapping', detail: 'Identify high-converting commercial keywords and prune waste.' },
      { step: '02. Campaign Build', detail: 'Structure exact-match Search, Shopping, and segmented PMax assets.' },
      { step: '03. Landing Alignment', detail: 'Match ad copy directly to dedicated high-converting landing pages.' },
      { step: '04. Bid Governance', detail: 'Daily search-term audits and tCPA / tROAS bid calibration.' },
    ],
    metrics: [
      { value: '4.8x', label: 'Qualified Pipeline' },
      { value: '-38%', label: 'Wasted Spend Cut' },
      { value: '24/7', label: 'Live Attribution' },
    ],
  },
  {
    id: 'ghl-automation',
    slug: 'gohighlevel',
    title: 'GoHighLevel CRM & Automation',
    shortTitle: 'GoHighLevel',
    description:
      'Never lose a paid lead again. Automate instant SMS, WhatsApp, email, and calendar booking so your sales pipeline fills on autopilot.',
    heroHeadline: 'Automate Lead Capture, Follow-Up & Calendar Booking in GoHighLevel',
    heroSub:
      'Stop losing paid leads to slow manual follow-ups. We build end-to-end GoHighLevel pipelines that respond in under 90 seconds.',
    tags: ['Pipelines', 'SMS & Email', 'Funnels'],
    iconKey: 'ghl',
    highlights: [
      'Sub-90s automated SMS & WhatsApp speed-to-lead sequences',
      'Custom deal pipelines, missed-call text back & smart calendars',
      'End-to-end ROI visibility from first ad click to closed deal',
    ],
    deliverables: [
      'Custom GoHighLevel Sub-Account & Pipeline Architecture',
      'Automated SMS, Email & WhatsApp Nurture Sequences',
      'Round-Robin & Direct Calendar Booking Workflows',
      'Ad-to-CRM Attribution & Revenue Reporting Dashboards',
    ],
    process: [
      { step: '01. Funnel Mapping', detail: 'Map every lead entry point from Meta, Google, and website forms.' },
      { step: '02. Workflow Build', detail: 'Deploy instant <90s SMS/email follow-up and missed-call text back.' },
      { step: '03. Pipeline & Calendar', detail: 'Configure deal stages, automated reminders, and no-show recovery.' },
      { step: '04. Team Handover', detail: 'Train your sales team and monitor conversion velocity.' },
    ],
    metrics: [
      { value: '< 90s', label: 'Speed-to-Lead' },
      { value: '2.4x', label: 'Show-Up Rate' },
      { value: '100%', label: 'Pipeline Visibility' },
    ],
  },
  {
    id: 'video-editing',
    slug: 'video-editing',
    title: 'Performance Video Editing',
    shortTitle: 'Video Editing',
    description:
      'Stop the scroll in 3 seconds flat. We craft direct-response UGC ads, Reels, and product explainers engineered to lower your CPA.',
    heroHeadline: 'High-Retention Video Ads Engineered to Lower Your CPA',
    heroSub:
      'We transform raw footage and UGC into modular, thumb-stopping video ads built specifically for Meta, TikTok, and YouTube Shorts.',
    tags: ['UGC Ads', 'Reels & Shorts', 'Motion'],
    iconKey: 'video',
    highlights: [
      '3–5 modular hook variations per video for rapid A/B testing',
      'Retention-driven pacing, kinetic captions & punchy sound design',
      'Platform-native 9:16, 4:5 & 16:9 exports ready for media buyers',
    ],
    deliverables: [
      '3-Second Visual & Audio Hook Variations per Concept',
      'UGC & Direct-Response Ad Edits (9:16, 4:5, 16:9)',
      'Kinetic Typography, Subtitles & Sound Design',
      'Fast Turnaround Modular Cuts for Media Buyers',
    ],
    process: [
      { step: '01. Angle Scripting', detail: 'Outline pain points, proof, and direct-response hooks.' },
      { step: '02. Precision Cut', detail: 'Edit tight pacing, pattern interrupts, and dynamic captions.' },
      { step: '03. Hook Variants', detail: 'Export 3–5 opening hooks per video for rapid split testing.' },
      { step: '04. Creative Iteration', detail: 'Double down on winning retention curves from ad data.' },
    ],
    metrics: [
      { value: '38%', label: 'Avg. Thumbstop Rate' },
      { value: '3–5x', label: 'Hook Variants / Ad' },
      { value: '48h', label: 'Sprint Turnaround' },
    ],
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    title: 'Graphic & Brand Design',
    shortTitle: 'Graphic Design',
    description:
      'Command instant authority and higher click-through rates with unmistakable brand identities, Figma UI systems, and static ad creatives.',
    heroHeadline: 'Distinctive Brand Identities & High-CTR Static Ad Creatives',
    heroSub:
      'From full visual identities and Figma UI systems to direct-response static and carousel ads, we design assets that command attention and trust.',
    tags: ['Ad Creatives', 'Brand Identity', 'UI/UX'],
    iconKey: 'design',
    highlights: [
      'High-CTR static & carousel ad frameworks built to convert cold traffic',
      'Cohesive brand identities & Figma UI systems that elevate trust',
      '48-hour creative batches for pitch decks, social & ad launches',
    ],
    deliverables: [
      'Static & Carousel Performance Ad Creative Kits',
      'Logo Systems, Typography & Brand Guidelines',
      'Figma UI/UX Design Systems & Landing Page Mockups',
      'Social Media & Pitch Deck Visual Templates',
    ],
    process: [
      { step: '01. Brand Discovery', detail: 'Define positioning, visual tone, and competitive differentiation.' },
      { step: '02. Concept Direction', detail: 'Explore bold typographic and layout systems tailored to your buyers.' },
      { step: '03. Production Suite', detail: 'Build scalable templates for ads, web, and social channels.' },
      { step: '04. Performance Polish', detail: 'Refine ad creatives based on real CTR and conversion data.' },
    ],
    metrics: [
      { value: '+64%', label: 'Avg. Ad CTR Lift' },
      { value: '100%', label: 'Figma Source Files' },
      { value: '48h', label: 'Creative Batches' },
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-veloce',
    client: 'Veloce Apparel',
    category: 'Meta & Google Ads',
    title: 'D2C Apparel Storefront & Full-Funnel Paid Scaling',
    summary:
      'Rebuilt mobile product landing pages and deployed weekly UGC video ad sprints across Meta & Google Shopping.',
    impact: '+312% Blended ROAS • -42% CPA',
    tags: ['Web Development', 'Meta Ads', 'Google Ads', 'Video Editing'],
    variant: 'dark-scarlet',
  },
  {
    id: 'pf-cloudflow',
    client: 'CloudFlow Ops',
    category: 'GoHighLevel',
    title: 'Automated B2B Lead Qualification & Calendar Engine',
    summary:
      'Connected high-intent Google Search ads directly to GoHighLevel SMS/email workflows with sub-90s response.',
    impact: '4.8x Qualified Pipeline • < 90s Speed-to-Lead',
    tags: ['GoHighLevel', 'Google Ads', 'Landing Pages'],
    variant: 'dark-obsidian',
  },
  {
    id: 'pf-apex',
    client: 'Apex Realty Group',
    category: 'Creative Studio',
    title: 'High-Converting Real Estate Video & Lead-Gen Funnels',
    summary:
      'Produced modular Reels/TikTok ad creatives paired with instant GoHighLevel WhatsApp qualification.',
    impact: '-49% Cost Per Lead • 2.4x Show-Up Rate',
    tags: ['Video Editing', 'Meta Ads', 'GoHighLevel'],
    variant: 'dark-scarlet',
  },
  {
    id: 'pf-aura',
    client: 'Aura Botanicals',
    category: 'Web Development',
    title: 'Brand Identity Refresh & Sub-Second eCommerce Build',
    summary:
      'Designed a modern brand system and custom-engineered a conversion-focused storefront with server-side CAPI.',
    impact: '+240% Conversion Rate • 99 Lighthouse Score',
    tags: ['Web Development', 'Graphic Design', 'Meta Ads'],
    variant: 'dark-obsidian',
  },
];

export const GROWTH_SYSTEMS: SystemProduct[] = [
  {
    id: 'web-engine',
    name: 'Conversion Web Engine',
    tagline: 'Custom-coded storefronts and landing pages engineered to turn paid clicks into qualified pipeline.',
    cta: 'Explore Web Builds',
    badge: 'WEB + CRO',
    accentType: 'web',
  },
  {
    id: 'paid-scale',
    name: 'Paid Media Scale Matrix',
    tagline: 'Unified Meta & Google Ads architecture with server-side tracking and ruthless ROAS optimization.',
    cta: 'Scale Paid Ads',
    badge: 'META + GOOGLE',
    accentType: 'ads',
  },
  {
    id: 'ghl-os',
    name: 'GoHighLevel Revenue OS',
    tagline: 'Automated lead capture, multi-channel follow-ups, and calendar booking so zero leads slip away.',
    cta: 'Automate CRM',
    badge: 'GHL AUTOMATION',
    accentType: 'crm',
  },
  {
    id: 'creative-lab',
    name: 'Creative Velocity Lab',
    tagline: 'Weekly batches of thumb-stopping video edits and static ad designs built to lower your CPA.',
    cta: 'See Creative Lab',
    badge: 'VIDEO + DESIGN',
    accentType: 'creative',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    industry: 'eCommerce Apparel',
    quote:
      'Our old site was slow on mobile and we were burning cash on Meta ads. Inzane rebuilt the product pages, fixed our pixel tracking, and tested new video hooks every week. Within two months our cost per order dropped by 42%.',
    author: 'Hamza Tariq',
    role: 'Founder',
    company: 'Veloce Wear',
    metric: '+312% ROAS',
    gradient: 'linear-gradient(135deg, #1a1d24 0%, #3b100c 100%)',
  },
  {
    id: 't2',
    industry: 'B2B SaaS & Services',
    quote:
      'We used to lose half our Google Ads leads because nobody followed up fast enough. Once they wired our forms into GoHighLevel with instant SMS and calendar booking, our reps started waking up to qualified calls already on their schedule.',
    author: 'Sarah Jenkins',
    role: 'Head of Growth',
    company: 'CloudFlow Ops',
    metric: '4.8x Pipeline',
    gradient: 'linear-gradient(135deg, #121417 0%, #272b36 100%)',
  },
  {
    id: 't3',
    industry: 'Real Estate & Property',
    quote:
      'We tried two agencies before Inzane and got plenty of clicks with zero serious buyers. Their team edited much stronger short-form video ads and cleaned up our targeting. Our cost per qualified lead fell by almost half.',
    author: 'Omar Siddiqui',
    role: 'Managing Director',
    company: 'Apex Realty Group',
    metric: '-49% Cost/Lead',
    gradient: 'linear-gradient(135deg, #211417 0%, #59110a 100%)',
  },
  {
    id: 't4',
    industry: 'Health & Wellness',
    quote:
      'What I appreciated most was not having to chase three different freelancers. They handled our brand design, built the WordPress store, and still run our Meta campaigns. Everything is fast, clear, and easy to track.',
    author: 'Ayesha Malik',
    role: 'Co-Founder',
    company: 'Aura Botanicals',
    metric: '+240% Conv. Rate',
    gradient: 'linear-gradient(135deg, #161a1d 0%, #2f1717 100%)',
  },
];

export const RECOGNITION_BADGES = [
  { name: 'Meta Business Partner', sub: 'Paid Social & CAPI' },
  { name: 'Google Ads Certified', sub: 'Search & PMax' },
  { name: 'GoHighLevel Pro', sub: 'CRM & Automation' },
  { name: 'Design & UX Craft', sub: 'Modern Web Standards' },
  { name: 'Full-Funnel Growth', sub: 'Startups to Enterprise' },
];

export const VALUE_PILLARS: PillarItem[] = [
  {
    id: 'p1',
    title: 'Data-Driven Decisions',
    description:
      'Every creative angle, landing page test, and bid adjustment is backed by clean attribution and real conversion data, never guesswork.',
    iconKey: 'cpu',
  },
  {
    id: 'p2',
    title: 'Obsessed With KPIs',
    description:
      'Vanity impressions don’t pay the bills. We optimize relentlessly around CAC, ROAS, booked pipeline, and net revenue growth.',
    iconKey: 'target',
  },
  {
    id: 'p3',
    title: 'Integrated With Your Business',
    description:
      'We connect your website, ad platforms, and GoHighLevel CRM into one unified growth machine that scales seamlessly with your team.',
    iconKey: 'layers',
  },
];

export const TECH_STACK_ROW_1 = [
  'Meta Ads',
  'Google Ads',
  'GoHighLevel',
  'WordPress',
  'React & Next.js',
  'Google Analytics 4',
  'Elementor Pro',
  'Google Tag Manager',
];

export const TECH_STACK_ROW_2 = [
  'Adobe Premiere Pro',
  'Adobe Illustrator',
  'Adobe Photoshop',
  'Figma',
  'Zapier',
  'Shopify',
  'Stripe',
  'Looker Studio',
];

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'fixed',
    title: 'Fixed Price',
    audience: 'Ideal for defined launches',
    description:
      'Clear scope, fixed timeline, and locked budget. Perfect for custom websites, GoHighLevel setups, and brand identity sprints.',
    bestFor: 'Web Builds & CRM Setup',
    iconKey: 'fixed',
  },
  {
    id: 'time-materials',
    title: 'Time & Materials',
    audience: 'Ideal for agile iteration',
    description:
      'Flexible monthly hours for evolving creative production, landing page experiments, and ongoing technical optimizations.',
    bestFor: 'CRO & Creative Sprints',
    iconKey: 'time',
  },
  {
    id: 'dedicated',
    title: 'Dedicated Team',
    audience: 'Ideal for rapid scaling',
    description:
      'A cross-functional pod of media buyers, developers, and video editors embedded directly into your Slack and workflow.',
    bestFor: 'Full-Funnel Growth',
    iconKey: 'team',
  },
  {
    id: 'hybrid',
    title: 'Hybrid Model',
    audience: 'Best of both worlds',
    description:
      'Combine a fixed-scope foundation (web + CRM) with an ongoing performance retainer for Meta & Google Ads scaling.',
    bestFor: 'End-to-End Partners',
    iconKey: 'hybrid',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-ecom',
    client: 'Veloce Apparel',
    industry: 'D2C eCommerce',
    title: 'Full-Funnel Meta & Google Ads Scaling + High-Speed Storefront',
    tags: ['Web Development', 'Meta Ads', 'Google Ads', 'Video Editing'],
    metrics: [
      { value: '+312%', label: 'Blended ROAS' },
      { value: '-42%', label: 'Cost Per Acquisition' },
    ],
    summary:
      'Rebuilt product landing pages for sub-second load times and launched modular UGC video ad sprints across Meta & Google Shopping.',
    challenge:
      'High bounce rates on mobile traffic and rising CPMs on Meta were eroding margins despite steady ad spend.',
    solution:
      'Engineered a conversion-focused storefront, implemented server-side CAPI tracking, and deployed 12 weekly video hook variations.',
    variant: 'dark-scarlet',
  },
  {
    id: 'cs-saas',
    client: 'CloudFlow Ops',
    industry: 'B2B Service & SaaS',
    title: 'Automated GoHighLevel Pipeline & High-Intent Search Capture',
    tags: ['GoHighLevel', 'Google Ads', 'Landing Pages', 'Graphic Design'],
    metrics: [
      { value: '4.8x', label: 'Qualified Pipeline' },
      { value: '< 90s', label: 'Speed-to-Lead Response' },
    ],
    summary:
      'Connected high-intent Google Search campaigns directly to an automated GoHighLevel SMS/email nurturing and calendar booking engine.',
    challenge:
      'Leads were waiting hours for manual follow-up, causing a 60% drop-off before discovery calls were ever booked.',
    solution:
      'Built custom multi-step qualification funnels with instant automated SMS/WhatsApp triggers and live sales pipeline attribution.',
    variant: 'dark-obsidian',
  },
];

export const INSIGHTS: InsightPost[] = [
  {
    id: 'post-1',
    category: 'PAID ACQUISITION',
    title: 'Why Creative Velocity Beats Micro-Targeting on Meta Ads in 2026',
    excerpt:
      'How modular video hooks, static contrast frameworks, and clean CAPI signals lower CPA faster than complex audience hacks.',
    date: 'Dec 18, 2026',
    readTime: '5 min read',
    variant: 'scarlet',
  },
  {
    id: 'post-2',
    category: 'AUTOMATION & CRO',
    title: 'The 90-Second Rule: Connecting Paid Traffic to GoHighLevel Pipelines',
    excerpt:
      'Why most ad budgets leak after the click, and how instant automated follow-ups double your booked calendar rate.',
    date: 'Dec 04, 2026',
    readTime: '6 min read',
    variant: 'charcoal',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What makes Inzane Marketing different from traditional agencies?',
    answer:
      'Most agencies only run ads or only build websites. We handle custom web development, Meta & Google Ads, GoHighLevel automation, and video/graphic creative in-house so your landing pages, campaigns, and CRM follow-ups work together as one system.',
  },
  {
    question: 'How quickly can we launch a new website, CRM, or ad campaign?',
    answer:
      'Meta & Google Ads audits and GoHighLevel pipeline setups typically go live within 7–14 days. Custom websites and eCommerce builds take 2–5 weeks depending on page count and integrations.',
  },
  {
    question: 'How do you track ROI and prevent wasted ad spend?',
    answer:
      'We set up server-side Meta Conversions API (CAPI), Google Enhanced Conversions, GA4, and offline CRM conversion sync before scaling budget. Weekly negative-keyword audits and creative testing keep spend focused on profitable campaigns.',
  },
  {
    question: 'Can you integrate GoHighLevel with our existing website and ad accounts?',
    answer:
      'Yes. We connect your current WordPress, Shopify, or React site, along with Meta Lead Forms and Google Ads, directly into GoHighLevel so every inquiry triggers instant SMS/WhatsApp follow-ups and calendar booking.',
  },
  {
    question: 'Do you produce the video ads and graphic creatives yourselves?',
    answer:
      'Yes. Our creative team edits UGC videos, Reels, and product explainers with multiple 3-second hook variations, plus static and carousel ad designs delivered in 48-hour testing sprints.',
  },
  {
    question: 'Which engagement model should we choose to get started?',
    answer:
      'For a one-time website or GoHighLevel build, Fixed Price works best. For ongoing ad management and creative testing, most clients choose our Hybrid Model or a Dedicated Team pod with transparent monthly reporting.',
  },
];
