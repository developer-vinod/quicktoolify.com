import type { Metadata } from 'next'
import Hero from '../components/Hero'
import Sections from '../components/Sections'
import Sections2 from '../components/Sections2'
import FeaturedBlogs from '../components/FeaturedBlogs'
import HomepageAds, {
  AdAfterHero,
  AdBetween1and2,
  AdBottom,
} from '../components/HomepageAds'
import { HOMEPAGE_FAQS } from '@/lib/homepage-faqs'
import { categories } from '@/lib/categories'
import { LIVE_TOOL_SLUGS } from '@/lib/sitemap-urls'

const SITE = 'https://www.quicktoolify.com';

// ── Server-side precomputation ─────────────────────────────────────────────
// These values are computed on the server and passed as props to client
// components, avoiding the need to ship categories.ts (55KB) and
// sitemap-urls.ts (12KB) to the client bundle.
const liveToolSlugs = new Set(LIVE_TOOL_SLUGS);
const liveToolCount = liveToolSlugs.size;
const uniqueCategories = categories.filter(
  (cat, idx, arr) => arr.findIndex((c) => c.slug === cat.slug) === idx
);
const liveCategoryCount = uniqueCategories.length;

// Per-category live tool count map
const categoryToolCounts: Record<string, number> = {};
for (const cat of uniqueCategories) {
  categoryToolCounts[cat.slug] = new Set(
    cat.tools
      .filter((t) => t.isLive && liveToolSlugs.has(t.slug))
      .map((t) => t.slug)
  ).size;
}

export const metadata: Metadata = {
  title: 'Free Online Tools for Files, Images, Text & Code | QuickToolify',
  description:
    'Explore online tools for common file, image, text, code and web tasks. Browse by category and check each tool page for supported features, limits and data handling.',
  alternates: { canonical: SITE },
  openGraph: {
    title: 'Free Online Tools for Files, Images, Text & Code | QuickToolify',
    description:
      'Explore online tools for common file, image, text, code and web tasks. Check each tool page for supported features and data handling.',
    url: SITE,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify online tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Online Tools for Files, Images, Text & Code | QuickToolify',
    description: 'Browse online tools for common file, image, text, code and web tasks.',
    images: [`https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`],
  },
};
// Homepage-specific schema - category hubs and top valid tools
const toolsListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Free Online Tools - QuickToolify',
  description: 'Complete collection of free online tools for AI writing, images, PDFs, SEO, developers, text, audio, video and more.',
  url: SITE,
  numberOfItems: 10,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Free Image Tools', url: `${SITE}/category/image-tools`, description: 'Compress, resize, crop, convert and enhance images online.' },
    { '@type': 'ListItem', position: 2, name: 'Free PDF Tools', url: `${SITE}/category/pdf-tools`, description: 'Compress, merge, split, convert and manage PDF files online.' },
    { '@type': 'ListItem', position: 3, name: 'Free AI Writing Tools', url: `${SITE}/category/ai-writer-tools`, description: 'Generate, rewrite, summarize and improve text with AI.' },
    { '@type': 'ListItem', position: 4, name: 'Free SEO Tools', url: `${SITE}/category/seo-tools`, description: 'Analyze pages, metadata, keywords, links and search snippets.' },
    { '@type': 'ListItem', position: 5, name: 'Free Developer Tools', url: `${SITE}/category/developer-tools`, description: 'Format JSON, minify code, test regex and convert developer data.' },
    { '@type': 'ListItem', position: 6, name: 'Image Compressor', url: `${SITE}/tools/image-compressor`, description: 'Compress JPG, PNG and WebP images online for free.' },
    { '@type': 'ListItem', position: 7, name: 'Image Background Remover', url: `${SITE}/tools/image-background-remover`, description: 'Remove image backgrounds and download transparent PNG files.' },
    { '@type': 'ListItem', position: 8, name: 'PDF Compressor', url: `${SITE}/tools/pdf-compressor`, description: 'Reduce PDF file size online without signup.' },
    { '@type': 'ListItem', position: 9, name: 'Merge PDF', url: `${SITE}/tools/merge-pdf`, description: 'Merge multiple PDF files into one document online.' },
    { '@type': 'ListItem', position: 10, name: 'Word Counter', url: `${SITE}/tools/word-counter`, description: 'Count words, characters and reading time instantly.' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOMEPAGE_FAQS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Global: In-Page Push */}
      <HomepageAds />

      <main className="homepage-main w-full max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8">

        {/* Hero */}
        <Hero />

        {/* ── AD 1: After Hero — 300x250 desktop / responsive mobile ── */}
        <AdAfterHero />

        {/* Sections 1 — Compare, HowItWorks, WhyChoose, AllInOne */}
        <Sections
          liveToolCount={liveToolCount}
          liveCategoryCount={liveCategoryCount}
        />

        {/* Featured Guides — fetched from Supabase (no hardcoded slugs) */}
        <FeaturedBlogs />

        {/* ── AD 2: After Section1 — Responsive Banner ── */}
        <AdBetween1and2 />

        {/* Sections 2 — Pricing, Categories, WhatCanYouDo, FAQ, CTA */}
        <Sections2
          liveToolCount={liveToolCount}
          liveCategoryCount={liveCategoryCount}
          categoryToolCounts={categoryToolCounts}
        />

        {/* ── AD 3: Bottom — Multiplex content recommendation grid ── */}
        <AdBottom />

      </main>
    </>
  );
}
