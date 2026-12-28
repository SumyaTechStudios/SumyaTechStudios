import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, HelpCircle, MapPin, Phone, Sparkles } from 'lucide-react';
import { LOCAL_CITIES_SEO, SERVICES_SEO, SITE_CONFIG } from '@/lib/seo-config';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SERVICES_SEO.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = SERVICES_SEO.find((s) => s.slug === params.slug);
  if (!service) return {};

  const url = `${SITE_CONFIG.url}/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      siteName: SITE_CONFIG.name,
      type: 'website',
      images: [{ url: `${SITE_CONFIG.url}/logo.png`, width: 1200, height: 630, alt: service.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
      images: [`${SITE_CONFIG.url}/logo.png`],
    },
  };
}

export default function ServiceDetailPage({ params }: PageProps) {
  const service = SERVICES_SEO.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const url = `${SITE_CONFIG.url}/services/${service.slug}`;
  const relatedServices = SERVICES_SEO.filter((s) => s.slug !== service.slug).slice(0, 4);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.directAnswer,
    url,
    provider: {
      '@type': 'ProfessionalService',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: service.startingPrice.replace(/[^\d]/g, '') || '10000',
      availability: 'https://schema.org/InStock',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.url}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: url },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const whatsappText = encodeURIComponent(
    `Hi Sumya Tech Studios! I am interested in ${service.title}. Please share details and a quote.`
  );

  return (
    <div className="min-h-screen bg-white text-purple-950 pt-32 pb-24 px-4 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-purple-900/70 mb-6">
          <Link href="/" className="hover:text-purple-950">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-purple-950">Services</Link>
          <span>/</span>
          <span className="text-purple-950" aria-current="page">{service.shortTitle}</span>
        </nav>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 hover:text-purple-950 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Services</span>
        </Link>

        {/* Hero Block */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-purple-500/20 bg-purple-50 text-[11px] font-bold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>{service.shortTitle} • {service.deliveryTime} DELIVERY</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
            {service.headline}
          </h1>

          {/* AEO / GEO Direct Answer Summary Box */}
          <div className="p-6 border-l-4 border-pink-500 bg-purple-50/70 mb-8">
            <p className="text-xs font-extrabold uppercase tracking-widest text-pink-600 mb-2">
              Quick Overview
            </p>
            <p className="text-base md:text-lg font-semibold text-purple-950 leading-relaxed">
              {service.directAnswer}
            </p>
          </div>

          <p className="text-base md:text-lg text-purple-900/80 font-medium leading-relaxed mb-8">
            {service.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-pink-300" />
              <span>Book {service.shortTitle} on WhatsApp</span>
            </a>
            <Link
              href="/#contact"
              className="px-7 py-4 border border-purple-900/20 hover:border-purple-600 text-purple-950 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
            >
              <span>Request Custom Quote (From {service.startingPrice})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            {service.slug === 'wedding-e-invites' && (
              <Link
                href="/best-wedding-invite-website-designers"
                className="px-7 py-4 bg-rose-50 border border-rose-300 hover:border-rose-500 text-rose-800 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
              >
                <span>Compare Wedding Invite Packages &amp; Themes</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Deliverables & Ideal For */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 border border-purple-900/15 bg-white">
            <h2 className="font-serif text-2xl font-bold mb-5">What You Get</h2>
            <ul className="space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-semibold text-purple-950">
                  <CheckCircle2 className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 border border-purple-900/15 bg-purple-50/30">
            <h2 className="font-serif text-2xl font-bold mb-5">Ideal For</h2>
            <div className="flex flex-wrap gap-2.5 mb-6">
              {service.idealFor.map((audience) => (
                <span
                  key={audience}
                  className="px-3.5 py-2 bg-white border border-purple-200 text-xs font-bold text-purple-950"
                >
                  {audience}
                </span>
              ))}
            </div>
            <div className="pt-4 border-t border-purple-900/10 text-sm font-medium text-purple-900/80 space-y-1">
              <p><strong>Starting Investment:</strong> {service.startingPrice}</p>
              <p><strong>Typical Turnaround:</strong> {service.deliveryTime}</p>
              <p><strong>Direct Contact:</strong> {SITE_CONFIG.phone} • {SITE_CONFIG.email}</p>
            </div>
          </div>
        </div>

        {/* AEO FAQ Section */}
        <div className="mb-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-pink-600 mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="font-serif text-3xl font-bold mb-6">{service.shortTitle} FAQs</h2>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <div key={faq.question} className="p-6 border border-purple-900/15 bg-white">
                <h3 className="font-serif text-lg font-bold text-purple-950 mb-2">{faq.question}</h3>
                <p className="text-sm md:text-base text-purple-900/80 font-medium leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Local Availability */}
        <div className="p-8 border border-purple-900/15 bg-purple-50/40 mb-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-800 mb-3">
            <MapPin className="w-4 h-4 text-pink-500" />
            <span>AVAILABLE LOCALLY &amp; WORLDWIDE</span>
          </div>
          <p className="text-sm font-medium text-purple-900/80 mb-4">
            We deliver {service.title} across Tamil Nadu, India, and globally:
          </p>
          <div className="flex flex-wrap gap-2">
            {LOCAL_CITIES_SEO.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="px-3.5 py-1.5 bg-white border border-purple-900/15 hover:border-purple-600 text-xs font-bold text-purple-950"
              >
                {service.shortTitle} in {loc.city}
              </Link>
            ))}
          </div>
        </div>

        {/* Related Services */}
        <div className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-6">Explore Other Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="p-5 border border-purple-900/15 hover:border-purple-600 flex items-center justify-between transition-all"
              >
                <div>
                  <span className="block font-serif text-lg font-bold text-purple-950">{rel.title}</span>
                  <span className="text-xs font-semibold text-purple-900/60">From {rel.startingPrice}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-purple-700" />
              </Link>
            ))}
          </div>
        </div>

        {/* Author / E-E-A-T Bio */}
        <div className="p-6 border border-purple-900/15 bg-purple-50/30 text-xs md:text-sm text-purple-900/80 font-medium">
          <strong className="text-purple-950">Reviewed by Kungumapriyaa M</strong> — Founder &amp; Lead Software Architect at Sumya Tech Studios (Tiruppur, Tamil Nadu, India).{' '}
          <a
            href="https://www.linkedin.com/in/kungumapriyaa-m/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-bold text-purple-800 hover:text-purple-950"
          >
            LinkedIn Profile
          </a>
        </div>
      </div>
    </div>
  );
}
