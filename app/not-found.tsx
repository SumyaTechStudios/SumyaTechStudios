import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Compass, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/seo-config';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description: 'The requested page could not be found. Explore Sumya Tech Studios services, wedding e-invites, and local SEO hubs.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-white text-purple-950 flex items-center justify-center px-4 py-32">
      <div className="max-w-xl w-full text-center border border-purple-900/15 p-8 md:p-12 bg-purple-50/30">
        <span className="inline-block text-xs font-extrabold tracking-widest uppercase text-pink-600 mb-3">
          404 — Page Not Found
        </span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
          Let&apos;s Get You Back on Track.
        </h1>
        <p className="text-sm md:text-base text-purple-900/80 font-medium mb-8 leading-relaxed">
          The page you&apos;re looking for may have moved or been updated. Explore our services, Wedding E-Invites, or contact us directly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3.5 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/services"
            className="px-6 py-3.5 border border-purple-900/20 hover:border-purple-600 text-purple-950 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>All Services</span>
          </Link>
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 border border-emerald-600/30 text-emerald-800 hover:bg-emerald-50 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </div>
  );
}
