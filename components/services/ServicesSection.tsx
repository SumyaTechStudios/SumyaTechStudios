'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Globe,
  Briefcase,
  Cpu,
  Code2,
  Layout,
  Zap,
  ShoppingBag,
  Heart,
  ArrowUpRight,
} from 'lucide-react';

interface Capability {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  tag: string;
}

const capabilities: Capability[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Website Development',
    description:
      'High-performance websites engineered to captivate visitors, rank high, and maximize conversion rates.',
    icon: <Globe className="w-5 h-5" />,
    href: '#contact',
    tag: 'Next.js & SEO',
  },
  {
    id: 'portfolios',
    number: '02',
    title: 'Portfolio Development',
    description:
      'High-impact personal & executive portfolio websites crafted to build authority and secure deals.',
    icon: <Briefcase className="w-5 h-5" />,
    href: '#contact',
    tag: 'Personal Brand',
  },
  {
    id: 'ai-solutions',
    number: '03',
    title: 'AI Solutions',
    description:
      'Intelligent AI agents and custom RAG systems that automate complex business tasks and unlock growth.',
    icon: <Cpu className="w-5 h-5" />,
    href: '#contact',
    tag: 'Agents & RAG',
  },
  {
    id: 'custom-software',
    number: '04',
    title: 'Custom Software',
    description:
      'Scalable SaaS platforms and custom web applications tailored around your company’s unique workflow.',
    icon: <Code2 className="w-5 h-5" />,
    href: '#contact',
    tag: 'SaaS & Portals',
  },
  {
    id: 'ui-ux',
    number: '05',
    title: 'UI/UX Design',
    description:
      'User-centered product design that turns complex software features into simple, intuitive journeys.',
    icon: <Layout className="w-5 h-5" />,
    href: '#contact',
    tag: 'Design Systems',
  },
  {
    id: 'automation',
    number: '06',
    title: 'Business Automation',
    description:
      'Connect your favorite tools, eliminate repetitive manual data entry, and accelerate operational output.',
    icon: <Zap className="w-5 h-5" />,
    href: '#contact',
    tag: 'CRM & Workflows',
  },
  {
    id: 'ecommerce',
    number: '07',
    title: 'E-Commerce',
    description:
      'Conversion-focused online storefronts with seamless checkout, inventory sync, and analytics.',
    icon: <ShoppingBag className="w-5 h-5" />,
    href: '#contact',
    tag: 'Storefronts',
  },
  {
    id: 'e-invites',
    number: '08',
    title: 'Wedding E-Invitations',
    description:
      'Bespoke digital wedding invitations—Economic, Premium, and Custom—crafted for effortless sharing.',
    icon: <Heart className="w-5 h-5" />,
    href: '/wedding-invitations',
    tag: '3 Packages',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-black tracking-[0.25em] uppercase text-purple-900 dark:text-purple-300 mb-3">
            Our Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-tight text-ebony dark:text-white leading-tight">
            What We Build &amp; Craft
          </h2>
        </div>
        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-md leading-relaxed">
          End-to-end digital engineering, design, and automation tailored for ambitious brands, founders, and couples.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
        {capabilities.map((cap, index) => (
          <motion.div
            key={cap.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: 'easeOut' }}
            whileHover={{ y: -6 }}
            className="h-full"
          >
            <Link
              href={cap.href}
              className="group relative h-full glass-panel border border-luxury-lavender/25 p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:border-purple-600/50 dark:hover:border-purple-400/50 hover:shadow-glass-card"
            >
              <span className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#3B0764] via-purple-500 to-pink-500 transition-all duration-500 group-hover:w-full" />
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-[#3B0764]/10 dark:bg-purple-500/20 text-[#3B0764] dark:text-purple-200 group-hover:bg-[#3B0764] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    {cap.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-zinc-400 dark:text-zinc-500">
                    {cap.number}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-ebony dark:text-white mb-2.5 group-hover:text-[#3B0764] dark:group-hover:text-purple-300 transition-colors">
                  {cap.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                  {cap.description}
                </p>
              </div>

              <div className="pt-4 border-t border-luxury-lavender/20 flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-purple-900/75 dark:text-purple-300/80">
                  {cap.tag}
                </span>
                <ArrowUpRight className="w-4 h-4 text-purple-900 dark:text-purple-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
