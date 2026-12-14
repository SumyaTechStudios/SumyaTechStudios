import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { LOCAL_CITIES_SEO, SERVICES_SEO, SITE_CONFIG } from '@/lib/seo-config';

interface PageProps {
  params: { city: string };
}

export function generateStaticParams() {
  return LOCAL_CITIES_SEO.map((loc) => ({ city: loc.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const loc = LOCAL_CITIES_SEO.find((c) => c.slug === params.city);
  if (!loc) return {};

  const url = `${SITE_CONFIG.url}/locations/${loc.slug}`;

  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    keywords: [
      `website development in ${loc.city}`,
      `web design company ${loc.city}`,
      `wedding e-invites ${loc.city}`,
      `digital wedding invitation ${loc.city}`,
      `software company ${loc.city}`,
      `mobile app development ${loc.city}`,
      `SEO agency ${loc.city}`,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url,
      siteName: SITE_CONFIG.name,
      type: 'website',
    },
  };
}

export default function LocalCityPage({ params }: PageProps) {
  const loc = LOCAL_CITIES_SEO.find((c) => c.slug === params.city);
  if (!loc) notFound();

  const url = `${SITE_CONFIG.url}/locations/${loc.slug}`;

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${SITE_CONFIG.name} - ${loc.city}`,
    url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.url}/logo.png`,
    priceRange: SITE_CONFIG.priceRange,
    address: {
      '@type': 'PostalAddress',
      addressLocality: loc.city,
      addressRegion: loc.state,
      addressCountry: 'IN',
    },
    areaServed: [loc.city, loc.state, ...loc.nearbyAreas],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.url}/services` },
      { '@type': 'ListItem', position: 3, name: `${loc.city}, ${loc.state}`, item: url },
    ],
  };

  const whatsappText = encodeURIComponent(
    `Hi Sumya Tech Studios! I am looking for digital services in ${loc.city}. Please share details.`
  );

  return (
    <div className="min-h-screen bg-white text-purple-950 pt-32 pb-24 px-4 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-6xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-bold text-purple-900/70 mb-6">
          <Link href="/" className="hover:text-purple-950">Home</Link>
          <span>/</span>
          <Link href="/services" className="hover:text-purple-950">Services</Link>
          <span>/</span>
          <span className="text-purple-950" aria-current="page">{loc.city}, {loc.state}</span>
        </nav>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 hover:text-purple-950 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>

        <div className="max-w-4xl mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-purple-500/20 bg-purple-50 text-[11px] font-bold tracking-widest uppercase mb-4">
            <MapPin className="w-3.5 h-3.5 text-pink-500" />
            <span>{loc.regionLabel}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-6">
            Web Development, Wedding E-Invites &amp; AI Solutions in{' '}
            <span className="text-gradient-hero italic font-normal">{loc.city}, {loc.state}</span>
          </h1>
          <p className="text-base md:text-lg text-purple-900/80 font-medium leading-relaxed mb-8">
            {loc.intro}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-pink-300" />
              <span>WhatsApp {SITE_CONFIG.phone}</span>
            </a>
            <Link
              href="/#contact"
              className="px-7 py-4 border border-purple-900/20 hover:border-purple-600 text-purple-950 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2"
            >
              <span>Start a Project in {loc.city}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Highlights + Nearby Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 border border-purple-900/15 bg-white">
            <h2 className="font-serif text-2xl font-bold mb-5">Why {loc.city} Clients Choose Us</h2>
            <ul className="space-y-3">
              {loc.localHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-semibold text-purple-950">
                  <CheckCircle2 className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 border border-purple-900/15 bg-purple-50/40">
            <h2 className="font-serif text-2xl font-bold mb-4">Nearby Areas We Serve</h2>
            <p className="text-sm text-purple-900/80 font-medium mb-4">
              Direct on-call and remote project delivery across {loc.city} and surrounding hubs:
            </p>
            <div className="flex flex-wrap gap-2">
              {loc.nearbyAreas.map((area) => (
                <span key={area} className="px-3.5 py-1.5 bg-white border border-purple-200 text-xs font-bold text-purple-950">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Services Available in City */}
        <div>
          <h2 className="font-serif text-3xl font-bold mb-6">Services Available in {loc.city}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_SEO.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="p-6 border border-purple-900/15 hover:border-purple-600 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-xl font-bold text-purple-950 mb-2">
                    {service.shortTitle} in {loc.city}
                  </h3>
                  <p className="text-xs text-purple-900/80 font-medium leading-relaxed mb-4">
                    {service.directAnswer}
                  </p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-pink-600 inline-flex items-center gap-1">
                  From {service.startingPrice} <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
