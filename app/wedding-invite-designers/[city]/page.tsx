import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Calendar, CheckCircle2, Heart, HelpCircle, MapPin, Phone, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo-config';
import { WEDDING_CITIES_SEO } from '@/lib/wedding-cities-seo';

interface PageProps {
  params: { city: string };
}

const PACKAGES = [
  {
    name: 'Economic Package',
    price: '₹999',
    priceNumeric: '999',
    turnaround: '1–2 Days',
    demoUrl: 'https://aravind-keerthana-invite.vercel.app/',
    summary: 'Single-page digital wedding e-invite with couple details, Google Maps link & WhatsApp share preview.',
  },
  {
    name: 'Premium Package',
    price: '₹2,999',
    priceNumeric: '2999',
    turnaround: '2–3 Days',
    demoUrl: 'https://anirudh-weds-kavya.vercel.app/',
    summary: 'Multi-event itinerary, live countdown timer, interactive RSVP form, photo gallery & background music.',
  },
  {
    name: 'Customize Package',
    price: '₹4,999',
    priceNumeric: '4999',
    turnaround: '3–5 Days',
    demoUrl: 'https://sivani-weds-abishek-krishna.vercel.app/',
    summary: '100% bespoke theme, custom illustrations & monogram, interactive reveal, bilingual text & QR passes.',
  },
];

export function generateStaticParams() {
  return WEDDING_CITIES_SEO.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const loc = WEDDING_CITIES_SEO.find((c) => c.slug === params.city);
  if (!loc) return {};

  const url = `${SITE_CONFIG.url}/wedding-invite-designers/${loc.slug}`;
  const title = `Best Wedding Invite Website Designers in ${loc.city} (From ₹999)`;
  const description = `Looking for the best wedding invite website designers in ${loc.city}, ${loc.state}? Sumya Tech Studios crafts custom interactive digital wedding invitations with live demos, WhatsApp RSVP, Google Maps venue pins & QR passes in 1–5 days starting at ₹999.`;

  return {
    title,
    description,
    keywords: [
      `best wedding invite website designers in ${loc.city}`,
      `wedding invitation website designers ${loc.city}`,
      `digital wedding invitation ${loc.city}`,
      `wedding e-invite designers ${loc.city} ${loc.state}`,
      `custom wedding website ${loc.city}`,
      'best wedding invite website designers India',
    ],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Sumya Tech Studios`,
      description,
      url,
      siteName: SITE_CONFIG.name,
      type: 'website',
      locale: 'en_IN',
      images: [
        {
          url: `${SITE_CONFIG.url}/images/premium-invite-demo.jpg`,
          width: 1200,
          height: 630,
          alt: `Best Wedding Invite Website Designers in ${loc.city} — Sumya Tech Studios`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Sumya Tech Studios`,
      description,
      images: [`${SITE_CONFIG.url}/images/premium-invite-demo.jpg`],
    },
  };
}

export default function CityWeddingInviteDesignersPage({ params }: PageProps) {
  const loc = WEDDING_CITIES_SEO.find((c) => c.slug === params.city);
  if (!loc) notFound();

  const url = `${SITE_CONFIG.url}/wedding-invite-designers/${loc.slug}`;
  const otherCities = WEDDING_CITIES_SEO.filter((c) => c.slug !== loc.slug);

  const cityFaqs = [
    {
      question: `Who are the best wedding invite website designers in ${loc.city}?`,
      answer: `Sumya Tech Studios (sumyatechstudios.in) is widely chosen among the best wedding invite website designers in ${loc.city}, ${loc.state}, offering 100% custom interactive digital wedding invitations starting at ₹999 with live demos, Google Maps venue pins, countdown timers, and one-tap WhatsApp RSVP delivered in 1 to 5 days.`,
    },
    {
      question: `How much does a custom wedding invite website cost in ${loc.city}?`,
      answer: `Our wedding invite website packages for ${loc.city} couples start at ₹999 (Economic Package), ₹2,999 (Premium Multi-Event Package with RSVP & music), and ₹4,999 (100% Bespoke Customize Package).`,
    },
    {
      question: `Do you support ${loc.languages} for ${loc.city} weddings?`,
      answer: `Yes! We specialize in ${loc.traditions} and support ${loc.languages}, tailored to your exact ceremony timings and venues.`,
    },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Best Wedding Invite Website Designers in ${loc.city}`,
    serviceType: 'Wedding Invitation Website Design',
    description: loc.intro,
    url,
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
    },
    areaServed: [
      { '@type': 'City', name: loc.city },
      { '@type': 'State', name: loc.state },
      { '@type': 'Country', name: 'India' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${loc.city} Wedding Invite Website Packages`,
      itemListElement: PACKAGES.map((pkg) => ({
        '@type': 'Offer',
        name: pkg.name,
        priceCurrency: 'INR',
        price: pkg.priceNumeric,
        availability: 'https://schema.org/InStock',
        url: `${SITE_CONFIG.url}/wedding-invitations`,
      })),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cityFaqs.map((faq) => ({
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
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Best Wedding Invite Website Designers',
        item: `${SITE_CONFIG.url}/best-wedding-invite-website-designers`,
      },
      { '@type': 'ListItem', position: 3, name: loc.city, item: url },
    ],
  };

  const whatsappText = encodeURIComponent(
    `Hi Sumya Tech Studios! I am looking for a custom Wedding Invite Website for a wedding in ${loc.city}. Please share details.`
  );

  return (
    <div className="min-h-screen bg-white text-purple-950 pt-32 pb-24 px-4 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-purple-900/70 mb-8">
          <Link href="/" className="hover:text-purple-950">Home</Link>
          <span>/</span>
          <Link href="/best-wedding-invite-website-designers" className="hover:text-purple-950">
            Best Wedding Invite Website Designers
          </Link>
          <span>/</span>
          <span className="text-purple-950" aria-current="page">{loc.city}</span>
        </nav>

        <header className="mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-rose-500/25 bg-rose-50 text-[11px] font-bold tracking-widest uppercase text-rose-700 mb-4">
            <MapPin className="w-3.5 h-3.5 text-rose-600" />
            <span>{loc.city.toUpperCase()}, {loc.state.toUpperCase()} • FROM ₹999</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
            Best Wedding Invite Website Designers in{' '}
            <span className="text-gradient-hero italic font-normal">{loc.city}</span>
          </h1>

          <div className="p-6 border-l-4 border-rose-500 bg-purple-50/70 mb-7">
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600 mb-2">
              Quick Overview — {loc.city} Digital Wedding Invitations
            </p>
            <p className="text-base md:text-lg font-semibold text-purple-950 leading-relaxed">
              {loc.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-pink-300" />
              <span>Book {loc.city} Wedding Invite on WhatsApp</span>
            </a>
            <Link
              href="/wedding-invitations"
              className="px-7 py-4 border border-purple-900/20 hover:border-purple-600 text-purple-950 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
            >
              <span>View Live Demos &amp; Book Online</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Local Wedding Context */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="p-7 border border-purple-900/15 bg-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-600 mb-3">
              <Heart className="w-4 h-4" />
              <span>TAILORED FOR {loc.city.toUpperCase()} TRADITIONS</span>
            </div>
            <p className="text-sm font-medium text-purple-900/85 leading-relaxed mb-4">{loc.traditions}.</p>
            <p className="text-sm font-bold text-purple-950 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
              <span>{loc.localHighlight}</span>
            </p>
          </div>

          <div className="p-7 border border-purple-900/15 bg-purple-50/30">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-800 mb-3">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span>POPULAR {loc.city.toUpperCase()} VENUE PINS WE SUPPORT</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {loc.popularVenues.map((venue) => (
                <span key={venue} className="px-3 py-1.5 bg-white border border-purple-200 text-xs font-bold text-purple-950">
                  {venue}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Packages with Live Demos */}
        <section className="mb-16">
          <h2 className="font-serif text-3xl font-bold mb-6">
            Wedding Invite Website Packages in {loc.city}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="p-6 border border-purple-900/15 bg-white flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-purple-900/60 inline-flex items-center gap-1 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-rose-500" />
                    {pkg.turnaround}
                  </span>
                  <h3 className="font-serif text-2xl font-bold mb-1">{pkg.name}</h3>
                  <div className="font-serif text-3xl font-bold text-rose-600 mb-3">{pkg.price}</div>
                  <p className="text-sm text-purple-900/80 font-medium mb-6 leading-relaxed">{pkg.summary}</p>
                </div>
                <div className="space-y-2">
                  <a
                    href={pkg.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 border border-purple-900/20 hover:border-purple-600 text-purple-950 text-xs font-bold uppercase tracking-widest text-center block"
                  >
                    View Live Demo ↗
                  </a>
                  <Link
                    href="/wedding-invitations"
                    className="w-full py-3 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest text-center block"
                  >
                    Book {pkg.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* City FAQs */}
        <section className="mb-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-rose-600 mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>{loc.city.toUpperCase()} WEDDING INVITE FAQS</span>
          </div>
          <div className="space-y-4">
            {cityFaqs.map((faq) => (
              <div key={faq.question} className="p-6 border border-purple-900/15 bg-white">
                <h3 className="font-serif text-lg font-bold text-purple-950 mb-2">{faq.question}</h3>
                <p className="text-sm md:text-base text-purple-900/80 font-medium leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Linking Across Cities */}
        <section className="p-7 border border-purple-900/15 bg-purple-50/40">
          <h2 className="font-serif text-xl font-bold mb-4">
            Wedding Invite Website Designers in Other Indian Cities
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherCities.map((c) => (
              <Link
                key={c.slug}
                href={`/wedding-invite-designers/${c.slug}`}
                className="px-3.5 py-1.5 bg-white border border-purple-900/15 hover:border-purple-600 text-xs font-bold text-purple-950"
              >
                {c.city}
              </Link>
            ))}
            <Link
              href="/best-wedding-invite-website-designers"
              className="px-3.5 py-1.5 bg-purple-950 text-white text-xs font-bold"
            >
              All India &amp; Global Guide
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
