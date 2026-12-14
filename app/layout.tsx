import type { Metadata } from 'next';
import { Inter, Syne, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/footer/Footer';
import { PageLoader } from '@/components/animations/PageLoader';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { CustomCursor } from '@/components/animations/CustomCursor';
import { PixelCursorTrail } from '@/components/ui/pixel-trail';
import { BotanicalParticles } from '@/components/botanical/BotanicalParticles';
import { ChatbotWidget } from '@/components/chat/ChatbotWidget';

import { JsonLd } from '@/components/seo/JsonLd';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sumyatechstudios.in';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Sumya Tech Studios | Website Development, Wedding E-Invites, AI & Software Studio India',
    template: '%s | Sumya Tech Studios',
  },
  description:
    'Sumya Tech Studios designs and engineers high-performance Next.js websites, custom Wedding E-Invites, mobile apps, e-commerce stores, AI chatbots, ERP software, QR applications & Local SEO in Tiruppur, Coimbatore, Chennai, Tamil Nadu & India.',
  keywords: [
    'Sumya Tech Studios',
    'Website Development Company India',
    'Web Development Tiruppur',
    'Web Design Coimbatore',
    'Website Development Chennai',
    'Wedding E-Invites India',
    'Digital Wedding Invitation Website',
    'QR Based Applications Attendance Ticketing',
    'Mobile App Development Android iOS',
    'E-Commerce Website Development India',
    'AI Agents & Chatbots Automation',
    'Custom Software & ERP Systems',
    'Cloud Deployment & DevOps',
    'UI/UX Design Studio Tamil Nadu',
    'Local SEO AEO GEO Agency India',
    '3D WebGL Website Design',
    'Executive Brand Portfolios',
    '7 Day Website Sprint',
  ],
  authors: [{ name: 'Sumya Tech Studios', url: baseUrl }],
  creator: 'Sumya Tech Studios',
  publisher: 'Sumya Tech Studios',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: baseUrl,
  },
  other: {
    'geo.region': 'IN-TN',
    'geo.placename': 'Tiruppur, Tamil Nadu, India',
    'geo.position': '11.1085;77.3411',
    ICBM: '11.1085, 77.3411',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Sumya Tech Studios | Website Development, Wedding E-Invites, AI & Software Studio',
    description:
      'High-performance Next.js websites, custom Wedding E-Invites, mobile apps, AI solutions, ERP software, QR systems & SEO engineered in 7-day sprints.',
    url: baseUrl,
    siteName: 'Sumya Tech Studios',
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: 'Sumya Tech Studios Logo Mark',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sumya Tech Studios | Website Development, Wedding E-Invites & AI Studio',
    description:
      'Next.js websites, Wedding E-Invites, mobile apps, AI solutions, custom ERP software & Local SEO.',
    images: [`${baseUrl}/logo.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: ['P5_cXl50pm6QY3ietTyK0rU3zlQfidLQRHc7PbTc1Ug', 'w_5KZZqlknyxHR5PImL0SMXseBvnh8Q3BcLyV_OzGno'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${cormorant.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://sumyatechstudios.in" />
        <JsonLd />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.documentElement.classList.remove('dark');
              localStorage.removeItem('theme');
              window.addEventListener('error', function(e) {
                if (e.message && (e.message.indexOf('Loading chunk') !== -1 || e.message.indexOf('ChunkLoadError') !== -1)) {
                  window.location.reload();
                }
              });
              window.addEventListener('unhandledrejection', function(e) {
                if (e.reason && (e.reason.name === 'ChunkLoadError' || (e.reason.message && e.reason.message.indexOf('Loading chunk') !== -1))) {
                  window.location.reload();
                }
              });
            `,
          }}
        />
      </head>
      <body className="bg-white text-ebony antialiased selection:bg-dustyrose/30 selection:text-ebony transition-colors duration-500">
        <PageLoader />
        <ScrollProgressBar />
        <CustomCursor />
        <PixelCursorTrail />
        <BotanicalParticles />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatbotWidget />
      </body>
    </html>
  );
}
