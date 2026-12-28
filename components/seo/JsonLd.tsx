'use client';

import { GLOBAL_FAQS, SERVICES_SEO, SITE_CONFIG } from '@/lib/seo-config';

export function JsonLd() {
  const baseUrl = SITE_CONFIG.url;

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${baseUrl}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: [
      'STS',
      'Sumya Tech Studios',
      'Sumya Tech Studios Digital Agency',
      'Sumya Tech Studios Wedding Invite Website Designers',
    ],
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    image: `${baseUrl}/logo.png`,
    description:
      'Sumya Tech Studios is ranked among the best wedding invite website designers in India and a full-cycle digital product studio engineering bespoke interactive wedding invitation websites (2–5 day delivery, WhatsApp RSVP, Google Maps, QR guest passes), Next.js websites, mobile apps, AI chatbots, ERP software, and SEO/AEO/GEO growth.',
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    priceRange: SITE_CONFIG.priceRange,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE_CONFIG.primaryLocation.city,
      addressRegion: SITE_CONFIG.primaryLocation.state,
      postalCode: SITE_CONFIG.primaryLocation.postalCode,
      addressCountry: SITE_CONFIG.primaryLocation.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.primaryLocation.latitude,
      longitude: SITE_CONFIG.primaryLocation.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '21:00',
      },
    ],
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    sameAs: [SITE_CONFIG.socials.instagram, SITE_CONFIG.socials.linkedin],
    founder: {
      '@type': 'Person',
      '@id': `${baseUrl}/#founder`,
      name: 'Kungumapriyaa M',
      jobTitle: 'Founder & Lead Software Architect',
      url: baseUrl,
      sameAs: ['https://www.linkedin.com/in/kungumapriyaa-m/'],
      worksFor: {
        '@id': `${baseUrl}/#organization`,
      },
    },
    knowsAbout: [
      'Best Wedding Invite Website Designers',
      'Custom Digital Wedding Invitation Websites',
      'Interactive Wedding E-Invites & WhatsApp RSVP Portals',
      'Website Development',
      'Mobile App Development (Android & iOS)',
      'E-Commerce Storefronts',
      'AI Agents, Chatbots & LLM Automation',
      'ERP & Attendance Tracker Software',
      'Cloud & DevOps Deployment',
      'Custom Software & APIs',
      'UI/UX System Design',
      'QR Based Attendance & Ticketing Applications',
      'SEO, Local SEO, AEO & GEO Optimization',
      '3D WebGL & Three.js Architecture',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Sumya Tech Studios Complete Digital Services',
      itemListElement: [
        {
          '@type': 'Offer',
          url: `${baseUrl}/best-wedding-invite-website-designers`,
          priceCurrency: 'INR',
          price: '4999',
          itemOffered: {
            '@type': 'Service',
            name: 'Best Wedding Invite Website Designers — Bespoke Wedding Invitation Websites',
            description:
              '100% custom interactive wedding invite websites with royal/modern themes, Google Maps venue pins, countdown timers, WhatsApp RSVP, and QR guest passes delivered in 2 to 5 days.',
            url: `${baseUrl}/best-wedding-invite-website-designers`,
          },
        },
        ...SERVICES_SEO.map((service) => ({
          '@type': 'Offer',
          url: `${baseUrl}/services/${service.slug}`,
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.directAnswer,
            url: `${baseUrl}/services/${service.slug}`,
          },
        })),
      ],
    },
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.tagline,
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '#faq'],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GLOBAL_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
