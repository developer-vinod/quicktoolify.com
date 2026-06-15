import type { Metadata } from 'next';
import Hero from '../components/Hero';
import Sections from '../components/Sections';
import Sections2 from '../components/Sections2';
import {
  StickyLeftAd,
  StickyRightAd,
  Banner728,
  NativeBanner,
} from '../components/AdSlots';

const SITE = 'https://quicktoolify.com';

export const metadata: Metadata = {
  title: 'QuickToolify — 211+ Free Forever AI-Powered Online Tools | No Signup Required',
  description:
    'Free forever AI tools online: image compressor, background remover, PDF to Word, PDF compressor, image resizer & 200+ more. 100% free forever, no signup, no watermark, instant results on any device.',
  alternates: { canonical: SITE },
  openGraph: {
    title: 'QuickToolify — 211+ Free Forever AI-Powered Online Tools',
    description:
      'Free forever online tools: compress images, remove backgrounds, convert PDF to Word, merge PDFs & 200+ more. No signup, no watermark, 100% free forever.',
    url: SITE,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify — 211+ Free AI-Powered Online Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuickToolify — 211+ Free AI-Powered Online Tools',
    description: '211+ free online tools for images, PDFs, SEO, developers & more. No signup, no watermark.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
};

// Homepage-specific schema — ItemList of top tools
const toolsListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '211+ Free AI-Powered Online Tools — QuickToolify',
  description: 'Complete collection of free online tools for images, PDFs, SEO, developers and more.',
  url: SITE,
  numberOfItems: 211,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Image Background Remover', url: `${SITE}/tools/image-background-remover`, description: 'Remove background from image free with AI. Transparent PNG download.' },
    { '@type': 'ListItem', position: 2, name: 'Image Compressor', url: `${SITE}/tools/image-compressor`, description: 'Compress JPG, PNG, WebP images free. Reduce size up to 90%.' },
    { '@type': 'ListItem', position: 3, name: 'PDF to Word Converter', url: `${SITE}/tools/pdf-to-word-converter`, description: 'Convert PDF to editable Word DOCX free. No signup, no watermark.' },
    { '@type': 'ListItem', position: 4, name: 'PDF Compressor', url: `${SITE}/tools/pdf-compressor`, description: 'Compress PDF file size online free. Unlimited compressions.' },
    { '@type': 'ListItem', position: 5, name: 'Image Resizer', url: `${SITE}/tools/image-resizer`, description: 'Resize images to any dimension online free.' },
    { '@type': 'ListItem', position: 6, name: 'Merge PDF', url: `${SITE}/tools/merge-pdf`, description: 'Merge multiple PDF files into one free online.' },
    { '@type': 'ListItem', position: 7, name: 'Image Cropper', url: `${SITE}/tools/image-cropper`, description: 'Crop images online free. Any size or aspect ratio.' },
    { '@type': 'ListItem', position: 8, name: 'AI Image Upscaler', url: `${SITE}/tools/ai-image-upscaler`, description: 'Upscale images with AI — 4x resolution enhancement free.' },
    { '@type': 'ListItem', position: 9, name: 'JPG to PNG Converter', url: `${SITE}/tools/jpg-to-png`, description: 'Convert JPG to PNG with transparency free.' },
    { '@type': 'ListItem', position: 10, name: 'Split PDF', url: `${SITE}/tools/split-pdf`, description: 'Split PDF into separate pages online free.' },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolsListSchema) }}
      />
      <main>
        {/* ── Sticky left + right skyscrapers ── */}
        <StickyLeftAd />
        <StickyRightAd />

        {/* 1. Hero */}
        <Hero />

        {/* After Hero — Leaderboard */}
        <Banner728 label="after-hero" />

        {/* 2. Sections (comparison, how it works, why, all-in-one) */}
        <Sections />

        {/* Between sections — Native (blends with content, high CTR) */}
        <NativeBanner label="mid" />

        {/* 3. Sections2 (pricing, categories, what can you do, faq, cta) */}
        <Sections2 />

        {/* Bottom leaderboard */}
        <Banner728 label="bottom" />
      </main>
    </>
  );
}
