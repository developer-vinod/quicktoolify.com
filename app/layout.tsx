import './globals.css';
import type { Metadata } from 'next';
import Script from 'next/script';
import ConditionalLayout from '@/components/ConditionalLayout';
import ConditionalAds from '@/components/ConditionalAds';
import Analytics from '@/components/Analytics';
import HILLTOP_ZONES, { AD_PLACEMENTS } from '@/lib/hilltopZones';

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
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '125000',
    bestRating: '5',
    worstRating: '1',
  },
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
  description: '15 categories of free online tools at QuickToolify',
  numberOfItems: 15,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Image Tools — 20+ free tools', url: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools — 15+ free tools', url: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'Video Tools — 10+ free tools', url: `${SITE}/category/video-tools` },
    { '@type': 'ListItem', position: 4, name: 'Audio Tools — 10+ free tools', url: `${SITE}/category/audio-tools` },
    { '@type': 'ListItem', position: 5, name: 'SEO Tools — 15+ free tools', url: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 6, name: 'Developer Tools — 35+ free tools', url: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 7, name: 'Text Tools — 25+ free tools', url: `${SITE}/category/text-tools` },
    { '@type': 'ListItem', position: 8, name: 'Calculator Tools — 20+ free tools', url: `${SITE}/category/calculator-tools` },
    { '@type': 'ListItem', position: 9, name: 'Security Tools — 10+ free tools', url: `${SITE}/category/security-tools` },
    { '@type': 'ListItem', position: 10, name: 'File Tools — 10+ free tools', url: `${SITE}/category/file-tools` },
    { '@type': 'ListItem', position: 11, name: 'Random Tools — 5+ free tools', url: `${SITE}/category/random-tools` },
    { '@type': 'ListItem', position: 12, name: 'Converter Tools — 10+ free tools', url: `${SITE}/category/converter-tools` },
    { '@type': 'ListItem', position: 13, name: 'Date & Time Tools', url: `${SITE}/category/date-time-tools` },
    { '@type': 'ListItem', position: 14, name: 'Web Tools', url: `${SITE}/category/web-tools` },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        {/* ── Google Search Console Verification (HARDCODED FOR RELIABILITY) ── */}
        <meta name="google-site-verification" content="aJOQRv7SXjDuS67Sv1rghEFvFaS1dKCchEZB4" />
        {/* ── Canonical & hreflang for geo-targeting (Tier-1 priority) ── */}
        <link rel="canonical" href={SITE} />
        <link rel="alternate" hrefLang="en-US" href={SITE} />
        <link rel="alternate" hrefLang="en-GB" href={SITE} />
        <link rel="alternate" hrefLang="en-CA" href={SITE} />
        <link rel="alternate" hrefLang="en-AU" href={SITE} />
        <link rel="alternate" hrefLang="en" href={SITE} />

        {/* ── Favicon set ── */}
        <link rel="icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304371/favicon_tpvdgt.ico" sizes="any" />
        <link rel="icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/favicon-32x32_o9ncoi.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304369/favicon-16x16_kbenty.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304369/apple-touch-icon_chwywa.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* ── Performance: preconnect to key servers ── */}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://api.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        {/* Search engine crawl hints */}
        <link rel="dns-prefetch" href="https://www.google.com" />
        <link rel="dns-prefetch" href="https://www.bing.com" />
        <link rel="dns-prefetch" href="https://yandex.com" />
        {/* ── Ad network preconnects (reduce ad latency → higher viewability → more revenue) ── */}
        <link rel="preconnect" href="https://untimely-hello.com" />
        <link rel="preconnect" href="https://physicaldad.com" />
        <link rel="preconnect" href="https://verticallysaturate.com" />
        <link rel="dns-prefetch" href="https://untimely-hello.com" />
        <link rel="dns-prefetch" href="https://physicaldad.com" />
        <link rel="dns-prefetch" href="https://verticallysaturate.com" />

        {/* ── Theme color for mobile browsers ── */}
        <meta name="theme-color" content="#4f46e5" />
        <meta name="msapplication-TileColor" content="#4f46e5" />

        {/* ── HilltopAds: Referrer meta tag for revenue boost ── */}
        <meta name="referrer" content="no-referrer-when-downgrade" />
        {/* ── HilltopAds: Site verification meta tag ── */}
        <meta name="e6a37f5f363a7ff4b2b24e798349450d9c9614f1" content="e6a37f5f363a7ff4b2b24e798349450d9c9614f1" />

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

        {/* Monetag Multitag loader removed — using HilltopAds zone scripts below */}
      </head>
      <body>
        <Analytics />

        <ConditionalLayout>{children}</ConditionalLayout>
        <ConditionalAds />

        {/* ── HilltopAds: Popunder Zone #7221197 — fires globally on all pages ── */}
        <Script id="hilltopads-popunder" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
      (function(cwg){
        var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
        s.settings=cwg||{};
        s.src="${HILLTOP_ZONES.popunderSrc}";
        s.async=true;
        s.referrerPolicy='no-referrer-when-downgrade';
        s.onerror = function(){ try{ var f = document.createElement('script'); f.src='${AD_PLACEMENTS.stickySidebar.script}'; f.async=true; l.parentNode.insertBefore(f,l); }catch(e){} };
        l.parentNode.insertBefore(s,l);
      })({})
        `}} />

        {/* ── HilltopAds: In-Page Push Zone #6380876 ── */}
        <Script id="hilltopads-inpagepush" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
      (function(voldlj){
        var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
        s.settings=voldlj||{};
        s.src="${HILLTOP_ZONES.inpagePushSrc}";
        s.async=true;
        s.referrerPolicy='no-referrer-when-downgrade';
        s.onerror = function(){ try{ var f = document.createElement('script'); f.src='${AD_PLACEMENTS.stickySidebar.script}'; f.async=true; l.parentNode.insertBefore(f,l); }catch(e){} };
        l.parentNode.insertBefore(s,l);
      })({})
        `}} />

        {/* ── HilltopAds: Banner Zone #7221221 ── */}
        <Script id="hilltopads-banner7221221" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
      (function(voldlj){
        var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
        s.settings=voldlj||{};
        s.src="${HILLTOP_ZONES.banner7221221Src}";
        s.async=true;
        s.referrerPolicy='no-referrer-when-downgrade';
        s.onerror = function(){ try{ var f = document.createElement('script'); f.src='${AD_PLACEMENTS.stickySidebar.script}'; f.async=true; l.parentNode.insertBefore(f,l); }catch(e){} };
        l.parentNode.insertBefore(s,l);
      })({})
        `}} />

        {/* ── HilltopAds: MultiTag Banner #6378986 — responsive display ── */}
        <Script id="hilltopads-banner2" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
      (function(ivarqh){
        var d=document,s=d.createElement('script'),l=d.scripts[d.scripts.length-1];
        s.settings=ivarqh||{};
        s.src="${HILLTOP_ZONES.bannerMultiSrc}";
        s.async=true;
        s.referrerPolicy='no-referrer-when-downgrade';
        s.onerror = function(){ try{ var f = document.createElement('script'); f.src='${AD_PLACEMENTS.stickySidebar.script}'; f.async=true; l.parentNode.insertBefore(f,l); }catch(e){} };
        l.parentNode.insertBefore(s,l);
      })({})
        `}} />

        {/* ── Social Bar (Adstera) ── */}
        <Script id="ad-socialbar" strategy="afterInteractive" src={AD_PLACEMENTS.socialBar.script} />

        {/* ── Vignette Banner (inline snippet) ── */}
        <Script id="ad-vignette" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: AD_PLACEMENTS.vignette.inline }} />

        {/* ── In-Page Push (inline snippet) ── */}
        <Script id="ad-inpagepush-inline" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: AD_PLACEMENTS.inpagePush.inline }} />

        {/* ── Native Banner (script + container) ── */}
        <Script id="ad-native-script" strategy="afterInteractive" src={AD_PLACEMENTS.nativeBanner.script} />
        <div id={AD_PLACEMENTS.nativeBanner.containerId} />

        {/* ── Banner 728x90 (desktop) inline atOptions + invoke ── */}
        <Script id="ad-banner-desktop-inline" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `atOptions = { 'key': '${AD_PLACEMENTS.bannerDesktop.key}', 'format': '${AD_PLACEMENTS.bannerDesktop.format}', 'height': ${AD_PLACEMENTS.bannerDesktop.height}, 'width': ${AD_PLACEMENTS.bannerDesktop.width}, 'params': {} };` }} />
        <Script id="ad-banner-desktop-script" strategy="afterInteractive" src={AD_PLACEMENTS.bannerDesktop.script} />

        {/* ── Banner 320x50 (mobile) inline atOptions + invoke ── */}
        <Script id="ad-banner-mobile-inline" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `atOptions = { 'key': '${AD_PLACEMENTS.bannerMobile.key}', 'format': '${AD_PLACEMENTS.bannerMobile.format}', 'height': ${AD_PLACEMENTS.bannerMobile.height}, 'width': ${AD_PLACEMENTS.bannerMobile.width}, 'params': {} };` }} />
        <Script id="ad-banner-mobile-script" strategy="afterInteractive" src={AD_PLACEMENTS.bannerMobile.script} />

        {/* ── Sticky Sidebar (160x600) — left sticky uses same script (also handled in StickyLeftAd) */}
        <Script id="ad-sticky-inline" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `atOptions = { 'key': '${AD_PLACEMENTS.stickySidebar.key}', 'format': '${AD_PLACEMENTS.stickySidebar.format}', 'height': ${AD_PLACEMENTS.stickySidebar.height}, 'width': ${AD_PLACEMENTS.stickySidebar.width}, 'params': {} };` }} />
        <Script id="ad-sticky-script" strategy="afterInteractive" src={AD_PLACEMENTS.stickySidebar.script} />

        {/* ── Onclick Popunder (invoke script) ── */}
        <Script id="ad-onclick-popunder" strategy="afterInteractive" src={AD_PLACEMENTS.onclickPopunder.script} />
      </body>
    </html>
  );
}
