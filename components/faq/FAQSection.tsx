'use client';

import SlitTypeFaq, { type FaqItem } from '@/components/ui/slit-type-faq';

const faqItems: FaqItem[] = [
  {
    question: 'How fast can you launch my website?',
    category: 'Websites',
    answer:
      'Most bespoke websites and portfolios are designed, built, and launched within 7 days—from Day 1 discovery & blueprint to Day 7 global CDN deployment.',
  },
  {
    question: 'What is included in your Wedding E-Invitation packages?',
    category: 'E-Invites',
    answer:
      'We offer three categories: Economic (₹999/-) for clean WhatsApp-ready invites, Premium (₹2,999/-) with multi-event itineraries, countdowns & RSVP, and Customize (₹4,999/-) for 100% bespoke interactive wedding websites.',
  },
  {
    question: 'Do you build custom AI & automation solutions?',
    category: 'AI & Software',
    answer:
      'Yes. We build custom AI assistants, RAG knowledge bases, SaaS dashboards, and CRM/workflow automations tailored to your business operations.',
  },
  {
    question: 'Are the websites mobile-friendly and SEO optimized?',
    category: 'Websites',
    answer:
      'Every project is engineered mobile-first with Lighthouse 90+ performance tuning, clean semantic HTML, and OpenGraph/SEO metadata baked in.',
  },
  {
    question: 'Can I preview a Wedding E-Invite before ordering?',
    category: 'E-Invites',
    answer:
      'Yes! Visit our E-Invites page from the navbar to explore live demos for our Economic and Premium packages, then submit your couple & event details.',
  },
  {
    question: 'Do you provide post-launch support?',
    category: 'Support',
    answer:
      'We include complete handoff documentation and post-launch support so your team can update content effortlessly or reach out anytime for new features.',
  },
];

export function FAQSection() {
  return (
    <div id="faq" className="w-full">
      <SlitTypeFaq
        headline={'Frequently\nasked questions'}
        slit={0}
        intro="Everything you need to know about our 7-day web studio process, custom software, and wedding e-invitations."
        items={faqItems}
        categories={['Websites', 'E-Invites', 'AI & Software', 'Support']}
        palette={{ paper: '#ffffff', ink: '#3B0764', onInk: '#ffffff' }}
        darkPalette={{ paper: '#0A0810', ink: '#c084fc', onInk: '#0A0810' }}
        contact={{
          prompt: 'Still have a question?',
          label: 'Start a Project',
          href: '#contact',
        }}
      />
    </div>
  );
}
