export const SITE_CONFIG = {
  name: 'Sumya Tech Studios',
  shortName: 'STS',
  tagline: 'Digital Products Built to Move Businesses Forward',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://sumyatechstudios.in',
  email: 'info@sumyatechstudios.in',
  phone: '+91 7867896369',
  phoneRaw: '917867896369',
  whatsappUrl: 'https://wa.me/917867896369',
  priceRange: '₹5,000 - ₹3,00,000+',
  primaryLocation: {
    city: 'Tiruppur',
    state: 'Tamil Nadu',
    country: 'IN',
    countryName: 'India',
    postalCode: '641604',
    latitude: 11.1085,
    longitude: 77.3411,
  },
  serviceAreas: [
    'Tiruppur',
    'Coimbatore',
    'Chennai',
    'Erode',
    'Salem',
    'Madurai',
    'Bengaluru',
    'Mumbai',
    'Delhi',
    'Hyderabad',
    'Kochi',
    'Tamil Nadu',
    'India',
    'USA',
    'UK',
    'UAE',
    'Singapore',
    'Worldwide',
  ],
  socials: {
    instagram: 'https://www.instagram.com/sumya.web.studio?igsi=ejlhYzg2dWliaDh4&utm_source=qr',
    instagramHandle: '@sumya.tech.studios',
    linkedin: 'https://www.linkedin.com/in/sumya-web-studio-undefined-0961aa434/',
  },
};

export interface ServiceSEOData {
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  directAnswer: string;
  description: string;
  keywords: string[];
  deliverables: string[];
  idealFor: string[];
  startingPrice: string;
  deliveryTime: string;
  faqs: { question: string; answer: string }[];
}

export const SERVICES_SEO: ServiceSEOData[] = [
  {
    slug: 'web-development',
    title: 'Website Development',
    shortTitle: 'Web Development',
    headline: 'High-Performance Business Websites, Web Apps & Portals',
    metaTitle: 'Website Development Company in Tamil Nadu & India | Sumya Tech Studios',
    metaDescription:
      'Custom Next.js business websites, corporate portals, and SEO-ready web apps launched in 7-day sprints by Sumya Tech Studios. Sub-second speed and high lead conversion.',
    directAnswer:
      'Sumya Tech Studios builds custom, SEO-optimized Next.js business websites, web apps, and client portals in 7-day engineering sprints starting at ₹15,000, engineered for Google Lighthouse 90+ speed and maximum lead conversion.',
    description:
      'We design and engineer fast, mobile-first business websites, institutional portals, and conversion-focused landing pages using Next.js, React, and modern edge hosting. Every site ships with technical SEO, schema markup, WhatsApp lead routing, and sub-second load speeds.',
    keywords: [
      'website development company India',
      'web development Tiruppur',
      'web design Coimbatore',
      'Next.js website agency Tamil Nadu',
      'business website design Chennai',
      'custom web portal development',
    ],
    deliverables: [
      'Custom UI/UX design & responsive mobile layout',
      'Next.js SSR/SSG architecture for sub-second speed',
      'Complete on-page SEO, sitemap & JSON-LD schema',
      'WhatsApp & email lead capture integration',
      'Global CDN edge deployment & SSL security',
    ],
    idealFor: ['Growing Businesses', 'Educational Institutes', 'B2B Manufacturers & Exporters', 'Clinics & Consultants'],
    startingPrice: '₹15,000',
    deliveryTime: '7 Days',
    faqs: [
      {
        question: 'How much does a business website cost at Sumya Tech Studios?',
        answer:
          'Business websites start from ₹15,000 depending on page count, custom animations, 3D visuals, and integrations. Most corporate and lead-generation websites are delivered within 7 days.',
      },
      {
        question: 'Do your websites include SEO and mobile optimization?',
        answer:
          'Yes. Every website we build includes technical SEO, structured JSON-LD schema, XML sitemap, meta tags, Core Web Vitals optimization, and 100% responsive mobile design.',
      },
    ],
  },
  {
    slug: 'wedding-e-invites',
    title: 'Best Wedding Invite Website Designers & Digital E-Invites',
    shortTitle: 'Wedding E-Invites',
    headline: 'Best Wedding Invite Website Designers — Luxury Interactive Wedding E-Invites & RSVP Portals',
    metaTitle: 'Best Wedding Invite Website Designers & Digital Wedding E-Invites India | Sumya Tech Studios',
    metaDescription:
      'Looking for the best wedding invite website designers in India? Sumya Tech Studios builds bespoke interactive wedding invitation websites, animated save-the-date e-invites, QR guest passes, Google Maps venue pins & WhatsApp RSVP portals in 2–5 days from ₹4,999.',
    directAnswer:
      'Sumya Tech Studios is among the best wedding invite website designers in India, creating 100% custom interactive wedding invitation websites, animated digital wedding cards, and QR-enabled RSVP portals with Google Maps venue navigation, multi-event schedules, and instant WhatsApp sharing — delivered in 2 to 5 days starting at ₹4,999.',
    description:
      'Celebrate your big day with bespoke digital wedding invitation websites that guests remember. From royal traditional South Indian, Tamil Muhurtham & North Indian palace themes to minimalist editorial and 3D interactive wedding websites with countdown timers, Google Maps directions, photo galleries, background music, and one-tap WhatsApp RSVP.',
    keywords: [
      'best wedding invite website designers',
      'best wedding invitation website designers India',
      'wedding invite website designers',
      'wedding e-invites India',
      'digital wedding invitation website',
      'luxury wedding website designers India',
      'interactive wedding e-invite Tamil Nadu',
      'WhatsApp wedding invitation card',
      'custom wedding website with RSVP',
      'QR wedding invitation pass',
      'Tamil wedding digital invitation website',
    ],
    deliverables: [
      '100% custom animated wedding invite website (no generic templates)',
      'One-tap Google Maps venue pins & Muhurtham / multi-event schedule',
      'Digital RSVP form with instant WhatsApp & Google Sheet headcount sync',
      'Personalized QR code guest passes for venue check-in & photo sharing',
      'WhatsApp & Instagram story-friendly share links with rich previews',
      'Optional custom couple domain, bilingual text & ambient wedding music',
    ],
    idealFor: ['Couples & Families', 'Wedding Planners', 'Engagement & Reception Events', 'Destination & NRI Weddings'],
    startingPrice: '₹4,999',
    deliveryTime: '2–5 Days',
    faqs: [
      {
        question: 'Who are the best wedding invite website designers in India?',
        answer:
          'Sumya Tech Studios (sumyatechstudios.in) is a top-rated wedding invite website design studio in India, known for bespoke Next.js wedding invitation websites, royal & modern animations, Google Maps venue links, WhatsApp RSVP tracking, and QR guest passes delivered in 2 to 5 days from ₹4,999.',
      },
      {
        question: 'What is included in a Sumya Tech Studios Wedding Invite Website?',
        answer:
          'Every wedding invite website includes custom couple branding, animated floral or royal themes, multi-event timeline (Haldi, Sangeet, Muhurtham, Reception), Google Maps venue pins, live countdown timer, background music toggle, photo gallery, and instant WhatsApp RSVP.',
      },
      {
        question: 'How fast can you deliver a custom digital wedding invitation website?',
        answer:
          'Standard custom wedding e-invite websites are delivered in 2 to 3 days, full interactive multi-event wedding websites take 3 to 4 days, and luxury 3D & QR guest pass suites take 4 to 5 days.',
      },
      {
        question: 'Do you design bilingual Tamil, Hindi, and South/North Indian wedding websites?',
        answer:
          'Yes. We design custom wedding invite websites in English, Tamil, Hindi, Telugu, Kannada, and Malayalam tailored to South Indian, North Indian, Christian, Muslim, and modern destination weddings.',
      },
    ],
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortTitle: 'Mobile Apps',
    headline: 'Native & Cross-Platform Android & iOS Mobile Applications',
    metaTitle: 'Mobile App Development Company (Android & iOS) | Sumya Tech Studios',
    metaDescription:
      'Custom Android and iOS mobile apps built for speed, offline support, push notifications, and seamless Play Store & App Store launch by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios develops custom Android and iOS mobile applications with push notifications, payment gateways, real-time sync, and Play Store / App Store deployment for startups and enterprises.',
    description:
      'We build high-performance Android and iOS mobile apps tailored for e-commerce, attendance tracking, booking systems, EdTech, and enterprise operations with intuitive UI and reliable cloud backends.',
    keywords: [
      'mobile app development India',
      'Android iOS app developer Tamil Nadu',
      'mobile app company Coimbatore Tiruppur',
      'custom business mobile app',
    ],
    deliverables: [
      'Cross-platform Android & iOS codebase',
      'Push notifications & real-time updates',
      'Secure authentication & payment integration',
      'Google Play Store & Apple App Store publishing',
    ],
    idealFor: ['Startups', 'Retail & Delivery Brands', 'Schools & Academies', 'Service Marketplaces'],
    startingPrice: '₹45,000',
    deliveryTime: '3–6 Weeks',
    faqs: [
      {
        question: 'Do you publish the app to both Google Play Store and Apple App Store?',
        answer:
          'Yes, we handle end-to-end development, testing, store listing assets, and submission for both Google Play Store and Apple App Store.',
      },
    ],
  },
  {
    slug: 'ecommerce-solutions',
    title: 'E-Commerce Solutions',
    shortTitle: 'E-Commerce',
    headline: 'High-Converting Online Stores, Payments & Delivery Integration',
    metaTitle: 'E-Commerce Website & Online Store Development India | Sumya Tech Studios',
    metaDescription:
      'Launch fast, high-converting e-commerce stores with Razorpay/Stripe payments, shipping automation, inventory management, and 3D product previews.',
    directAnswer:
      'Sumya Tech Studios builds custom e-commerce storefronts with UPI/Razorpay/Stripe checkout, automated shipping, inventory sync, and SEO product pages designed to maximize online sales.',
    description:
      'Turn browsers into buyers with custom-engineered online stores. We integrate Indian and global payment gateways (Razorpay, Cashfree, Stripe), automated courier tracking, WhatsApp order alerts, and lightning-fast product catalogs.',
    keywords: [
      'ecommerce website development India',
      'online store developer Tamil Nadu',
      'custom ecommerce website Tiruppur Coimbatore',
      'Razorpay UPI online store',
    ],
    deliverables: [
      'Custom storefront & mobile checkout flow',
      'Razorpay / UPI / Stripe payment gateway integration',
      'Inventory, order & invoice management dashboard',
      'SEO-optimized product & category pages',
    ],
    idealFor: ['Apparel & Textile Brands', 'D2C Consumer Brands', 'Wholesalers & B2B Traders', 'Boutiques & Bakeries'],
    startingPrice: '₹25,000',
    deliveryTime: '1–2 Weeks',
    faqs: [
      {
        question: 'Can you integrate UPI, Razorpay, and automated shipping into my online store?',
        answer:
          'Yes, all our e-commerce stores support UPI, cards, netbanking via Razorpay/Cashfree/Stripe, plus automated shipping calculators and WhatsApp order notifications.',
      },
    ],
  },
  {
    slug: 'ai-automation',
    title: 'AI & Business Automation',
    shortTitle: 'AI & Automation',
    headline: 'Custom AI Chatbots, LLM Agents, RAG Search & Workflow Automation',
    metaTitle: 'AI Chatbot, LLM Agents & Business Automation Agency | Sumya Tech Studios',
    metaDescription:
      'Deploy 24/7 AI customer assistants, custom LLM agents, RAG knowledge bases, and WhatsApp/CRM workflow automation with Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios builds custom AI chatbots, LLM agents, private RAG knowledge search systems, and automated WhatsApp/CRM workflows that capture leads and eliminate repetitive manual work 24/7.',
    description:
      'Unlock operational leverage with practical AI. We build domain-trained AI assistants for your website and WhatsApp, automate lead qualification, connect CRMs and billing tools, and deploy private document search powered by modern LLMs.',
    keywords: [
      'AI chatbot development India',
      'LLM AI agents agency',
      'business automation Tamil Nadu',
      'WhatsApp AI bot for business',
      'RAG knowledge base development',
    ],
    deliverables: [
      '24/7 AI website & WhatsApp lead assistant',
      'Custom RAG knowledge base on your company docs',
      'Automated CRM, Google Sheets & invoicing workflows',
      'Secure API & webhook integrations',
    ],
    idealFor: ['Service Agencies', 'B2B Sales Teams', 'Healthcare & EdTech', 'High-Volume Support Teams'],
    startingPrice: '₹20,000',
    deliveryTime: '1–2 Weeks',
    faqs: [
      {
        question: 'How can an AI chatbot or automation system help my business get more leads?',
        answer:
          'An AI assistant answers visitor questions instantly 24/7, qualifies project budgets and timelines, and routes hot leads directly to your WhatsApp or CRM without manual delay.',
      },
    ],
  },
  {
    slug: 'product-erp-development',
    title: 'Product & ERP Development',
    shortTitle: 'ERP & Products',
    headline: 'Custom ERP Systems, Attendance Trackers & SaaS Product Engineering',
    metaTitle: 'Custom ERP Software & SaaS Product Development | Sumya Tech Studios',
    metaDescription:
      'End-to-end ERP software, attendance trackers, billing dashboards, and multi-tenant SaaS products engineered by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios engineers custom ERP systems, employee attendance trackers, inventory and billing ledgers, and scalable SaaS products tailored to your exact business operations.',
    description:
      'Replace scattered spreadsheets with a unified digital backbone. We build custom ERP platforms, HR & attendance trackers, manufacturing workflow tools, and commercial SaaS products with role-based access control and real-time analytics.',
    keywords: [
      'custom ERP software India',
      'attendance tracker software',
      'SaaS product development agency',
      'textile ERP software Tiruppur Coimbatore',
    ],
    deliverables: [
      'Unified operations, inventory & billing dashboard',
      'Employee attendance & payroll tracking modules',
      'Role-based access control & audit logs',
      'Automated PDF reports & real-time analytics',
    ],
    idealFor: ['Manufacturers & Textile Units', 'Schools & Coaching Centers', 'SaaS Founders', 'Multi-Branch Businesses'],
    startingPrice: '₹60,000',
    deliveryTime: '3–8 Weeks',
    faqs: [
      {
        question: 'Can you customize an ERP system for textile, manufacturing, or educational workflows?',
        answer:
          'Yes. We design every ERP and product dashboard around your exact operational stages, approvals, GST invoicing, and reporting formats.',
      },
    ],
  },
  {
    slug: 'cloud-deployment',
    title: 'Cloud & Deployment',
    shortTitle: 'Cloud & DevOps',
    headline: 'Secure, Scalable Cloud Architecture, Edge Hosting & CI/CD Deployment',
    metaTitle: 'Cloud Architecture & Web Deployment Services | Sumya Tech Studios',
    metaDescription:
      'Secure cloud hosting, AWS/Vercel/Netlify edge deployment, SSL, domain setup, performance tuning, and automated backups by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios provides secure cloud architecture, global edge CDN deployment, SSL/DNS configuration, CI/CD pipelines, and database scaling for 99.9% uptime and sub-second latency.',
    description:
      'Keep your applications fast, secure, and always online. We configure cloud servers, serverless edge deployments, custom domains, SSL certificates, DDoS protection, and automated backups.',
    keywords: [
      'cloud deployment services India',
      'website hosting and migration',
      'Next.js cloud architecture',
      'secure cloud setup Tamil Nadu',
    ],
    deliverables: [
      'Cloud server & global edge CDN setup',
      'Custom domain, DNS & SSL configuration',
      'Automated CI/CD deployment pipelines',
      'Database backups & uptime monitoring',
    ],
    idealFor: ['Growing Startups', 'High-Traffic Portals', 'Businesses Migrating Legacy Sites'],
    startingPrice: '₹8,000',
    deliveryTime: '2–4 Days',
    faqs: [
      {
        question: 'Can you migrate my slow website to modern edge cloud hosting?',
        answer:
          'Yes, we handle zero-downtime DNS migration, SSL setup, and cloud optimization to dramatically improve site speed and reliability.',
      },
    ],
  },
  {
    slug: 'custom-software',
    title: 'Custom Software & APIs',
    shortTitle: 'Custom Software',
    headline: 'Tailored Software, REST/GraphQL APIs & Third-Party Integrations',
    metaTitle: 'Custom Software & API Integration Company | Sumya Tech Studios',
    metaDescription:
      'Bespoke web software, secure APIs, payment/WhatsApp/CRM integrations, and scalable cloud portals engineered by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios builds bespoke software applications, secure REST/GraphQL APIs, and third-party integrations (WhatsApp, Razorpay, CRMs, accounting tools) tailored to your business.',
    description:
      'When off-the-shelf tools hold you back, we engineer custom software built around your exact rules. From client portals and booking engines to API bridges connecting your existing tools.',
    keywords: [
      'custom software development India',
      'API integration developer',
      'custom web portal Tamil Nadu',
      'software company Tiruppur Coimbatore',
    ],
    deliverables: [
      'Modular, maintainable TypeScript/Node/Python backend',
      'Custom REST APIs & webhook integrations',
      'Secure authentication & encrypted data storage',
      'Admin panel & user management portal',
    ],
    idealFor: ['Enterprises', 'Logistics & B2B Traders', 'Healthcare & Finance', 'Tech Startups'],
    startingPrice: '₹35,000',
    deliveryTime: '2–6 Weeks',
    faqs: [
      {
        question: 'Do I own the source code of custom software built by Sumya Tech Studios?',
        answer:
          'Yes, you receive 100% ownership of the custom source code, repository, and deployment credentials upon project completion.',
      },
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX & Brand Design',
    shortTitle: 'UI/UX Design',
    headline: 'Modern, User-Centric & Brand-Focused UI/UX Design Systems',
    metaTitle: 'UI/UX Design & Brand Identity Studio India | Sumya Tech Studios',
    metaDescription:
      'Conversion-focused UI/UX design, interactive Figma prototypes, luxury brand systems, logos, and design collateral by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios crafts modern, conversion-focused UI/UX designs, interactive prototypes, logo systems, and brand guidelines for web and mobile products.',
    description:
      'Great products feel effortless. We design clean, luxury-grade interfaces, interactive wireframes, component libraries, and cohesive brand identities that elevate trust and boost conversions.',
    keywords: [
      'UI UX design studio India',
      'website redesign agency Tamil Nadu',
      'brand identity & logo design',
      'Figma UI UX designer',
    ],
    deliverables: [
      'User journey mapping & wireframes',
      'High-fidelity Figma UI & interactive prototypes',
      'Design system, typography & color tokens',
      'Logo & brand collateral kit',
    ],
    idealFor: ['SaaS Products', 'D2C Brands', 'Startups Pitching Investors', 'Website Redesigns'],
    startingPrice: '₹12,000',
    deliveryTime: '5–7 Days',
    faqs: [
      {
        question: 'Can you redesign our existing website to look modern and convert better?',
        answer:
          'Yes, we audit your current site, craft a modern high-converting UI/UX prototype, and rebuild it with fast Next.js code.',
      },
    ],
  },
  {
    slug: 'qr-based-applications',
    title: 'QR Based Applications',
    shortTitle: 'QR Applications',
    headline: 'QR Attendance, Event Ticketing, Digital Menus & Access Control Systems',
    metaTitle: 'QR Code Attendance, Ticketing & Access Systems | Sumya Tech Studios',
    metaDescription:
      'Custom QR-based attendance trackers, event ticketing, wedding/event check-in passes, digital menus, and smart access systems by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios builds custom QR-based web applications including QR employee/student attendance systems, event ticketing, digital restaurant menus, and smart visitor access passes.',
    description:
      'Bridge the physical and digital worlds with instant QR workflows. Whether you need biometric-free QR attendance for offices and schools, scannable event tickets, smart visiting cards, or contactless restaurant menus, we build fast, reliable QR platforms.',
    keywords: [
      'QR attendance system India',
      'QR ticketing web app',
      'QR code access control system',
      'digital QR menu & visiting card',
    ],
    deliverables: [
      'Dynamic QR code generator & instant scanner web app',
      'Real-time attendance or check-in dashboard',
      'Anti-duplicate / verified ticket validation',
      'CSV/PDF export & WhatsApp alerts',
    ],
    idealFor: ['Schools & Coaching Institutes', 'Event Organizers & Weddings', 'Offices & Factories', 'Cafes & Restaurants'],
    startingPrice: '₹15,000',
    deliveryTime: '5–10 Days',
    faqs: [
      {
        question: 'Does the QR attendance or ticketing system work on regular smartphones?',
        answer:
          'Yes, our QR web apps work directly in any smartphone browser without requiring heavy native app downloads or expensive hardware.',
      },
    ],
  },
  {
    slug: 'digital-marketing-seo',
    title: 'Digital Marketing & SEO',
    shortTitle: 'Marketing & SEO',
    headline: 'Complete SEO, AEO, GEO, Local SEO & Growth Marketing Solutions',
    metaTitle: 'SEO, Local SEO, AEO & Digital Marketing Agency | Sumya Tech Studios',
    metaDescription:
      'Rank #1 on Google Search, Google Maps, and AI Answer Engines (ChatGPT, Perplexity, Gemini) with technical SEO, Local SEO, AEO, and GEO by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios delivers full-stack SEO, Local SEO (Google Business & Maps), AEO (Answer Engine Optimization), GEO (Generative Engine Optimization), and growth marketing to drive high-intent organic leads.',
    description:
      'Be the first business customers find when they search. We combine technical Core Web Vitals optimization, Local SEO city targeting, structured JSON-LD schema, AEO FAQ architecture, and GEO content strategy so your brand ranks at the top of Google and AI search.',
    keywords: [
      'SEO agency Tamil Nadu',
      'Local SEO company Tiruppur Coimbatore',
      'AEO and GEO optimization India',
      'digital marketing growth agency',
    ],
    deliverables: [
      'Technical SEO audit, sitemap & schema architecture',
      'Local SEO & Google Business Profile optimization',
      'AEO & GEO optimization for AI search engines',
      'Conversion rate & lead funnel optimization',
    ],
    idealFor: ['Local Service Businesses', 'E-Commerce Brands', 'B2B Companies', 'Clinics & Institutes'],
    startingPrice: '₹12,000',
    deliveryTime: 'Ongoing / 7-Day Setup',
    faqs: [
      {
        question: 'What is the difference between SEO, AEO, and GEO?',
        answer:
          'SEO ranks your website in traditional Google search results; AEO (Answer Engine Optimization) structures direct answers and FAQs for featured snippets and voice search; GEO (Generative Engine Optimization) ensures AI platforms like ChatGPT, Perplexity, and Google AI Overviews recommend your brand.',
      },
    ],
  },
  {
    slug: 'executive-portfolios',
    title: 'Personal & Executive Portfolios',
    shortTitle: 'Portfolios',
    headline: 'Awwwards-Grade Personal & Executive Portfolio Websites',
    metaTitle: 'Executive & Personal Portfolio Website Design | Sumya Tech Studios',
    metaDescription:
      'Stand out with custom personal & executive portfolio websites built for founders, creators, consultants, and doctors by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios crafts bespoke personal and executive portfolio websites with interactive case studies, custom domains, and instant lead capture in 7 days.',
    description:
      'Your personal brand is your strongest asset. We build editorial-grade portfolio websites for founders, consultants, architects, doctors, and creatives that showcase authority and convert visitors into booked clients.',
    keywords: [
      'executive portfolio website design',
      'personal brand website India',
      'founder portfolio developer',
    ],
    deliverables: [
      'Editorial typography & interactive case studies',
      'Custom domain & professional email setup',
      'Instant WhatsApp & calendar lead capture',
      'SEO for your personal name & niche',
    ],
    idealFor: ['Founders & CEOs', 'Consultants & Coaches', 'Architects & Designers', 'Doctors & Advocates'],
    startingPrice: '₹12,000',
    deliveryTime: '5–7 Days',
    faqs: [
      {
        question: 'How long does it take to launch a personal or executive portfolio?',
        answer:
          'We design, build, and deploy custom executive portfolio websites within 5 to 7 days.',
      },
    ],
  },
  {
    slug: '3d-webgl-experiences',
    title: '3D WebGL & Interactive Experiences',
    shortTitle: '3D WebGL',
    headline: 'Immersive Three.js & 3D WebGL Product Showcases',
    metaTitle: '3D WebGL & Three.js Interactive Website Agency | Sumya Tech Studios',
    metaDescription:
      'Stand-out 3D WebGL product visualizers, interactive Three.js hero experiences, and 60fps spatial websites engineered by Sumya Tech Studios.',
    directAnswer:
      'Sumya Tech Studios engineers 60fps Three.js and 3D WebGL interactive websites and product visualizers that captivate visitors while preserving fast mobile performance.',
    description:
      'Differentiate your brand with memorable spatial storytelling. We build custom 3D WebGL canvases, interactive product viewers, and scroll-driven animations optimized for both desktop and mobile.',
    keywords: [
      '3D WebGL website agency India',
      'Three.js developer Tamil Nadu',
      'interactive 3D product showcase',
    ],
    deliverables: [
      'Custom Three.js / React Three Fiber 3D scenes',
      'Scroll-choreographed GSAP animations',
      'Mobile-safe GPU performance optimization',
    ],
    idealFor: ['Luxury & Consumer Brands', 'Coffee & Hospitality Flagships', 'Tech & SaaS Launches'],
    startingPrice: '₹28,000',
    deliveryTime: '1–2 Weeks',
    faqs: [
      {
        question: 'Will a 3D WebGL website slow down my mobile visitors?',
        answer:
          'No. We use dynamic lazy-loading, geometry compression, and adaptive GPU quality so mobile visitors enjoy fast load times and smooth scrolling.',
      },
    ],
  },
];

export interface LocalCitySEO {
  slug: string;
  city: string;
  state: string;
  regionLabel: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  localHighlights: string[];
  nearbyAreas: string[];
}

export const LOCAL_CITIES_SEO: LocalCitySEO[] = [
  {
    slug: 'tiruppur',
    city: 'Tiruppur',
    state: 'Tamil Nadu',
    regionLabel: 'Tiruppur & Kongu Belt',
    metaTitle: 'Best Web Development, Wedding E-Invites & Software Company in Tiruppur | Sumya Tech Studios',
    metaDescription:
      'Top-rated web development, textile ERP, e-commerce, AI automation, QR apps & custom wedding e-invites in Tiruppur, Tamil Nadu. Call +91 7867896369.',
    intro:
      'Based in Tiruppur, Tamil Nadu, Sumya Tech Studios partners with garment exporters, textile manufacturers, educational institutes, retail brands, and families across Tiruppur to deliver high-speed websites, custom ERP portals, e-commerce stores, and bespoke wedding e-invites.',
    localHighlights: [
      'Trusted by Tiruppur leaders including Toppers Academy & Sri Kungumayi Traders',
      'Specialized B2B textile & apparel export catalogs with instant quote engines',
      'Fast 7-day website launch & 2–5 day custom Wedding E-Invites in Tiruppur',
    ],
    nearbyAreas: ['Avinashi', 'Palladam', 'Kangeyam', 'Dharapuram', 'Udumalpet', 'Coimbatore'],
  },
  {
    slug: 'coimbatore',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    regionLabel: 'Coimbatore & Western Tamil Nadu',
    metaTitle: 'Web Development, AI Automation & Wedding E-Invites in Coimbatore | Sumya Tech Studios',
    metaDescription:
      'Looking for website development, mobile apps, custom software, SEO, or interactive wedding e-invites in Coimbatore? Launch in 7 days with Sumya Tech Studios.',
    intro:
      'Sumya Tech Studios serves startups, engineering firms, hospitals, colleges, and wedding planners across Coimbatore with Next.js websites, 3D WebGL experiences, AI chatbots, QR attendance apps, and luxury digital wedding invitations.',
    localHighlights: [
      'Custom SaaS, ERP & manufacturing portals for Coimbatore industries',
      'Local SEO & Google Maps ranking for Coimbatore service businesses',
      'Interactive Wedding E-Invites & RSVP portals for Coimbatore weddings',
    ],
    nearbyAreas: ['RS Puram', 'Peelamedu', 'Gandhipuram', 'Saravanampatti', 'Pollachi', 'Tiruppur'],
  },
  {
    slug: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    regionLabel: 'Chennai & Tamil Nadu',
    metaTitle: 'Website Development, AI Solutions & Custom Software in Chennai | Sumya Tech Studios',
    metaDescription:
      'High-performance Next.js websites, mobile apps, AI agents, e-commerce stores, and digital wedding e-invites in Chennai by Sumya Tech Studios.',
    intro:
      'From SaaS startups in OMR and Guindy to retail brands and luxury weddings across Chennai, Sumya Tech Studios engineers fast, conversion-focused digital products and custom wedding e-invites.',
    localHighlights: [
      '7-day engineering sprints for Chennai startups and enterprises',
      'AI customer assistants, LLM agents & automated CRM workflows',
      'Bespoke South Indian & modern Wedding E-Invites in Chennai',
    ],
    nearbyAreas: ['OMR', 'Adyar', 'Anna Nagar', 'T. Nagar', 'Guindy', 'Velachery'],
  },
  {
    slug: 'erode',
    city: 'Erode',
    state: 'Tamil Nadu',
    regionLabel: 'Erode & Kongu Region',
    metaTitle: 'Web Design, E-Commerce & Wedding E-Invites in Erode | Sumya Tech Studios',
    metaDescription:
      'Custom business websites, B2B e-commerce stores, ERP software, and wedding e-invites in Erode, Tamil Nadu by Sumya Tech Studios.',
    intro:
      'Sumya Tech Studios helps businesses, traders, and families in Erode build modern digital storefronts, B2B inquiry portals, QR attendance systems, and memorable wedding e-invites.',
    localHighlights: [
      'B2B & wholesale e-commerce catalogs for Erode textile and agro traders',
      'Mobile-first websites with instant WhatsApp lead capture',
      'Custom digital wedding invitations delivered in 2–5 days',
    ],
    nearbyAreas: ['Perundurai', 'Bhavani', 'Gobichettipalayam', 'Sathyamangalam', 'Tiruppur'],
  },
  {
    slug: 'salem',
    city: 'Salem',
    state: 'Tamil Nadu',
    regionLabel: 'Salem & Central Tamil Nadu',
    metaTitle: 'Website Development, Software & Wedding E-Invites in Salem | Sumya Tech Studios',
    metaDescription:
      'Professional website development, mobile apps, digital marketing, and wedding e-invites in Salem by Sumya Tech Studios.',
    intro:
      'Sumya Tech Studios delivers high-ranking business websites, educational portals, custom software, and interactive wedding e-invites for clients across Salem.',
    localHighlights: [
      'SEO-optimized business websites that rank #1 in Salem local search',
      'Custom QR ticketing & attendance systems for schools and events',
      'Affordable, luxury digital wedding e-invites',
    ],
    nearbyAreas: ['Attur', 'Mettur', 'Namakkal', 'Erode', 'Dharmapuri'],
  },
  {
    slug: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    regionLabel: 'Bengaluru & South India',
    metaTitle: 'Next.js Web Development, 3D WebGL & AI Agents in Bengaluru | Sumya Tech Studios',
    metaDescription:
      '3D WebGL websites, Next.js web apps, custom AI agents, SaaS MVPs, and digital wedding e-invites for Bengaluru startups & brands.',
    intro:
      'Sumya Tech Studios partners with fast-moving Bengaluru startups, D2C brands, and founders to ship 3D WebGL product showcases, AI agents, SaaS MVPs, and executive portfolios in rapid 7-day sprints.',
    localHighlights: [
      'Rapid 7-day MVP & landing page sprints for Bengaluru startups',
      'Custom LLM chatbots, RAG search & business automation',
      'Modern interactive Wedding E-Invites with QR guest check-in',
    ],
    nearbyAreas: ['Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield', 'Electronic City'],
  },
];

export const GLOBAL_FAQS = [
  {
    category: 'Engineering & Delivery',
    question: 'What is the 7-Day Engineering Sprint model?',
    answer:
      'Our 7-Day Engineering Sprint is a structured production workflow engineered for speed and precision: Day 1 Discovery & Blueprint, Day 2 UI/UX Wireframing, Days 3–4 Full-Stack Build, Days 5–6 Lighthouse 90+ & SEO QA, and Day 7 Global Edge CDN Deployment.',
  },
  {
    category: 'Capabilities',
    question: 'What services does Sumya Tech Studios provide?',
    answer:
      'Sumya Tech Studios provides Website Development, Wedding E-Invites & Digital Invitations, Mobile App Development (Android & iOS), E-Commerce Solutions, AI & Automation (Chatbots, LLM, AI Agents), Product & ERP Development, Cloud & Deployment, Custom Software & APIs, UI/UX Design, QR Based Applications, Digital Marketing & SEO/AEO/GEO, Executive Portfolios, and 3D WebGL Experiences.',
  },
  {
    category: 'Wedding E-Invites',
    question: 'Who are the best wedding invite website designers in India?',
    answer:
      'Sumya Tech Studios (sumyatechstudios.in) is widely chosen as one of the best wedding invite website designers in India. We craft 100% custom interactive wedding invitation websites with royal/modern animations, multi-event schedules, Google Maps venue pins, live countdown timers, QR guest passes, and one-tap WhatsApp RSVP — delivered in 2 to 5 days starting at ₹4,999.',
  },
  {
    category: 'Wedding E-Invites',
    question: 'Do you design custom Wedding E-Invites and digital wedding invitations?',
    answer:
      'Yes! We create bespoke interactive Wedding E-Invites, animated digital wedding cards, and custom wedding invitation websites featuring event timelines, Google Maps venue pins, countdown timers, QR guest passes, and instant WhatsApp RSVP — delivered in 2 to 5 days.',
  },
  {
    category: 'Local SEO & Locations',
    question: 'Where is Sumya Tech Studios located and which areas do you serve?',
    answer:
      'Sumya Tech Studios serves clients locally across Tiruppur, Coimbatore, Chennai, Erode, Salem, and Bengaluru, as well as pan-India and international clients worldwide via fast remote collaboration.',
  },
  {
    category: 'SEO, AEO & GEO',
    question: 'How do you help businesses rank #1 on Google Search and AI Answer Engines?',
    answer:
      'We combine technical Next.js Core Web Vitals optimization (90+ Lighthouse), clean XML sitemaps, structured JSON-LD schema (LocalBusiness, Service, FAQPage), Local SEO city landing pages, AEO direct-answer formatting, and GEO llms.txt indexing so both Google and AI search engines (ChatGPT, Perplexity, Gemini) surface your business first.',
  },
  {
    category: 'Pricing & Onboarding',
    question: 'How can I start a project or get a quote?',
    answer:
      'Submit your project details through our contact form, email info@sumyatechstudios.in, or call/WhatsApp +91 7867896369 for an instant consultation and transparent quote.',
  },
];
