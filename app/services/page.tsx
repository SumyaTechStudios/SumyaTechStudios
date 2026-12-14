import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, MapPin, Phone, Sparkles } from 'lucide-react';
import { LOCAL_CITIES_SEO, SERVICES_SEO, SITE_CONFIG } from '@/lib/seo-config';

export const metadata: Metadata = {
  title: 'All Services | Web Development, Wedding E-Invites, AI, Apps & SEO',
  description:
    'Explore all 13 digital services by Sumya Tech Studios: Website Development, Wedding E-Invites, Mobile Apps, E-Commerce, AI & Automation, ERP Software, Cloud, QR Apps, UI/UX, and SEO/AEO/GEO.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/services`,
  },
  openGraph: {
    title: 'All Services | Sumya Tech Studios',
    description:
      'Website Development, Wedding E-Invites, Mobile Apps, E-Commerce, AI Chatbots, ERP, QR Systems & SEO in Tamil Nadu and India.',
    url: `${SITE_CONFIG.url}/services`,
  },
};

export default function ServicesIndexPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.url}/services` },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-purple-950 pt-32 pb-24 px-4 md:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold text-purple-900/70 mb-6">
          <Link href="/" className="hover:text-purple-950">Home</Link>
          <span>/</span>
          <span className="text-purple-950" aria-current="page">Services</span>
        </nav>

        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-purple-500/20 bg-purple-50 text-[11px] font-bold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>COMPLETE SERVICE DIRECTORY</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            EVERY DIGITAL SERVICE TO{' '}
            <span className="text-gradient-hero italic font-normal">GROW YOUR BRAND.</span>
          </h1>
          <p className="text-base md:text-lg text-purple-900/80 font-medium leading-relaxed">
            From high-converting Next.js websites, AI agents, and custom ERP software to luxury Wedding E-Invites and QR-based applications — engineered in fast 7-day sprints.
          </p>
        </div>

        {/* All 13 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {SERVICES_SEO.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col justify-between p-8 border border-purple-900/15 bg-gradient-to-b from-white via-purple-50/20 to-white hover:border-purple-600/50 hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-extrabold tracking-widest uppercase text-pink-600">
                    From {service.startingPrice}
                  </span>
                  <span className="text-xs font-bold text-purple-900/60">{service.deliveryTime}</span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-purple-950 group-hover:text-purple-700 mb-3">
                  {service.title}
                </h2>
                <p className="text-sm text-purple-900/80 font-medium leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs font-semibold text-purple-950">
                      <CheckCircle2 className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-purple-900/10 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#3B0764]">
                <span>View Details &amp; Pricing</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Local SEO Cities Directory */}
        <div className="p-8 md:p-12 border border-purple-900/15 bg-purple-50/40 mb-16">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-pink-600 mb-3">
            <MapPin className="w-4 h-4" />
            <span>LOCAL SEO &amp; REGIONAL SERVICE HUBS</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-purple-950 mb-4">
            Serving Tamil Nadu, South India &amp; Global Clients
          </h2>
          <p className="text-sm md:text-base text-purple-900/80 font-medium mb-8 max-w-3xl">
            Looking for a trusted web development, wedding e-invite, or custom software partner near you? Explore our dedicated regional service pages:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {LOCAL_CITIES_SEO.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="p-4 bg-white border border-purple-900/15 hover:border-purple-600 text-center transition-all"
              >
                <span className="block font-serif text-lg font-bold text-purple-950">{loc.city}</span>
                <span className="block text-[11px] font-semibold text-purple-900/60">{loc.state}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Lead CTA */}
        <div className="p-8 md:p-12 bg-[#3B0764] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">
              Ready to Launch Your Project?
            </h2>
            <p className="text-purple-200 text-sm md:text-base">
              Talk directly with our engineering team on WhatsApp or request a 7-day sprint blueprint.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={`${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent('Hi Sumya Tech Studios! I would like to discuss a project.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-white text-[#3B0764] text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 hover:bg-pink-100 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp {SITE_CONFIG.phone}</span>
            </a>
            <Link
              href="/#contact"
              className="px-6 py-3.5 border border-white/40 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
