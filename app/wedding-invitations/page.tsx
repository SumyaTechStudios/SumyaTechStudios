'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles, Check, Heart, Crown, Wand2, ExternalLink, Send } from 'lucide-react';
import { BotanicalFlourish } from '@/components/botanical/BotanicalFlourish';

interface PackageItem {
  id: string;
  name: string;
  price: string;
  tagline: string;
  badge: string;
  demoUrl: string;
  image?: string;
  icon: typeof Sparkles;
  accent: string;
  features: string[];
}

const PACKAGES: PackageItem[] = [
  {
    id: 'economic',
    name: 'Economic Package',
    price: '₹999/-',
    tagline: 'Clean, elegant digital e-invitation ready for instant WhatsApp & social sharing.',
    badge: 'Value',
    demoUrl: 'https://aravind-keerthana-invite.vercel.app/',
    image: '/images/economic-invite-demo.png',
    icon: Sparkles,
    accent: 'from-purple-500/15 via-fuchsia-400/15 to-rose-300/15',
    features: [
      'Single-page digital e-invite',
      'Couple names, date & venue details',
      'Google Maps location link',
      'WhatsApp-ready shareable link',
      'Mobile-friendly responsive design',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Package',
    price: '₹2,999/-',
    tagline: 'Multi-event wedding suite with rich animations, countdown & guest RSVP.',
    badge: 'Most Popular',
    demoUrl: 'https://anirudh-weds-kavya.vercel.app/',
    image: '/images/premium-invite-demo.jpg',
    icon: Crown,
    accent: 'from-purple-700/25 via-fuchsia-500/20 to-amber-400/20',
    features: [
      'Multi-event itinerary (Haldi, Sangeet, Wedding)',
      'Live wedding countdown timer',
      'Interactive RSVP form',
      'Photo gallery & background music',
      'Google Maps venue pins & dress code',
    ],
  },
  {
    id: 'customize',
    name: 'Customize Package',
    price: '₹4,999/-',
    tagline: '100% bespoke interactive wedding website tailored to your unique theme & story.',
    badge: 'Bespoke',
    demoUrl: 'https://sivani-weds-abishek-krishna.vercel.app/',
    image: '/images/customize-invite-demo.jpg',
    icon: Wand2,
    accent: 'from-rose-500/20 via-purple-800/25 to-indigo-600/20',
    features: [
      'Custom theme, illustrations & monogram',
      'Interactive envelope / scroll-story reveal',
      'Bilingual / multi-language support',
      'Guestbook wishes & gift registry',
      'Priority delivery & dedicated support',
    ],
  },
];

export default function WeddingInvitationsPage() {
  const [selectedPackage, setSelectedPackage] = useState<string>('premium');
  const [brideName, setBrideName] = useState('');
  const [groomName, setGroomName] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [venue, setVenue] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSelectPackage = (pkgId: string) => {
    setSelectedPackage(pkgId);
    setSubmitted(false);
    const el = document.getElementById('e-invite-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const pkg = PACKAGES.find((p) => p.id === selectedPackage);
      await fetch('https://formspree.io/f/xvkrovdq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: 'New Wedding E-Invitation Request — Sumya Tech Studios',
          template: 'E-Invite Form',
          package: pkg ? `${pkg.name} (${pkg.price})` : selectedPackage,
          brideName,
          groomName,
          weddingDate,
          venue,
          phone,
          email: email || 'Not provided',
          details: details || 'None',
        }),
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0810] text-ebony dark:text-silk-100 pt-36 pb-24 px-4 md:px-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-900 dark:text-purple-300 hover:opacity-75 transition-opacity mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        {/* Hero Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-panel border border-luxury-lavender/30 text-xs font-bold uppercase tracking-widest text-purple-900 dark:text-purple-200 mb-6">
            <Heart className="w-3.5 h-3.5 text-luxury-dustyrose" />
            Wedding E-Invitation Studio
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight text-ebony dark:text-white mb-6 leading-tight">
            Custom Wedding E-Invite{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-fuchsia-600 to-rose-500 dark:from-purple-300 dark:via-pink-300 dark:to-amber-200">
              Websites &amp; Packages
            </span>
          </h1>
          <p id="e-invite-aeo-summary" className="text-base md:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
            <strong>Sumya Tech Studios</strong> crafts 100% custom interactive <strong>wedding e-invites</strong> and
            digital wedding invitation websites starting at <strong>₹999</strong> (delivered in 1–5 days) — built for
            instant WhatsApp sharing, Google Maps venue pins, live countdown timers, music, and effortless guest RSVP.
          </p>
        </div>

        {/* 3 Package Cards (one per row, uniform size) */}
        <div className="grid grid-cols-1 gap-6 max-w-5xl mx-auto mb-20">
          {PACKAGES.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.id}
                className="group glass-panel border border-luxury-lavender/25 overflow-hidden flex flex-col md:flex-row md:min-h-[300px] transition-all duration-300 hover:-translate-y-1 hover:shadow-glass-card"
              >
                {/* Uniform Left Preview Panel */}
                <div className="relative h-56 md:h-auto md:w-80 shrink-0 overflow-hidden border-b md:border-b-0 md:border-r border-luxury-lavender/20">
                  {pkg.image ? (
                    <img
                      src={pkg.image}
                      alt={`${pkg.name} preview`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`h-full w-full bg-gradient-to-br ${pkg.accent} flex flex-col items-center justify-center p-6 text-center`}
                    >
                      <div className="p-4 bg-white/70 dark:bg-black/40 text-purple-900 dark:text-purple-200 mb-3">
                        <Icon className="w-8 h-8" />
                      </div>
                      <p className="text-xs font-bold uppercase tracking-widest text-purple-950/80 dark:text-purple-200/80">
                        Bespoke Custom Design
                      </p>
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-white/85 dark:bg-black/70 text-purple-950 dark:text-purple-200 backdrop-blur-sm">
                    {pkg.badge}
                  </span>
                </div>

                {/* Uniform Right Content Panel */}
                <div className="flex-1 flex flex-col justify-between p-5 md:p-6">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-4 border-b border-luxury-lavender/20">
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-5 h-5 text-purple-900 dark:text-purple-300" />
                        <h2 className="font-serif text-2xl font-bold text-ebony dark:text-white">
                          {pkg.name}
                        </h2>
                      </div>
                      <span className="text-2xl md:text-3xl font-bold text-purple-950 dark:text-purple-200">
                        {pkg.price}
                      </span>
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                      {pkg.tagline}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs md:text-sm text-zinc-700 dark:text-zinc-300"
                        >
                          <Check className="w-4 h-4 text-purple-700 dark:text-purple-300 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons: Demo + Book */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={pkg.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:flex-1 py-2.5 px-4 border border-purple-900/40 dark:border-purple-400/40 hover:bg-purple-900/10 dark:hover:bg-purple-400/10 text-purple-950 dark:text-purple-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                    >
                      View Demo
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleSelectPackage(pkg.id)}
                      className="sm:flex-1 py-2.5 px-4 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      Choose {pkg.name}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <BotanicalFlourish variant="divider" />

        {/* Wedding E-Invitation Order / Inquiry Form */}
        <section id="e-invite-form" className="mt-16 max-w-4xl mx-auto">
          <div className="glass-panel border border-luxury-lavender/30 p-6 md:p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-900/10 dark:bg-purple-500/20 text-purple-900 dark:text-purple-200 text-xs font-bold uppercase tracking-widest mb-3">
                <Heart className="w-3.5 h-3.5 text-luxury-dustyrose" />
                Book Your E-Invitation
              </div>
              <h2 className="text-2xl md:text-4xl font-serif font-bold text-ebony dark:text-white mb-2">
                Share Your Wedding Details
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                Choose your package, enter the bride &amp; groom details, and send your request to us.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 text-center border border-purple-500/30 bg-purple-500/5">
                <div className="inline-flex p-3 bg-[#3B0764] text-white mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-ebony dark:text-white mb-2">
                  Request Received!
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto mb-6">
                  Thank you! We&apos;ve received the details for{' '}
                  <span className="font-semibold text-ebony dark:text-white">
                    {brideName || 'Bride'} &amp; {groomName || 'Groom'}
                  </span>{' '}
                  ({PACKAGES.find((p) => p.id === selectedPackage)?.name}). Our team will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#3B0764] hover:bg-purple-950 text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-3">
                    1. Choose Package Category
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PACKAGES.map((pkg) => {
                      const active = selectedPackage === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPackage(pkg.id)}
                          className={`p-4 text-left border transition-all cursor-pointer ${
                            active
                              ? 'border-[#3B0764] bg-[#3B0764] text-white shadow-md'
                              : 'border-luxury-lavender/30 glass-panel text-ebony dark:text-zinc-200 hover:border-purple-500/50'
                          }`}
                        >
                          <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                            {pkg.name}
                          </div>
                          <div className="text-xl font-bold mt-1">{pkg.price}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bride & Groom Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-2">
                      Bride&apos;s Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={brideName}
                      onChange={(e) => setBrideName(e.target.value)}
                      placeholder="e.g. Kavya"
                      className="w-full px-4 py-3 bg-white/70 dark:bg-black/40 border border-luxury-lavender/30 text-sm text-ebony dark:text-white focus:outline-none focus:border-purple-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-2">
                      Groom&apos;s Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={groomName}
                      onChange={(e) => setGroomName(e.target.value)}
                      placeholder="e.g. Anirudh"
                      className="w-full px-4 py-3 bg-white/70 dark:bg-black/40 border border-luxury-lavender/30 text-sm text-ebony dark:text-white focus:outline-none focus:border-purple-600"
                    />
                  </div>
                </div>

                {/* Date & Venue */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-2">
                      Wedding Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={weddingDate}
                      onChange={(e) => setWeddingDate(e.target.value)}
                      className="w-full px-4 py-3 bg-white/70 dark:bg-black/40 border border-luxury-lavender/30 text-sm text-ebony dark:text-white focus:outline-none focus:border-purple-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-2">
                      Venue / City *
                    </label>
                    <input
                      type="text"
                      required
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="e.g. Taj Coromandel, Chennai"
                      className="w-full px-4 py-3 bg-white/70 dark:bg-black/40 border border-luxury-lavender/30 text-sm text-ebony dark:text-white focus:outline-none focus:border-purple-600"
                    />
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-2">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full px-4 py-3 bg-white/70 dark:bg-black/40 border border-luxury-lavender/30 text-sm text-ebony dark:text-white focus:outline-none focus:border-purple-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. couple@example.com"
                      className="w-full px-4 py-3 bg-white/70 dark:bg-black/40 border border-luxury-lavender/30 text-sm text-ebony dark:text-white focus:outline-none focus:border-purple-600"
                    />
                  </div>
                </div>

                {/* Additional Details */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-700 dark:text-zinc-300 mb-2">
                    Events &amp; Additional Details
                  </label>
                  <textarea
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your events (Haldi, Sangeet, Muhurtham, Reception), preferred theme/colors, or any special requests..."
                    className="w-full px-4 py-3 bg-white/70 dark:bg-black/40 border border-luxury-lavender/30 text-sm text-ebony dark:text-white focus:outline-none focus:border-purple-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 px-6 bg-[#3B0764] hover:bg-purple-950 disabled:opacity-60 text-white text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors shadow-md cursor-pointer"
                >
                  {submitting ? 'Sending Request...' : 'Send E-Invitation Request'}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </section>

        {/* AEO / GEO Wedding E-Invite FAQs & Internal Links */}
        <section id="e-invite-faqs" className="max-w-5xl mx-auto mt-20">
          <div className="mb-8 text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-purple-700 dark:text-purple-300 mb-2">
              WEDDING E-INVITE GUIDE &amp; FAQS
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-ebony dark:text-white">
              Everything About Custom Wedding E-Invites
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            {[
              {
                q: 'What is a Wedding E-Invite website?',
                a: 'A Wedding E-Invite website is an interactive digital wedding invitation link shared on WhatsApp & Instagram — featuring animations, countdown timers, Google Maps venue pins, music, photo galleries & instant RSVP.',
              },
              {
                q: 'How much does a custom Wedding E-Invite cost?',
                a: 'Our Wedding E-Invites start at ₹999 (Economic), ₹2,999 (Premium multi-event with countdown, music & RSVP), and ₹4,999 (100% bespoke Customize theme with custom monogram & bilingual support).',
              },
              {
                q: 'How fast is delivery for WhatsApp Wedding E-Invites?',
                a: 'Economic Wedding E-Invites are delivered in 1–2 days, Premium Multi-Event Websites in 2–3 days, and bespoke Customize Wedding Websites in 3–5 days.',
              },
              {
                q: 'Do you design South Indian, Tamil & North Indian e-invites?',
                a: 'Yes! We craft bespoke Tamil Muhurtham, Telugu, Kannada, Malayalam, North Indian palace, Christian, Muslim Nikah, and modern minimalist wedding e-invites with zero ads or watermarks.',
              },
            ].map((item) => (
              <div
                key={item.q}
                className="p-6 glass-panel border border-luxury-lavender/25 bg-white/70 dark:bg-black/30"
              >
                <h3 className="font-serif text-lg font-bold text-ebony dark:text-white mb-2">{item.q}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="p-6 glass-panel border border-luxury-lavender/25 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-purple-900 dark:text-purple-300 mb-4">
              Explore Our Wedding Invite Website Designers Across India
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/best-wedding-invite-website-designers"
                className="px-3.5 py-1.5 bg-[#3B0764] text-white text-xs font-bold"
              >
                Full Comparison &amp; Themes Guide
              </Link>
              {['chennai', 'coimbatore', 'tiruppur', 'bengaluru', 'mumbai', 'delhi', 'hyderabad', 'goa', 'jaipur'].map(
                (city) => (
                  <Link
                    key={city}
                    href={`/wedding-invite-designers/${city}`}
                    className="px-3 py-1.5 bg-white dark:bg-black/40 border border-luxury-lavender/30 hover:border-purple-600 text-xs font-bold capitalize text-ebony dark:text-white"
                  >
                    {city}
                  </Link>
                )
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
