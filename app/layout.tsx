import './globals.css';
import type { Metadata } from 'next';
import Script from 'next/script';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdsPreviewToggle from '@/components/AdsPreviewToggle';
import GlobalAds from '@/components/GlobalAds';
import Analytics from '@/components/Analytics';
import StickyLeftAd from '@/components/StickyLeftAd';
import StickyRightAd from '@/components/StickyRightAd';

const SITE = 'https://www.quicktoolify.com';
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE;
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'QuickToolify — 211+ Free Online Tools | AI, PDF, Image | No Signup',
    template: '%s — Free Online | QuickToolify',
  },
  description:
    '211+ free online tools: AI image generator, PDF to Word, background remover, image compressor & more. No signup, no watermark, 100% free forever. Instant results.',
  keywords: [
    'free online tools', 'ai powered tools free', 'image compressor online',
    'pdf to word converter free', 'background remover free', 'image resizer online free',
    'pdf compressor free', 'merge pdf online free', 'free tools no signup', 'quicktoolify',
  ],
  authors: [{ name: 'QuickToolify', url: SITE }],
  creator: 'QuickToolify',
  publisher: 'QuickToolify',
  openGraph: {
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    url: SITE,
    title: 'QuickToolify — 211+ Free AI-Powered Online Tools',
    description:
      'Free AI-powered tools: image compressor, background remover, PDF to Word, PDF compressor and 200+ more. No signup, no watermark, 100% free forever.',
    images: [{ url: '/logo/quicktoolify-logo.png', width: 1200, height: 630, alt: 'QuickToolify — Free AI-Powered Online Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuickToolify — 211+ Free AI-Powered Online Tools',
    description: '211+ free AI tools: image compressor, PDF converter, background remover and more. No signup required.',
    images: ['/logo/quicktoolify-logo.png'],
  },
  alternates: { canonical: SITE },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
  },
  category: 'technology',
};

// ── Global JSON-LD Schemas ─────────────────────────────────────────────────
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'QuickToolify',
  alternateName: 'Quick Toolify',
  url: SITE,
  description:
    '211+ free AI-powered online tools for images, PDFs, SEO, developers and more. No signup, no watermark, 100% free forever.',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE}/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'QuickToolify',
  alternateName: 'Quick Toolify',
  url: SITE,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE}/logo/quicktoolify-logo.png`,
    width: 512,
    height: 512,
  },
  description:
    'QuickToolify provides 211+ free AI-powered online tools for images, PDFs, SEO, developers and more. 100% free, no signup, no watermark.',
  foundingDate: '2024',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    availableLanguage: ['English'],
  },
  sameAs: [
    'https://twitter.com/quicktoolify',
    'https://www.facebook.com/quicktoolify',
    'https://www.instagram.com/quicktoolify',
    'https://www.linkedin.com/company/quicktoolify',
    'https://www.youtube.com/@quicktoolify',
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: '211+ free AI-powered online tools — no signup, no watermark, unlimited use',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        {/* ── Canonical & hreflang for geo-targeting (Tier-1 priority) ── */}
        <link rel="canonical" href={SITE} />
        <link rel="alternate" hrefLang="en-US" href={SITE} />
        <link rel="alternate" hrefLang="en-GB" href={SITE} />
        <link rel="alternate" hrefLang="en-CA" href={SITE} />
        <link rel="alternate" hrefLang="en-AU" href={SITE} />
        <link rel="alternate" hrefLang="en" href={SITE} />

        {/* ── Favicon set ── */}
        <link rel="icon" href="/logo/favicon.ico" sizes="any" />
        <link rel="icon" href="/logo/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/logo/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/logo/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* ── Performance: preconnect to ad servers ── */}
        <link rel="preconnect" href="https://verticallysaturate.com" />
        <link rel="preconnect" href="https://n6wxm.com" />
        <link rel="preconnect" href="https://nap5k.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://api.cloudinary.com" />
        <link rel="dns-prefetch" href="https://verticallysaturate.com" />
        <link rel="dns-prefetch" href="https://n6wxm.com" />
        <link rel="dns-prefetch" href="https://nap5k.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />

        {/* ── Theme color for mobile browsers ── */}
        <meta name="theme-color" content="#4f46e5" />
        <meta name="msapplication-TileColor" content="#4f46e5" />

        {/* ── Mobile: viewport already set by Next.js but explicit is safer ── */}
        <meta name="format-detection" content="telephone=no" />

        {/* ── Global JSON-LD schemas ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      </head>
      <body>
        <Analytics />
        <Header />
        {children}
        <AdsPreviewToggle />
        <Footer />
        {/* Global overlay ads: Vignette (best CPM), In-Page Push, Social Bar */}
        <GlobalAds />
        {/* Sticky sidebar ads */}
        <StickyLeftAd />
        <StickyRightAd />
      </body>
    </html>
  );
}
