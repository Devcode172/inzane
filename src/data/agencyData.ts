export interface SubServiceItem {
  title: string;
  summary: string;
  points: string[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  heroHeadline: string;
  heroSub: string;
  tags: string[];
  iconKey: 'web' | 'ads' | 'email' | 'ghl' | 'video' | 'design' | 'seo';
  highlights: string[];
  subServices: SubServiceItem[];
  deliverables: string[];
  process: { step: string; detail: string }[];
  metrics: { value: string; label: string }[];
}

export interface PortfolioItem {
  id: string;
  client: string;
  industry: string;
  category: 'Web Development' | 'Paid Ads' | 'GoHighLevel' | 'SEO & Email' | 'Creative Studio';
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  visualType: 'shopify' | 'ads' | 'ghl' | 'creative' | 'seo' | 'webapp';
  year: string;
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
  'Custom Code',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    slug: 'web-development',
    title: 'Web Development',
    shortTitle: 'Web Development',
    description:
      'Turn visitors into paying customers with fast, custom-built websites, WordPress builds, and Shopify stores designed around real conversions.',
    heroHeadline: 'Fast, Custom Websites Built to Convert Your Traffic',
    heroSub:
      'Most websites look fine on a laptop and lose half their visitors on mobile. We build custom-coded sites, WordPress builds, and Shopify stores that load fast, explain your offer clearly, and turn clicks into leads.',
    tags: ['Custom', 'WordPress', 'Shopify'],
    iconKey: 'web',
    highlights: [
      'Custom multi-language builds, clean WordPress sites, and high-converting Shopify stores',
      'Sub-second mobile load times so paid clicks do not bounce',
      'Clear page structure and CRM integrations built for real bookings and sales',
    ],
    subServices: [
      {
        title: 'Custom Web Development',
        summary:
          'Bespoke websites and web applications built from scratch in modern languages and frameworks for speed, flexibility, and scale.',
        points: ['Custom UI components and animations', 'API, CRM, and payment integrations', '98+ Lighthouse performance scores'],
      },
      {
        title: 'WordPress Web Development',
        summary:
          'Clean, easy-to-manage WordPress websites built without bloated page builders or slow third-party plugins.',
        points: ['Custom themes and Elementor/Gutenberg setups', 'Hardened security and caching setup', 'Simple editing for your internal team'],
      },
      {
        title: 'Shopify Store Development',
        summary:
          'Conversion-focused Shopify storefronts engineered to increase average order value and mobile checkout completion.',
        points: ['High-converting product and collection pages', 'Upsell drawers, bundles, and app setup', 'Clean Liquid customization and pixel tracking'],
      },
    ],
    deliverables: [
      'Custom Figma wireframes and mobile-first UI design',
      'Production build in Custom Code, WordPress, or Shopify',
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
    id: 'paid-ads',
    slug: 'paid-ad-marketing',
    title: 'Paid Ads Marketing',
    shortTitle: 'Paid Ads Marketing',
    description:
      'Scale profitably across Facebook, Instagram, TikTok, and Google Ads with weekly creative testing, clean tracking, and strict ROAS discipline.',
    heroHeadline: 'Multi-Channel Paid Ads Built Around Real Profit, Not Vanity Clicks',
    heroSub:
      'Winning on paid media comes down to reliable tracking and fresh creative. We manage Facebook Ads, Instagram Ads, TikTok Ads, and Google Ads together, testing new hooks every week and scaling what brings in real buyers.',
    tags: ['Facebook Ads', 'Instagram Ads', 'TikTok Ads', 'Google Ads'],
    iconKey: 'ads',
    highlights: [
      'Full-funnel campaigns across Facebook, Instagram, TikTok, and Google Ads',
      'Server-side tracking and negative-keyword control to stop wasted budget',
      'Weekly creative testing sprints so ad fatigue never drives up your CPA',
    ],
    subServices: [
      {
        title: 'Facebook Ads',
        summary:
          'Full-funnel Facebook acquisition and retargeting campaigns backed by server-side CAPI tracking.',
        points: ['Broad & lookalike scaling structures', 'Lead forms and conversion-optimized landing flows', 'Daily CPA and ROAS budget management'],
      },
      {
        title: 'Instagram Ads',
        summary:
          'Mobile-first Reels, Stories, and carousel ads designed to capture cold attention and drive direct actions.',
        points: ['Native vertical 9:16 creative formats', 'Creator & UGC-style ad placements', 'Warm audience retargeting sequences'],
      },
      {
        title: 'TikTok Ads',
        summary:
          'Fast-paced video ad campaigns and Spark Ads built around 3-second hooks and trend-native storytelling.',
        points: ['Rapid hook and angle split testing', 'TikTok Pixel and Events API setup', 'Low-CPM top-of-funnel scaling'],
      },
      {
        title: 'Google Ads',
        summary:
          'Capture high-intent buyers actively searching for your offer across Search, Shopping, and Performance Max.',
        points: ['Tight keyword & negative-list control', 'Google Merchant Center & Shopping feeds', 'Offline CRM conversion sync'],
      },
    ],
    deliverables: [
      'Multi-platform campaign architecture across Meta, TikTok, and Google',
      'Server-side CAPI, Enhanced Conversions, and pixel verification',
      'Weekly testing of new ad hooks, copy angles, and formats',
      'Clear weekly reporting on ROAS, CPA, and real revenue',
    ],
    process: [
      { step: '01. Tracking & Audit', detail: 'We fix pixel and CAPI gaps and review what worked or wasted budget in the past.' },
      { step: '02. Creative & Intent Setup', detail: 'We launch high-intent Google Search alongside Meta and TikTok creative batches.' },
      { step: '03. Controlled Scaling', detail: 'We move winning ads into scaling budgets while watching CPA and margin daily.' },
      { step: '04. Retargeting & LTV', detail: 'We build follow-up campaigns to convert warm visitors and repeat buyers.' },
    ],
    metrics: [
      { value: '3.8x', label: 'Avg. Blended ROAS' },
      { value: '-42%', label: 'CPA Reduction' },
      { value: '12+', label: 'Weekly Ad Tests' },
    ],
  },
  {
    id: 'email-marketing',
    slug: 'email-marketing',
    title: 'Email Marketing',
    shortTitle: 'Email Marketing',
    description:
      'Turn one-time visitors and subscribers into repeat customers with automated Klaviyo flows, clean segmentation, and high-converting campaigns.',
    heroHeadline: 'Automated Email Flows & Campaigns That Generate Repeat Revenue',
    heroSub:
      'Acquiring a customer once is expensive; keeping them buying is where margin lives. We set up Klaviyo, Mailchimp, ActiveCampaign, and Brevo with welcome, abandoned cart, and win-back flows that run on autopilot.',
    tags: ['Klaviyo', 'Mailchimp', 'ActiveCampaign', 'Brevo'],
    iconKey: 'email',
    highlights: [
      'Automated Klaviyo flows for welcome series, abandoned carts, and post-purchase',
      'Smart list segmentation and deliverability setup so emails land in the primary inbox',
      'Weekly promotional campaigns with sharp copy and mobile-first email design',
    ],
    subServices: [
      {
        title: 'Klaviyo Email Marketing',
        summary:
          'Revenue-generating eCommerce flows and predictive customer segmentation built specifically inside Klaviyo.',
        points: ['Welcome, Browse & Cart Abandonment flows', 'Post-purchase upsells and win-back series', 'Deep Shopify & WooCommerce event sync'],
      },
      {
        title: 'Mailchimp & Brevo Campaigns',
        summary:
          'Clean newsletter systems, promotional calendars, and list-hygiene setups for growing brands.',
        points: ['Custom mobile-friendly email templates', 'SPF, DKIM, and DMARC deliverability setup', 'A/B tested subject lines and send times'],
      },
      {
        title: 'ActiveCampaign Automation',
        summary:
          'Behavior-triggered B2B and service email sequences synced directly with your sales pipeline.',
        points: ['Lead scoring and tag-based routing', 'Automated appointment and follow-up drips', 'CRM deal-stage trigger integrations'],
      },
    ],
    deliverables: [
      'Klaviyo or ESP account setup, domain authentication (SPF/DKIM/DMARC)',
      'Core lifecycle flows: Welcome, Browse/Cart Abandonment, and Win-Back',
      'Custom email templates, subject-line testing, and copywriting',
      'Monthly revenue attribution and list health reporting',
    ],
    process: [
      { step: '01. List & Deliverability Audit', detail: 'We clean inactive contacts, verify sending domains, and check inbox placement.' },
      { step: '02. Core Flow Architecture', detail: 'We build automated revenue flows triggered by real browsing and buying behavior.' },
      { step: '03. Campaign Calendar', detail: 'We design and send segmented weekly campaigns aligned with your offers.' },
      { step: '04. Split Testing', detail: 'We test subject lines, send times, and layouts to grow open and click rates.' },
    ],
    metrics: [
      { value: '35%+', label: 'Flow Revenue Share' },
      { value: '42%', label: 'Avg. Open Rate' },
      { value: '24/7', label: 'Automated Flows' },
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
    subServices: [
      {
        title: 'Sales Pipelines & Lead Routing',
        summary:
          'Custom GoHighLevel deal stages and automated lead assignment so your team always knows who to call next.',
        points: ['Multi-stage visual sales pipelines', 'Round-robin rep assignment rules', 'Source-to-close revenue attribution'],
      },
      {
        title: 'SMS, WhatsApp & Email Workflows',
        summary:
          'Instant multi-channel follow-up sequences that engage new leads in under 90 seconds.',
        points: ['Sub-90s automated SMS & WhatsApp replies', 'Missed-call text back automation', 'Long-term nurture for cold leads'],
      },
      {
        title: 'Funnels & Calendar Booking',
        summary:
          'Friction-free qualification forms and smart booking calendars that reduce no-shows.',
        points: ['Two-step lead qualification funnels', 'Automated SMS/email appointment reminders', 'Reschedule and no-show recovery flows'],
      },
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
    subServices: [
      {
        title: 'UGC & Direct-Response Ads',
        summary:
          'Creator clips and product demos edited into structured problem-solution ads that convert cold traffic.',
        points: ['Problem, proof, and CTA pacing structure', 'B-roll, product overlays, and motion callouts', 'Built for Meta, TikTok, and YouTube'],
      },
      {
        title: 'Reels, Shorts & Short-Form',
        summary:
          'High-retention vertical edits with clean subtitles, sound effects, and dynamic visual rhythm.',
        points: ['Custom kinetic captions and typography', 'SFX mixing and music pacing', 'Platform-native 9:16 and 4:5 ratios'],
      },
      {
        title: '3-Second Hook Variations',
        summary:
          'Multiple opening visual and audio hooks per video so media buyers can split-test without reshooting.',
        points: ['3 to 5 scroll-stopping intro variants', 'Pattern interrupts in the first 2 seconds', '48-hour turnaround for creative sprints'],
      },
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
      { value: '3-5x', label: 'Hook Variants / Ad' },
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
    subServices: [
      {
        title: 'Static & Carousel Ad Creatives',
        summary:
          'Direct-response static graphics and swipeable carousels engineered to earn higher click-through rates.',
        points: ['Us-vs-them, benefit, and testimonial layouts', 'Formatted for Feed, Stories, and Display', 'Fast weekly creative iteration batches'],
      },
      {
        title: 'Brand Identity Systems',
        summary:
          'Cohesive visual identities that make your business look credible and memorable at first glance.',
        points: ['Logo marks, wordmarks, and color systems', 'Typography hierarchy and brand guidelines', 'Social kits, pitch decks, and packaging'],
      },
      {
        title: 'UI/UX Design in Figma',
        summary:
          'Clean, conversion-focused website and landing page interfaces designed before a single line of code is written.',
        points: ['Desktop and mobile responsive layouts', 'Reusable Figma component libraries', 'Developer-ready design handoff'],
      },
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
  {
    id: 'seo',
    slug: 'seo',
    title: 'SEO',
    shortTitle: 'SEO',
    description:
      'Rank higher for the keywords your buyers actually search through clean keyword research, technical speed optimization, and high-authority guest posting.',
    heroHeadline: 'Rank Higher & Capture Organic Buyers With Technical & Authority SEO',
    heroSub:
      'Sustainable organic traffic comes from getting the fundamentals right: targeting commercial keywords with real buyer intent, making your site fast for Google and users, and earning authoritative backlinks through quality guest posting.',
    tags: ['Guest Posting', 'Speed Optimization', 'Keyword Research'],
    iconKey: 'seo',
    highlights: [
      'Buyer-intent keyword research and content mapping for service and product pages',
      'Technical speed optimization and Core Web Vitals tuning for higher rankings',
      'White-hat guest posting and niche outreach on real, high-authority sites',
    ],
    subServices: [
      {
        title: 'Guest Posting & Authority Links',
        summary:
          'Editorial backlink placements on real, vetted industry websites to build domain authority and referral traffic.',
        points: ['Manual outreach on niche-relevant sites', 'Original, human-written editorial articles', 'Clean anchor text and authority growth'],
      },
      {
        title: 'Speed Optimization',
        summary:
          'Technical Core Web Vitals optimization so your pages load fast for both Google crawlers and mobile visitors.',
        points: ['LCP, CLS, and INP performance tuning', 'Image, script, and caching optimization', '95+ mobile & desktop speed targets'],
      },
      {
        title: 'Keyword Research & On-Page SEO',
        summary:
          'Data-backed keyword mapping and on-page structure that targets searches with real buying intent.',
        points: ['Commercial & competitor gap research', 'Title tags, H1-H3 hierarchy, and schema', 'Internal linking and content optimization'],
      },
    ],
    deliverables: [
      'Comprehensive keyword research and competitor gap roadmap',
      'On-page SEO, schema markup, and internal linking architecture',
      'Core Web Vitals and page-speed optimization across mobile and desktop',
      'Authority guest posting placements and monthly ranking reports',
    ],
    process: [
      { step: '01. Keyword & Site Audit', detail: 'We uncover high-intent search terms and fix crawl, index, and speed issues.' },
      { step: '02. On-Page & Speed Fixes', detail: 'We optimize headings, metadata, schema, and Core Web Vitals load times.' },
      { step: '03. Authority Guest Posting', detail: 'We secure editorial placements on relevant, vetted websites in your niche.' },
      { step: '04. Rank & Traffic Tracking', detail: 'We monitor keyword movement, organic leads, and page conversions monthly.' },
    ],
    metrics: [
      { value: 'Top 3', label: 'Target Rankings' },
      { value: '+185%', label: 'Avg. Organic Lift' },
      { value: '95+', label: 'Mobile Speed Score' },
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pf-kora',
    client: 'Kora Leather Co.',
    industry: 'Handcrafted Leather Goods',
    category: 'Web Development',
    title: 'Shopify Store Rebuild & Faster Mobile Checkout',
    summary:
      'Kora Leather had strong repeat buyers, but their old theme took over five seconds to load on 4G mobile. We rebuilt the store on Shopify with cleaner product pages, quicker image loading, and a simpler cart drawer.',
    challenge:
      'Shoppers were dropping off between the product page and checkout because of slow scripts and cluttered mobile layouts.',
    solution:
      'Cleaned up bloated apps, redesigned the product gallery and size/care tabs, and simplified the mobile checkout flow.',
    impact: '+68% Mobile Conversion Rate',
    metrics: [
      { value: '+68%', label: 'Mobile Conv. Rate' },
      { value: '1.1s', label: 'Page Load Time' },
    ],
    tags: ['Shopify', 'Speed Optimization', 'CRO'],
    visualType: 'shopify',
    year: '2026',
  },
  {
    id: 'pf-medbridge',
    client: 'MedBridge Clinics',
    industry: 'Dental & Medical Care',
    category: 'Paid Ads',
    title: 'Local Google Search & Meta Patient Acquisition',
    summary:
      'Instead of boosting general clinic posts, we split campaigns by high-intent treatments on Google Search and paired them with short doctor-led trust videos on Facebook and Instagram.',
    challenge:
      'Previous campaigns brought in low-intent price shoppers who rarely showed up for booked consultations.',
    solution:
      'Built treatment-specific landing pages, filtered out irrelevant search terms weekly, and connected Meta CAPI to track confirmed appointments.',
    impact: '3.9x Return on Ad Spend',
    metrics: [
      { value: '3.9x', label: 'Tracked ROAS' },
      { value: '-38%', label: 'Cost Per Patient' },
    ],
    tags: ['Facebook & IG Ads', 'Google Ads', 'CAPI Tracking'],
    visualType: 'ads',
    year: '2026',
  },
  {
    id: 'pf-brightline',
    client: 'BrightLine Solar',
    industry: 'Residential Solar Energy',
    category: 'GoHighLevel',
    title: 'GoHighLevel Lead Pipeline & Instant WhatsApp Follow-Up',
    summary:
      'Homeowners comparing solar quotes rarely wait hours for a callback. We connected BrightLine’s ad forms straight to GoHighLevel with instant WhatsApp and SMS replies plus automatic survey booking.',
    challenge:
      'Sales reps were manually calling leads the next morning, by which time homeowners had already spoken with two competitors.',
    solution:
      'Set up instant 45-second WhatsApp/SMS qualification, automated reminder sequences, and a clear deal pipeline inside GoHighLevel.',
    impact: '3.2x More Booked Surveys',
    metrics: [
      { value: '3.2x', label: 'Booked Surveys' },
      { value: '45s', label: 'First Lead Reply' },
    ],
    tags: ['GoHighLevel', 'WhatsApp Automation', 'CRM Pipeline'],
    visualType: 'ghl',
    year: '2026',
  },
  {
    id: 'pf-peakfit',
    client: 'PeakFit Nutrition',
    industry: 'Sports Supplements',
    category: 'Creative Studio',
    title: 'Short-Form Ad Video Sprints & Static Creative Pack',
    summary:
      'PeakFit’s ad account was hitting creative fatigue every three weeks. Our creative team began delivering fresh 3-second video hooks, UGC edits, and clean comparison graphics on a weekly schedule.',
    challenge:
      'Rising CPMs and falling click-through rates were making it expensive to acquire first-time supplement buyers.',
    solution:
      'Produced modular Reels and TikTok video variations paired with bold static benefit cards tested weekly across Meta.',
    impact: '2.1x Higher Ad Click-Through Rate',
    metrics: [
      { value: '2.1x', label: 'Ad CTR Lift' },
      { value: '48h', label: 'Creative Turnaround' },
    ],
    tags: ['Video Editing', 'TikTok & Reels', 'Graphic Design'],
    visualType: 'creative',
    year: '2026',
  },
  {
    id: 'pf-noor',
    client: 'Noor Home Furnishings',
    industry: 'Furniture & Home Decor',
    category: 'SEO & Email',
    title: 'WordPress SEO Cleanup, Guest Posting & Klaviyo Flows',
    summary:
      'Noor relied heavily on paid ads for every sale. We fixed their WordPress site structure, targeted buyer-intent furniture keywords, earned niche backlinks through guest posting, and launched Klaviyo email flows.',
    challenge:
      'Organic traffic had stalled and one-time furniture buyers were rarely coming back for accent pieces.',
    solution:
      'Rebuilt category SEO pages, improved Core Web Vitals, published authority guest posts, and automated post-purchase Klaviyo sequences.',
    impact: '+145% Organic Traffic & Email Revenue',
    metrics: [
      { value: '+145%', label: 'Organic Visits' },
      { value: '28%', label: 'Email Revenue Share' },
    ],
    tags: ['WordPress', 'SEO & Guest Posting', 'Klaviyo'],
    visualType: 'seo',
    year: '2026',
  },
  {
    id: 'pf-craftroast',
    client: 'CraftRoast Coffee',
    industry: 'Specialty Coffee Roastery',
    category: 'Web Development',
    title: 'Custom Web Subscription Builder & Brand Refresh',
    summary:
      'Off-the-shelf templates made CraftRoast’s grind and delivery frequency choices confusing. We built a custom subscription flow from scratch so coffee drinkers can pick roast, grind, and schedule in three clicks.',
    challenge:
      'Visitors loved the coffee in cafes but abandoned the online subscription page because plan selection felt clunky.',
    solution:
      'Developed a custom-coded interactive subscription selector with Stripe billing and clean packaging visuals.',
    impact: '+92% Recurring Subscriptions',
    metrics: [
      { value: '+92%', label: 'New Subscribers' },
      { value: '98', label: 'Lighthouse Speed' },
    ],
    tags: ['Custom Code', 'Web App', 'Stripe Billing'],
    visualType: 'webapp',
    year: '2026',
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
  'Custom Code',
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
    id: 'cs-kora',
    client: 'Kora Leather Co.',
    industry: 'D2C Leather Goods',
    title: 'Shopify Store Rebuild + Mobile Checkout Optimization',
    tags: ['Shopify', 'Speed Optimization', 'Paid Ads'],
    metrics: [
      { value: '+68%', label: 'Mobile Conv. Rate' },
      { value: '1.1s', label: 'Mobile Load Time' },
    ],
    summary:
      'Replaced a slow, app-heavy Shopify theme with a clean product page layout and simplified mobile cart drawer.',
    challenge:
      'Shoppers coming from paid social were abandoning product pages due to 5-second mobile load times and cluttered options.',
    solution:
      'Rebuilt the storefront structure, trimmed unused scripts, and streamlined the cart-to-checkout path.',
    variant: 'dark-scarlet',
  },
  {
    id: 'cs-brightline',
    client: 'BrightLine Solar',
    industry: 'Residential Solar Energy',
    title: 'GoHighLevel Lead Pipeline & Instant WhatsApp Qualification',
    tags: ['GoHighLevel', 'Paid Ads', 'WhatsApp Automation'],
    metrics: [
      { value: '3.2x', label: 'Booked Surveys' },
      { value: '45s', label: 'First Lead Reply' },
    ],
    summary:
      'Wired Meta and Google lead forms directly into GoHighLevel so every homeowner gets an instant WhatsApp message and booking link.',
    challenge:
      'Manual next-day callbacks meant half of incoming solar inquiries had already booked with another installer.',
    solution:
      'Built an automated 45-second WhatsApp/SMS follow-up workflow, calendar reminders, and live rep pipeline tracking.',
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
      'Yes. We connect your current WordPress, Shopify, or custom website, along with Meta Lead Forms and Google Ads, directly into GoHighLevel so every inquiry triggers instant SMS/WhatsApp follow-ups and calendar booking.',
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
