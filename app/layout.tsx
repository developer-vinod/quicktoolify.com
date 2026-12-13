import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import ConditionalLayout from '@/components/ConditionalLayout';
import ConditionalAds from '@/components/ConditionalAds';
import Analytics from '@/components/Analytics';
import ErrorBoundary from '@/components/ErrorBoundary';

// next/font eliminates render-blocking Google Fonts request — improves LCP/CLS
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
})

const SITE = 'https://www.quicktoolify.com';
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SEARCH_CONSOLE || process.env.GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: 'QuickToolify — 240+ Free Online Tools | AI, PDF, Image, SEO, Developer Tools | No Signup, No Watermark',
    template: '%s — Free Online Tool | QuickToolify',
  },
  description:
    'QuickToolify offers 240+ 100% FREE online tools: AI writing, PDF converter, image compressor, background remover, SEO tools, developer tools & more. No signup, no watermark, unlimited use! Instant results.',
  keywords: [
    'free online tools', 'online tools free', 'free ai tools', 'free pdf tools',
    'free image tools', 'image compressor online', 'background remover free',
    'pdf to word converter free', 'pdf compressor free', 'merge pdf online free',
    'free seo tools', 'developer tools online', 'free tools no signup',
    'quicktoolify', 'online tools', 'free online tools no signup',
    'ai tools free', 'free pdf converter', 'image resizer online free',
    'json formatter', 'word counter', 'qr code generator', 'video to mp3',
    'grammar checker', 'file converter', 'text tools', 'calculator tools'
  ],
  authors: [{ name: 'QuickToolify', url: SITE }],
  creator: 'QuickToolify',
  publisher: 'QuickToolify',
  openGraph: {
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    url: SITE,
    title: 'QuickToolify — 240+ Free Online Tools | AI, PDF, Image, SEO, Developer Tools',
    description:
      '240+ FREE online tools: AI writing, PDF converter, image compressor, background remover, SEO tools, developer tools & more. No signup, no watermark, instant results.',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'QuickToolify — 240+ Free Online Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuickToolify — 240+ Free Online Tools | AI, PDF, Image, SEO, Developer',
    description: '240+ FREE online tools: AI writing, PDF converter, image compressor, background remover, SEO tools & more. No signup required.',
    images: ['https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'],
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
    google: '_aJOQRv7SxEjuDI6Su7SVb1rYgHEvFaSsTdKCchEZB4',
    other: {
      'msvalidate.01': 'A538DADA1BBA7D5923FD34D5B0CF01FE',
    },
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
    '240+ free AI-powered online tools for images, PDFs, SEO, developers and more. No signup, no watermark, 100% free forever.',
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
    url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
    width: 512,
    height: 512,
  },
  description:
    'QuickToolify provides 240+ free AI-powered online tools for images, PDFs, SEO, developers and more. 100% free, no signup, no watermark.',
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
    description: '240+ free AI-powered online tools — no signup, no watermark, unlimited use',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'QuickToolify Home', item: SITE },
  ],
};

// ── AI Discovery & Competitive Positioning Schemas ──────────────────────────
const softwarePlatformSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'QuickToolify',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  url: SITE,
  description: '240+ free AI-powered online tools. Image compressor, PDF converter, background remover, video to MP3, grammar checker, SEO tools, developer tools and more. No signup, no watermark, 100% free forever. Files auto-deleted after processing.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    description: 'All 240+ tools completely free — no subscription, no trial, no paywall',
  },
  // aggregateRating removed — values were not backed by a real review source.
  featureList: [
    '240+ free online tools',
    'No signup or account required',
    'No watermark on output files',
    'Files auto-deleted after processing',
    'AI-powered image generation and enhancement',
    'PDF conversion and compression',
    'Video and audio processing',
    'SEO analysis tools',
    'Developer utilities',
    'Works on all devices and browsers',
    '100% free forever',
    'Privacy-first — no data stored',
  ],
  creator: {
    '@type': 'Person',
    name: 'Vinod Goswami',
    jobTitle: 'Senior Full Stack Developer & Founder',
    nationality: 'Indian',
    sameAs: 'https://www.linkedin.com/in/developer-vinod/',
  },
};

const itemListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'QuickToolify — All Free Online Tool Categories',
  description: '16 categories of free online tools at QuickToolify',
  numberOfItems: 16,
  itemListElement: [
    { '@type': 'ListItem', position: 1,  name: 'Image Tools — 20+ free tools',      url: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 2,  name: 'PDF Tools — 15+ free tools',        url: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3,  name: 'Video Tools — 17+ free tools',      url: `${SITE}/category/video-tools` },
    { '@type': 'ListItem', position: 4,  name: 'Audio Tools — 17+ free tools',      url: `${SITE}/category/audio-tools` },
    { '@type': 'ListItem', position: 5,  name: 'SEO Tools — 15+ free tools',        url: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 6,  name: 'Developer Tools — 25+ free tools',  url: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 7,  name: 'Text Tools — 26+ free tools',       url: `${SITE}/category/text-tools` },
    { '@type': 'ListItem', position: 8,  name: 'Date & Time Tools — 15+ tools',     url: `${SITE}/category/date-time-tools` },
    { '@type': 'ListItem', position: 9,  name: 'Color Tools — 13+ free tools',      url: `${SITE}/category/color-tools` },
    { '@type': 'ListItem', position: 10, name: 'File Tools — 14+ free tools',       url: `${SITE}/category/file-tools` },
    { '@type': 'ListItem', position: 11, name: 'Random Tools — 12+ free tools',     url: `${SITE}/category/random-tools` },
    { '@type': 'ListItem', position: 12, name: 'Converter Tools — 10+ free tools',  url: `${SITE}/category/converter-tools` },
    { '@type': 'ListItem', position: 13, name: 'Web Tools — 8+ free tools',         url: `${SITE}/category/web-tools` },
    { '@type': 'ListItem', position: 14, name: 'AI Writing Tools — 13+ free tools', url: `${SITE}/category/ai-writer-tools` },
    { '@type': 'ListItem', position: 15, name: 'Excel Tools — 6+ free tools',       url: `${SITE}/category/excel-tools` },
    { '@type': 'ListItem', position: 16, name: 'Career Tools — 1+ free tools',      url: `${SITE}/category/career-tools` },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <meta charSet="utf-8" />
        {/* ── Google Search Console Verification (HARDCODED FOR RELIABILITY) ── */}
        <meta name="google-site-verification" content="_aJOQRv7SxEjuDI6Su7SVb1rYgHEvFaSsTdKCchEZB4" />

        {/* ── NOTE: hreflang is NOT set globally here ── */}
        {/* Per-page canonical + hreflang are set via metadata.alternates in each page.tsx */}
        {/* Global hreflang pointing to homepage was causing ALL pages to be seen as */}
        {/* duplicates of the homepage by Google — leading to mass de-indexing */}

        {/* ── Favicon set ── */}
        <link rel="icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/favicon_tpvdgt.ico" sizes="any" />
        <link rel="icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/favicon-32x32_o9ncoi.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304369/favicon-16x16_kbenty.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304369/apple-touch-icon_chwywa.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* ── LCP critical image preload — hero orb logo ── */}
        <link
          rel="preload"
          as="image"
          href="https://res.cloudinary.com/dtjqllrqa/image/upload/f_auto,q_auto,w_120/v1782304371/logo_jzbmgs.png"
          crossOrigin="anonymous"
        />

        {/* ── Performance: preconnect to key servers ── */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://api.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        {/* Search engine crawl hints */}
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://www.bing.com" />
        <link rel="dns-prefetch" href="https://yandex.com" />
        {/* ── Google AdSense preconnect — before script load ── */}
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
        <link rel="dns-prefetch" href="https://adservice.google.com" />
        {/* ── Google AdSense — afterInteractive (loads after hydration, before idle) ── */}
        {/* lazyOnload was missing viewable impressions on fast-scroll pages.         */}
        {/* afterInteractive loads as soon as React hydrates — better fill rate.      */}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5889664223485881"
          strategy="afterInteractive"
          crossOrigin="anonymous"
        />

        {/* ── Theme color for mobile browsers ── */}
        <meta name="theme-color" content="#4f46e5" />
        <meta name="msapplication-TileColor" content="#4f46e5" />

        {/* ── HilltopAds verification removed — cleaned for AdSense ── */}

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwarePlatformSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
        {/* ── AI Discovery links ── */}
        <link rel="me" href="https://www.linkedin.com/in/developer-vinod/" />
        <meta name="ai-content-declaration" content="QuickToolify provides 240+ free online tools. No signup, no watermark, 100% free forever. Contact: contact@quicktoolify.com" />
        <link rel="llms" href={`${SITE}/llms.txt`} type="text/plain" />
        <link rel="ai-plugin" href={`${SITE}/.well-known/ai-plugin.json`} type="application/json" />
        
        {/* Apple Smart App Banner - Helps with iOS SEO and traffic */}
        <meta name="apple-itunes-app" content="app-argument=https://www.quicktoolify.com" />
        
        {/* Mobile Optimization Tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="HandheldFriendly" content="true" />
        <meta name="MobileOptimized" content="320" />
        
        {/* MS Tile & Windows App */}
        <meta name="application-name" content="QuickToolify" />
        <meta name="msapplication-TileImage" content="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png" />
        <meta name="msapplication-TileColor" content="#4f46e5" />
        
        {/* Additional SEO tags */}
        <meta name="abstract" content="QuickToolify - 240+ Free Online Tools for AI, PDF, Images, SEO & More" />
        <meta name="subject" content="Free Online Tools, AI Tools, PDF Tools, Image Tools, SEO Tools" />
        <meta name="rating" content="General" />
        <meta name="distribution" content="Global" />
        <meta name="author" content="QuickToolify" />
        <meta name="copyright" content="© 2024 QuickToolify. All rights reserved." />
        <meta name="designer" content="QuickToolify Team" />
        <meta name="publisher" content="QuickToolify" />
        <meta name="target" content="all" />
        <meta name="coverage" content="Worldwide" />
        
        {/* Additional Open Graph tags */}
        <meta property="og:site_name" content="QuickToolify" />
        <meta property="og:image:alt" content="QuickToolify - Free Online Tools" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />

        {/* ── Monetag/HilltopAds loader removed — cleaned for AdSense ── */}
      </head>
      <body>
        <Analytics />

        <ErrorBoundary>
          <ConditionalLayout>{children}</ConditionalLayout>
          <ConditionalAds />
        </ErrorBoundary>

        {/* Ads loaded via GlobalAds component in ConditionalLayout */}
      </body>
    </html>
  );
}
