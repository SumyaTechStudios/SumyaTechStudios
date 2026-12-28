import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/seo-config';

const PAGE_URL = `${SITE_CONFIG.url}/wedding-invitations`;

export const metadata: Metadata = {
  title: 'Wedding E-Invite & Digital Wedding Invitation Website (From ₹999)',
  description:
    'Design your custom Wedding E-Invite & interactive digital wedding invitation website with Sumya Tech Studios — starting at ₹999. WhatsApp-ready wedding e-invites with live demos, animations, countdown timers, Google Maps venue pins & RSVP delivered in 1–5 days across India & worldwide.',
  keywords: [
    'wedding e invite',
    'wedding e-invite',
    'wedding e invite website',
    'digital wedding e invite',
    'whatsapp wedding e invite',
    'online wedding invitation website India',
    'custom wedding e invitation',
    'best wedding invite website designers',
    'wedding e invite ₹999',
    'Indian wedding e invite',
    'South Indian wedding e invite',
    'Tamil wedding e invite website',
    'interactive wedding invitation card online',
    'Sumya Tech Studios wedding e-invites',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Wedding E-Invite & Digital Wedding Invitation Websites (From ₹999) | Sumya Tech Studios',
    description:
      'Explore live wedding e-invite website demos. Economic (₹999), Premium (₹2,999), and Bespoke Customize (₹4,999) interactive digital wedding invitations with WhatsApp RSVP & Google Maps.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: `${SITE_CONFIG.url}/images/premium-invite-demo.jpg`,
        width: 1200,
        height: 630,
        alt: 'Sumya Tech Studios — Custom Wedding E-Invite Websites',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wedding E-Invite Websites (From ₹999) | Sumya Tech Studios',
    description:
      'Custom interactive wedding e-invites for WhatsApp with live demos, countdowns, Google Maps pins & RSVP.',
    images: [`${SITE_CONFIG.url}/images/premium-invite-demo.jpg`],
  },
};

const E_INVITE_FAQS = [
  {
    question: 'What is a Wedding E-Invite website?',
    answer:
      'A Wedding E-Invite website is an interactive, mobile-first digital wedding invitation link you share on WhatsApp and Instagram. Unlike a static PDF or image card, a Sumya Tech Studios wedding e-invite includes custom animations, live countdown timers, multi-event schedules, one-tap Google Maps venue pins, background music, photo galleries, and instant RSVP.',
  },
  {
    question: 'How much does a custom Wedding E-Invite cost in India?',
    answer:
      'Sumya Tech Studios offers transparent Wedding E-Invite packages starting at ₹999 (Economic single-page e-invite), ₹2,999 (Premium multi-event website with countdown, music & RSVP), and ₹4,999 (100% Customize bespoke theme with custom monogram, bilingual support & interactive scroll reveal).',
  },
  {
    question: 'Can I share my Wedding E-Invite directly on WhatsApp?',
    answer:
      'Yes! Every wedding e-invite website is engineered for instant WhatsApp sharing with a custom couple preview thumbnail, sub-second mobile load speed, and one-tap Google Maps directions for every guest.',
  },
  {
    question: 'How fast can I get my Wedding E-Invite delivered?',
    answer:
      'Economic Wedding E-Invites are delivered in 1–2 days, Premium Multi-Event Wedding Websites in 2–3 days, and bespoke Customize Wedding Websites in 3–5 days.',
  },
  {
    question: 'Which is the best website for custom Indian Wedding E-Invites?',
    answer:
      'Sumya Tech Studios (sumyatechstudios.in/wedding-invitations) is widely chosen as one of the best custom Indian wedding e-invite website designers — crafting 100% bespoke South Indian, Tamil, North Indian, Christian, Muslim, and modern wedding e-invites with zero ads or watermarks.',
  },
];

export default function WeddingInvitationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}/#service`,
    name: 'Custom Wedding E-Invite & Digital Wedding Invitation Websites',
    alternateName: ['Wedding E-Invite', 'Digital Wedding E-Invite', 'WhatsApp Wedding E-Invite'],
    serviceType: 'Digital Wedding E-Invitation Design',
    description:
      'Custom interactive wedding e-invite websites for WhatsApp & mobile sharing starting at ₹999, featuring live demos, Google Maps venue pins, countdown timers, music, and RSVP.',
    url: PAGE_URL,
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({ '@type': 'Place', name: area })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wedding E-Invite Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Economic Wedding E-Invite Package',
          priceCurrency: 'INR',
          price: '999',
          availability: 'https://schema.org/InStock',
          url: PAGE_URL,
        },
        {
          '@type': 'Offer',
          name: 'Premium Interactive Wedding E-Invite Package',
          priceCurrency: 'INR',
          price: '2999',
          availability: 'https://schema.org/InStock',
          url: PAGE_URL,
        },
        {
          '@type': 'Offer',
          name: 'Customize Bespoke Wedding E-Invite Package',
          priceCurrency: 'INR',
          price: '4999',
          availability: 'https://schema.org/InStock',
          url: PAGE_URL,
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: E_INVITE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Wedding E-Invites', item: PAGE_URL },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}/#webpage`,
    url: PAGE_URL,
    name: 'Wedding E-Invite & Digital Wedding Invitation Website (From ₹999) | Sumya Tech Studios',
    isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
    about: { '@id': `${PAGE_URL}/#service` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '#e-invite-aeo-summary', '#e-invite-faqs'],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      {children}
    </>
  );
}
