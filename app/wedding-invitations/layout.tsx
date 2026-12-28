import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/seo-config';

const PAGE_URL = `${SITE_CONFIG.url}/wedding-invitations`;

export const metadata: Metadata = {
  title: 'Custom Digital Wedding Invitations & E-Invite Websites (From ₹999)',
  description:
    'Explore live wedding invite website demos by Sumya Tech Studios — ranked among the best wedding invite website designers in India. Economic (₹999), Premium (₹2,999), and Custom Bespoke (₹4,999) interactive digital wedding invitations with WhatsApp RSVP, countdown timers & Google Maps.',
  keywords: [
    'best wedding invite website designers',
    'digital wedding invitations India',
    'wedding e-invite website ₹999',
    'interactive wedding invitation website',
    'WhatsApp wedding invitation website',
    'custom wedding e-invites Tamil Nadu India',
    'South Indian digital wedding invitation',
    'Sumya Tech Studios wedding invitations',
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Custom Digital Wedding Invitations & E-Invite Websites | Sumya Tech Studios',
    description:
      'Live demos & transparent packages from ₹999 to ₹4,999. Interactive wedding invite websites with animations, countdown timers, Google Maps venue pins & RSVP.',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: `${SITE_CONFIG.url}/images/premium-invite-demo.jpg`,
        width: 1200,
        height: 630,
        alt: 'Sumya Tech Studios — Digital Wedding Invitation Websites',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Digital Wedding Invitations & E-Invite Websites | Sumya Tech Studios',
    description:
      'Interactive wedding invite websites from ₹999. View live demos & book yours today.',
    images: [`${SITE_CONFIG.url}/images/premium-invite-demo.jpg`],
  },
};

export default function WeddingInvitationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
