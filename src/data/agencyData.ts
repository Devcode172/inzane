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
      'Turn visitors into paying customers with fast, custom-built websites and landing pages designed around real conversions.',
    heroHeadline: 'Fast, Custom Websites Built to Convert Your Traffic',
    heroSub:
      'Most websites look fine on a laptop and lose half their visitors on mobile. We build React, Next.js, Shopify, and custom WordPress sites that load fast, explain your offer clearly, and turn clicks into leads.',
    tags: ['React & Next.js', 'WordPress', 'Shopify', 'CRO'],
    iconKey: 'web',
    highlights: [
      'Sub-second mobile load times so paid clicks do not bounce',
      'Clear page structure that guides visitors straight to booking or buying',
      'Clean CMS, eCommerce, and CRM integrations without bloated plugins',
    ],
    deliverables: [
      'Custom Figma wireframes and mobile-first UI design',
      'Production build in React, Next.js, WordPress, or Shopify',
      'Technical SEO setup, schema markup, and speed optimization',
      'GA4, Google Tag Manager, and ad pixel tracking installation',
    ],
    process: [
      { step: '01. Site & Funnel Audit', detail: 'We review your current pages, speed bottlenecks, and where visitors drop off.' },
      { step: '02. Wireframes & UI', detail: 'We design clean layouts focused on readability, trust, and clear calls to action.' },
      { step: '03. Build & Speed Tuning', detail: 'We write clean code, test across devices, and optimize Core Web Vitals.' },
      { step: '04. Launch & Tracking', detail: 'We go live with verified analytics, conversion events, and ongoing split tests.' },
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
      'Run profitable Facebook and Instagram campaigns backed by weekly creative testing, clean CAPI tracking, and strict ROAS discipline.',
    heroHeadline: 'Facebook & Instagram Ads Built Around Real Profit, Not Vanity Clicks',
    heroSub:
      'Winning on Meta comes down to two things: reliable tracking and fresh creative. We set up server-side CAPI, test new hooks and angles every week, and scale the ads that actually bring in paying customers.',
    tags: ['Facebook & IG', 'CAPI Tracking', 'Creative Testing'],
    iconKey: 'meta',
    highlights: [
      'Server-side CAPI tracking so Meta optimizes for real purchases and leads',
      'Weekly creative sprints to replace fatigued ads before CPA climbs',
      'Structured retargeting that brings warm visitors back to close',
    ],
    deliverables: [
      'Full ad account cleanup and simplified campaign structure',
      'Meta Conversions API (CAPI) and domain event verification',
      'Weekly testing of new ad hooks, copy angles, and formats',
      'Clear weekly reporting on ROAS, CPA, and real revenue',
    ],
    process: [
      { step: '01. Tracking & Audit', detail: 'We fix pixel and CAPI gaps and review what worked or wasted budget in the past.' },
      { step: '02. Creative Testing', detail: 'We launch structured batches of video hooks and static ads to find winners.' },
      { step: '03. Controlled Scaling', detail: 'We move winning ads into scaling budgets while watching CPA and margin daily.' },
      { step: '04. Retargeting & LTV', detail: 'We build follow-up campaigns to convert cart abandoners and repeat buyers.' },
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
      'Show up in front of buyers actively searching for what you sell, while cutting out irrelevant clicks and wasted budget.',
    heroHeadline: 'Capture Ready-to-Buy Customers at the Exact Moment They Search',
    heroSub:
      'Search and Shopping traffic is high-intent, but it is also easy to waste money on broad keywords. We build tight campaigns, prune bad search terms daily, and connect conversions directly to your CRM.',
    tags: ['Search', 'Shopping', 'PMax'],
    iconKey: 'google',
    highlights: [
      'Tight keyword control and negative lists that stop budget leaks',
      'Clean Google Shopping and Merchant Center feeds for eCommerce',
      'Offline conversion sync so Google bids on qualified leads, not spam',
    ],
    deliverables: [
      'High-intent Search and competitor campaign architecture',
      'Ongoing negative-keyword management to block junk traffic',
      'Google Merchant Center and Shopping feed optimization',
      'Enhanced Conversions and CRM deal-stage tracking',
    ],
    process: [
      { step: '01. Search Term Audit', detail: 'We map commercial keywords your buyers actually use and cut wasted spend.' },
      { step: '02. Account Build', detail: 'We structure Search, Shopping, and Performance Max with clean asset groups.' },
      { step: '03. Landing Page Match', detail: 'We align ad copy directly with dedicated landing pages for higher Quality Scores.' },
      { step: '04. Daily Bid Tuning', detail: 'We review search terms, adjust bids, and refine targeting around real CPA.' },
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
      'Stop losing leads to slow manual follow-ups. Automate instant SMS, WhatsApp, email, and calendar booking inside GoHighLevel.',
    heroHeadline: 'Turn Every Ad Click Into a Booked Call With GoHighLevel',
    heroSub:
      'Paying for leads only works if someone follows up right away. We build custom GoHighLevel pipelines that text, email, and qualify new inquiries in under 90 seconds so your sales team talks to warm prospects.',
    tags: ['Pipelines', 'SMS & Email', 'Funnels'],
    iconKey: 'ghl',
    highlights: [
      'Instant SMS and WhatsApp replies within 90 seconds of form submission',
      'Custom sales pipelines, missed-call text back, and automated reminders',
      'Full visibility from first ad click to closed deal inside one dashboard',
    ],
    deliverables: [
      'Custom GoHighLevel sub-account, stages, and pipeline setup',
      'Automated SMS, email, and WhatsApp follow-up workflows',
      'Calendar booking pages with no-show recovery reminders',
      'Two-way integration with Meta Lead Forms, Google Ads, and your site',
    ],
    process: [
      { step: '01. Lead Flow Mapping', detail: 'We trace every form, call, and ad source entering your business.' },
      { step: '02. Automation Build', detail: 'We set up instant follow-up sequences and missed-call text back.' },
      { step: '03. Pipeline & Calendars', detail: 'We configure deal stages, round-robin routing, and booking reminders.' },
      { step: '04. Team Training', detail: 'We walk your sales reps through the CRM so nothing slips through the cracks.' },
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
      'Turn raw clips and UGC into sharp, high-retention video ads built to stop the scroll and lower your cost per acquisition.',
    heroHeadline: 'Video Ads Edited for Attention, Retention, and Lower CPA',
    heroSub:
      'On Meta, TikTok, and YouTube Shorts, your creative is your targeting. We edit raw footage and UGC into tight, direct-response ads with multiple opening hooks so your media buyers always have fresh winners to test.',
    tags: ['UGC Ads', 'Reels & Shorts', 'Motion'],
    iconKey: 'video',
    highlights: [
      '3 to 5 opening hook variations per video for fast A/B testing',
      'Tight pacing, clean captions, and sound design built for mobile feeds',
      'Ready-to-run 9:16, 4:5, and 16:9 exports delivered on a 48-hour cycle',
    ],
    deliverables: [
      'Multiple 3-second visual and audio hook variations per concept',
      'Direct-response UGC, Reels, and product explainer edits',
      'Dynamic subtitles, motion callouts, and sound mixing',
      'Platform-ready exports formatted for Meta, TikTok, and YouTube',
    ],
    process: [
      { step: '01. Hook & Angle Brief', detail: 'We review your raw footage and map out the strongest problem-solution hooks.' },
      { step: '02. Tight Assembly', detail: 'We cut dead air, add pattern interrupts, and dial in captions and audio.' },
      { step: '03. Hook Variations', detail: 'We export multiple opening variations so you can test what stops the scroll.' },
      { step: '04. Data Iteration', detail: 'We check thumbstop and hold rates to double down on winning styles.' },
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
      'Give your brand a sharp, unmistakable look across static ad creatives, landing page UI, and complete brand identities.',
    heroHeadline: 'Clean Brand Systems & High-CTR Static Ads That Stand Out',
    heroSub:
      'People judge your credibility in seconds. We design clean brand identities, Figma UI systems, and direct-response static and carousel ads that look sharp in the feed and earn higher click-through rates.',
    tags: ['Ad Creatives', 'Brand Identity', 'UI/UX'],
    iconKey: 'design',
    highlights: [
      'High-CTR static and carousel ad layouts built to convert cold traffic',
      'Consistent brand guidelines, typography, and Figma UI systems',
      'Fast 48-hour creative batches for launches, decks, and social feeds',
    ],
    deliverables: [
      'Static and carousel performance ad creative packs',
      'Logo systems, color palettes, and brand style guides',
      'Figma UI/UX design systems and landing page mockups',
      'Pitch decks, packaging, and social media visual kits',
    ],
    process: [
      { step: '01. Visual Audit', detail: 'We review your current brand assets and how competitors present themselves.' },
      { step: '02. Direction & Concepts', detail: 'We explore clean, distinctive typography and layout systems tailored to your buyers.' },
      { step: '03. Asset Production', detail: 'We build reusable templates in Figma and Adobe for ads, web, and social.' },
      { step: '04. Ad Refinement', detail: 'We update static ad concepts based on real CTR and conversion performance.' },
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
    impact: '+312% Blended ROAS | -42% CPA',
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
    impact: '4.8x Qualified Pipeline | < 90s Speed-to-Lead',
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
    impact: '-49% Cost Per Lead | 2.4x Show-Up Rate',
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
    impact: '+240% Conversion Rate | 99 Lighthouse Score',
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
