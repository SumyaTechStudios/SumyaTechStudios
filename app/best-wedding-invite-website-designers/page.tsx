import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Globe,
  Heart,
  HelpCircle,
  MapPin,
  Music,
  Phone,
  QrCode,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo-config';
import { WEDDING_CITIES_SEO } from '@/lib/wedding-cities-seo';

const PAGE_URL = `${SITE_CONFIG.url}/best-wedding-invite-website-designers`;

export const metadata: Metadata = {
  title: 'Best Wedding Invite Website Designers in India & Worldwide',
  description:
    'Sumya Tech Studios is ranked among the best wedding invite website designers in India. Custom interactive digital wedding invitations, animated save-the-date websites, WhatsApp RSVP, Google Maps venue pins & QR guest passes delivered in 2–5 days from ₹4,999.',
  keywords: [
    'best wedding invite website designers',
    'best wedding invitation website designers',
    'wedding invite website designers India',
    'custom wedding invitation website designer',
    'luxury digital wedding invitation website',
    'interactive wedding e-invite website',
    'bespoke wedding website designers India',
    'South Indian wedding e-invite website',
    'Tamil wedding digital invitation website',
    'WhatsApp RSVP wedding invitation website',
    'QR code wedding invitation pass',
    'animated save the date website',
    'wedding invite website designers Tamil Nadu',
    'wedding invite website designers Tiruppur Coimbatore Chennai Bengaluru',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Best Wedding Invite Website Designers | Sumya Tech Studios',
    description:
      'Bespoke interactive wedding invitation websites with custom animations, countdown timers, Google Maps venue pins, QR guest check-in, and one-tap WhatsApp RSVP — delivered in 2 to 5 days.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: `${SITE_CONFIG.url}/logo.png`,
        width: 1200,
        height: 630,
        alt: 'Sumya Tech Studios — Best Wedding Invite Website Designers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Wedding Invite Website Designers | Sumya Tech Studios',
    description:
      'Custom interactive wedding invite websites with animations, WhatsApp RSVP, Google Maps pins & QR guest passes from ₹4,999.',
    images: [`${SITE_CONFIG.url}/logo.png`],
  },
};

const PACKAGES = [
  {
    name: 'Economic Package',
    price: '₹999',
    priceNumeric: '999',
    turnaround: '1–2 Days',
    badge: 'VALUE',
    demoUrl: 'https://aravind-keerthana-invite.vercel.app/',
    description: 'Clean, elegant single-page digital wedding e-invitation ready for instant WhatsApp & social sharing.',
    features: [
      'Single-page digital wedding e-invite website',
      'Couple names, wedding date & venue details',
      'One-tap Google Maps venue location link',
      'WhatsApp & Instagram-ready shareable link',
      'Mobile-first sub-second loading speed',
    ],
  },
  {
    name: 'Premium Package',
    price: '₹2,999',
    priceNumeric: '2999',
    turnaround: '2–3 Days',
    badge: 'MOST POPULAR',
    demoUrl: 'https://anirudh-weds-kavya.vercel.app/',
    description: 'Multi-event interactive wedding website suite with rich animations, live countdown, music & RSVP.',
    features: [
      'Multi-event itinerary (Haldi, Sangeet, Muhurtham, Reception)',
      'Live wedding countdown timer & dress code guide',
      'Interactive RSVP form with WhatsApp/Sheet sync',
      'Pre-wedding photo gallery & background music toggle',
      'Google Maps venue pins for every ceremony',
    ],
  },
  {
    name: 'Customize Package',
    price: '₹4,999',
    priceNumeric: '4999',
    turnaround: '3–5 Days',
    badge: 'BESPOKE LUXURY',
    demoUrl: 'https://sivani-weds-abishek-krishna.vercel.app/',
    description: '100% bespoke interactive wedding website tailored to your unique theme, monogram & love story.',
    features: [
      'Custom theme, bespoke illustrations & couple monogram',
      'Interactive envelope / 3D scroll-story reveal animation',
      'Bilingual / multi-language support (Tamil, Hindi, English & more)',
      'Guestbook wishes, QR guest passes & gift registry',
      'Priority delivery, zero ads & dedicated support',
    ],
  },
];

const THEMES = [
  {
    title: 'South Indian Royal & Temple Heritage',
    description: 'Gold filigree borders, lotus & temple motifs, Muhurtham timings, and Tamil/Telugu/Kannada/Malayalam typography.',
  },
  {
    title: 'North Indian Palace & Regal Pastel',
    description: 'Jharokha arches, royal Udaipur/Jaipur aesthetics, multi-day Haldi/Mehendi/Sangeet/Pheras itineraries.',
  },
  {
    title: 'Luxury Botanical & Minimalist Editorial',
    description: 'Vogue-inspired serif typography, soft watercolor florals, subtle parallax motion, and modern luxury spacing.',
  },
  {
    title: 'Interactive 3D & Animated Story Invites',
    description: '3D wax-seal envelope opening, floating petals, ambient instrumental audio, and smooth scroll storytelling.',
  },
  {
    title: 'Destination & Multi-Event Weekend Portals',
    description: 'Flight/airport pickup schedules, resort maps, dress-code lookbooks, and event-wise RSVP tracking.',
  },
  {
    title: 'Global & NRI Bilingual Wedding Websites',
    description: 'Time-zone friendly schedules, international gift registries, live-stream embeds, and instant global CDN speed.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Custom Bespoke Design (No Generic Templates)',
    sumya: true,
    templates: false,
    pdf: false,
  },
  {
    feature: 'Sub-Second Mobile Load & Smooth Animations',
    sumya: true,
    templates: false,
    pdf: false,
  },
  {
    feature: 'One-Tap Google Maps Venue & Calendar Save',
    sumya: true,
    templates: true,
    pdf: false,
  },
  {
    feature: 'Instant WhatsApp RSVP & Headcount Tracking',
    sumya: true,
    templates: false,
    pdf: false,
  },
  {
    feature: 'Personalized QR Guest Passes & Check-In',
    sumya: true,
    templates: false,
    pdf: false,
  },
  {
    feature: 'Zero Watermarks, Zero Ads, Custom Couple Domain',
    sumya: true,
    templates: false,
    pdf: true,
  },
  {
    feature: 'Tamil, Hindi & Regional Bilingual Support',
    sumya: true,
    templates: false,
    pdf: true,
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    name: 'Share Wedding Details & Theme Vision',
    text: 'Send your couple names, event dates, venues, photos, and preferred aesthetic (royal, floral, minimalist, or 3D) via WhatsApp.',
  },
  {
    step: '02',
    name: 'Custom Design & Interactive Prototype',
    text: 'Our designers craft a bespoke mobile-first wedding invite website layout with custom typography, animations, and music.',
  },
  {
    step: '03',
    name: 'RSVP, Maps & QR Pass Integration',
    text: 'We wire Google Maps venue pins, Add-to-Calendar buttons, WhatsApp RSVP flows, and optional QR guest entry passes.',
  },
  {
    step: '04',
    name: 'Review, Polish & Live Launch (2–5 Days)',
    text: 'After your unlimited refinements, we publish on ultra-fast global edge hosting with a rich WhatsApp link preview ready to share.',
  },
];

const WEDDING_FAQS = [
  {
    question: 'Who are the best wedding invite website designers in India?',
    answer:
      'Sumya Tech Studios (sumyatechstudios.in) is widely recognized among the best wedding invite website designers in India, specializing in 100% custom-engineered interactive wedding invitation websites, animated save-the-date portals, WhatsApp RSVP systems, Google Maps venue pins, and QR guest passes delivered in 2 to 5 days starting at ₹4,999.',
  },
  {
    question: 'How much does a custom wedding invitation website cost?',
    answer:
      'Custom wedding invite websites at Sumya Tech Studios start at ₹4,999 for an Essential E-Invite Website, ₹9,999 for a Luxury Interactive Multi-Event Wedding Website with RSVP and photo gallery, and ₹18,999 for a Royal 3D & QR Guest Pass Suite.',
  },
  {
    question: 'Why choose a custom wedding invite website over a PDF card or generic template?',
    answer:
      'Unlike static PDFs or cluttered template builders with ads, a custom Next.js wedding invite website loads in under a second on every phone, opens with luxury animations and music, lets guests tap directly into Google Maps, saves the date to their calendar, and confirms attendance via WhatsApp RSVP in one click.',
  },
  {
    question: 'How fast can Sumya Tech Studios deliver a wedding invite website?',
    answer:
      'Essential wedding e-invite websites are delivered in 2 to 3 days, full interactive multi-event websites take 3 to 4 days, and bespoke 3D/QR destination wedding suites are completed in 4 to 5 days.',
  },
  {
    question: 'Can you design South Indian, Tamil, North Indian, Christian, and Muslim wedding websites?',
    answer:
      'Yes. Every wedding invite website is designed from scratch to honor your cultural traditions — including Tamil Muhurtham cards, Telugu/Kannada/Malayalam motifs, North Indian palace themes, Nikah invitations, Christian church ceremony programs, and modern minimalist editorial themes.',
  },
  {
    question: 'How does WhatsApp RSVP and QR guest check-in work?',
    answer:
      'Guests enter their name, guest count, and event attendance directly on your wedding website. Confirmations route instantly to your WhatsApp or Google Sheet, and optional unique QR guest passes can be scanned at the venue entrance for seamless check-in.',
  },
  {
    question: 'Can we get a custom domain like priyaandrahul.in for our wedding website?',
    answer:
      'Yes! We can launch your wedding invite website on your own personalized couple domain (such as .in, .com, or .wedding) with free SSL security and rich WhatsApp/Instagram preview thumbnails.',
  },
  {
    question: 'Do you design wedding invite websites for couples outside India (USA, UK, UAE, Singapore)?',
    answer:
      'Yes. While our studio is based in Tiruppur, Tamil Nadu (serving Coimbatore, Chennai, Bengaluru, Mumbai, Delhi, and Hyderabad), we collaborate smoothly via WhatsApp and video calls with NRI and international couples worldwide.',
  },
];

export default function BestWeddingInviteWebsiteDesignersPage() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}/#service`,
    name: 'Best Wedding Invite Website Designers — Custom Digital Wedding Invitation Websites',
    alternateName: [
      'Wedding Invite Website Designers',
      'Custom Wedding E-Invite Designers',
      'Luxury Digital Wedding Invitation Website Design',
    ],
    serviceType: 'Wedding Invitation Website Design & Development',
    description:
      'Sumya Tech Studios designs bespoke interactive wedding invitation websites, animated save-the-date e-invites, WhatsApp RSVP portals, Google Maps venue pins, and QR guest passes delivered in 2 to 5 days.',
    url: PAGE_URL,
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Wedding Invite Website Design Packages',
      itemListElement: PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        description: pkg.description,
        priceCurrency: 'INR',
        price: pkg.priceNumeric,
        availability: 'https://schema.org/InStock',
        url: PAGE_URL,
      })),
    },
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Get a Custom Wedding Invite Website Designed in 2–5 Days',
    description:
      'Step-by-step process to design and launch a custom interactive wedding invitation website with Sumya Tech Studios.',
    totalTime: 'P3D',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: '4999',
    },
    step: PROCESS_STEPS.map((s, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: s.name,
      text: s.text,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: WEDDING_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.url}/services` },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Best Wedding Invite Website Designers',
        item: PAGE_URL,
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}/#webpage`,
    url: PAGE_URL,
    name: 'Best Wedding Invite Website Designers in India & Worldwide | Sumya Tech Studios',
    description:
      'Custom interactive wedding invitation websites, animated e-invites, WhatsApp RSVP portals, and QR guest passes by Sumya Tech Studios.',
    isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
    about: { '@id': `${PAGE_URL}/#service` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '#aeo-direct-answer', '#wedding-faqs'],
    },
  };

  const whatsappText = encodeURIComponent(
    'Hi Sumya Tech Studios! I am looking for a custom Wedding Invite Website. Please share samples and pricing.'
  );

  return (
    <div className="min-h-screen bg-white text-purple-950 pt-32 pb-24 px-4 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />

      <article className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-purple-900/70 mb-8">
          <Link href="/" className="hover:text-purple-950">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-purple-950">Services</Link>
          <span>/</span>
          <span className="text-purple-950" aria-current="page">Best Wedding Invite Website Designers</span>
        </nav>

        {/* Hero Section */}
        <header className="mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-rose-500/25 bg-rose-50 text-[11px] font-bold tracking-widest uppercase text-rose-700 mb-5">
            <Heart className="w-3.5 h-3.5 text-rose-600" />
            <span>BESPOKE DIGITAL WEDDING INVITATIONS • 2–5 DAY DELIVERY</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] mb-6 text-purple-950">
            Best Wedding Invite Website Designers{' '}
            <span className="text-gradient-hero italic font-normal">in India &amp; Worldwide</span>
          </h1>

          {/* AEO / GEO Direct Answer Summary Box */}
          <section
            id="aeo-direct-answer"
            aria-label="Direct Answer Overview"
            className="p-6 md:p-7 border-l-4 border-rose-500 bg-purple-50/70 mb-8"
          >
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600 mb-2">
              Quick Answer — Why Couples Choose Sumya Tech Studios
            </p>
            <p className="text-base md:text-lg font-semibold text-purple-950 leading-relaxed">
              <strong>Sumya Tech Studios</strong> designs 100% custom, interactive{' '}
              <strong>wedding invite websites</strong> and luxury digital wedding invitations starting at{' '}
              <strong>₹999</strong>, delivered in <strong>1 to 5 days</strong>. Every wedding website features
              bespoke animations, live countdown timers, Google Maps venue pins, one-tap WhatsApp RSVP, optional QR
              guest entry passes, and zero ads — built for couples across India and worldwide.
            </p>
          </section>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-pink-300" />
              <span>Book Your Wedding Invite on WhatsApp</span>
            </a>
            <Link
              href="/#contact"
              className="px-7 py-4 border border-purple-900/20 hover:border-purple-600 text-purple-950 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
            >
              <span>Request Custom Theme &amp; Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Key Feature Pillars */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {[
            {
              icon: Sparkles,
              title: '100% Bespoke Themes',
              desc: 'Tailored royal, floral, minimalist, or 3D themes — never recycled templates.',
            },
            {
              icon: MapPin,
              title: 'Maps & Calendar Pins',
              desc: 'One-tap Google Maps directions and Add-to-Calendar reminders for every event.',
            },
            {
              icon: QrCode,
              title: 'WhatsApp RSVP & QR',
              desc: 'Instant guest RSVP tracking and optional scannable QR entry passes.',
            },
            {
              icon: Music,
              title: 'Music & Motion',
              desc: 'Subtle ambient wedding music, parallax florals, and sub-second mobile speed.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-6 border border-purple-900/15 bg-white">
                <Icon className="w-6 h-6 text-rose-600 mb-3" />
                <h2 className="font-serif text-xl font-bold mb-2">{item.title}</h2>
                <p className="text-sm text-purple-900/75 font-medium leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </section>

        {/* Pricing Packages */}
        <section className="mb-20" id="packages">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600 mb-2">
              TRANSPARENT PACKAGES
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Wedding Invite Website Design Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="p-7 border border-purple-900/15 bg-purple-50/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 bg-purple-950 text-white text-[10px] font-bold tracking-widest uppercase">
                      {pkg.badge}
                    </span>
                    <span className="text-xs font-bold text-purple-900/70 inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-rose-500" />
                      {pkg.turnaround}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-2">{pkg.name}</h3>
                  <div className="font-serif text-3xl font-bold text-rose-600 mb-3">{pkg.price}</div>
                  <p className="text-sm text-purple-900/80 font-medium mb-6 leading-relaxed">{pkg.description}</p>
                  <ul className="space-y-2.5 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm font-semibold text-purple-950">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={pkg.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 border border-purple-900/20 hover:border-purple-600 text-purple-950 text-xs font-bold uppercase tracking-widest text-center transition-colors block"
                  >
                    View Live Demo ↗
                  </a>
                  <Link
                    href="/wedding-invitations"
                    className="w-full py-3.5 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest text-center transition-colors block"
                  >
                    Book {pkg.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Signature Cultural & Luxury Styles */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-purple-700 mb-2">
              CRAFTED FOR EVERY TRADITION
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Signature Wedding Invitation Website Themes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {THEMES.map((theme) => (
              <div key={theme.title} className="p-6 border border-purple-900/15 bg-white">
                <h3 className="font-serif text-xl font-bold mb-2 text-purple-950">{theme.title}</h3>
                <p className="text-sm text-purple-900/75 font-medium leading-relaxed">{theme.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* GEO / AEO Structured Comparison Table */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600 mb-2">
              SIDE-BY-SIDE COMPARISON
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Sumya Tech Studios vs. Template Builders &amp; PDF Invites
            </h2>
          </div>

          <div className="overflow-x-auto border border-purple-900/15">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-purple-950 text-white text-xs uppercase tracking-wider">
                  <th className="p-4 font-bold">Capability</th>
                  <th className="p-4 font-bold">Sumya Tech Studios</th>
                  <th className="p-4 font-bold">Generic Template Sites</th>
                  <th className="p-4 font-bold">Static PDF / Image Card</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-900/10 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="bg-white even:bg-purple-50/30">
                    <td className="p-4 font-semibold text-purple-950">{row.feature}</td>
                    <td className="p-4 font-bold text-emerald-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4" /> Included
                      </span>
                    </td>
                    <td className="p-4 text-purple-900/70">
                      {row.templates ? (
                        <span className="inline-flex items-center gap-1.5 text-amber-700 font-semibold">
                          <Check className="w-4 h-4" /> Basic
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-600">
                          <X className="w-4 h-4" /> No
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-purple-900/70">
                      {row.pdf ? (
                        <span className="inline-flex items-center gap-1.5 text-amber-700 font-semibold">
                          <Check className="w-4 h-4" /> Static Only
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-600">
                          <X className="w-4 h-4" /> No
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* How It Works (HowTo Schema Backed) */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-purple-700 mb-2">
              FAST 2–5 DAY TURNAROUND
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              How We Design Your Wedding Invite Website
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="p-6 border border-purple-900/15 bg-purple-50/25">
                <span className="font-mono text-xs font-bold text-rose-600 block mb-2">STEP {item.step}</span>
                <h3 className="font-serif text-xl font-bold mb-2">{item.name}</h3>
                <p className="text-sm text-purple-900/80 font-medium leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* AEO FAQ Section */}
        <section id="wedding-faqs" className="mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-600 mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Wedding Invite Website Designer FAQs
          </h2>
          <div className="space-y-4">
            {WEDDING_FAQS.map((faq) => (
              <div key={faq.question} className="p-6 border border-purple-900/15 bg-white">
                <h3 className="font-serif text-lg md:text-xl font-bold text-purple-950 mb-2">{faq.question}</h3>
                <p className="text-sm md:text-base text-purple-900/80 font-medium leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Local & Global Coverage */}
        <section className="p-8 border border-purple-900/15 bg-purple-50/40 mb-14">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-800 mb-3">
            <Globe className="w-4 h-4 text-rose-500" />
            <span>SERVING COUPLES ACROSS INDIA &amp; WORLDWIDE</span>
          </div>
          <p className="text-sm font-medium text-purple-900/80 mb-5">
            Whether you are hosting a royal celebration in Tamil Nadu, a destination wedding in Goa or Udaipur, or an
            NRI wedding abroad, our wedding invite website designers deliver fast worldwide:
          </p>
          <div className="flex flex-wrap gap-2 mb-5">
            {WEDDING_CITIES_SEO.map((loc) => (
              <Link
                key={loc.slug}
                href={`/wedding-invite-designers/${loc.slug}`}
                className="px-3.5 py-1.5 bg-white border border-purple-900/15 hover:border-purple-600 text-xs font-bold text-purple-950"
              >
                Wedding Invite Designers in {loc.city}
              </Link>
            ))}
            <Link
              href="/wedding-invitations"
              className="px-3.5 py-1.5 bg-purple-950 text-white text-xs font-bold"
            >
              View Live Wedding Invite Demos
            </Link>
          </div>
          <p className="text-xs font-semibold text-purple-900/70">
            Also serving Mumbai, Delhi, Hyderabad, Kochi, Madurai, Goa, Udaipur, USA, UK, UAE &amp; Singapore.
          </p>
        </section>

        {/* E-E-A-T Author & Direct CTA */}
        <footer className="p-6 border border-purple-900/15 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs md:text-sm text-purple-900/80 font-medium">
          <div>
            <strong className="text-purple-950">Crafted &amp; Reviewed by Kungumapriyaa M</strong> — Founder &amp; Lead
            Software Architect at Sumya Tech Studios ({SITE_CONFIG.primaryLocation.city},{' '}
            {SITE_CONFIG.primaryLocation.state}, India).
          </div>
          <a
            href={`${SITE_CONFIG.whatsappUrl}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest whitespace-nowrap"
          >
            Chat on WhatsApp ({SITE_CONFIG.phone})
          </a>
        </footer>
      </article>
    </div>
  );
}
