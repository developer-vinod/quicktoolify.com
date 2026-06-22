import type { Metadata } from 'next';
import Hero from '../components/Hero';
import Sections from '../components/Sections';
import Sections2 from '../components/Sections2';
import StickySkyscraper from '../components/StickySkyscraper';
import { NativeBanner, VignetteBanner } from '../components/AdSlots';

const SITE = 'https://www.quicktoolify.com';

export const metadata: Metadata = {
  title: 'QuickToolify   -   211+ Free Online Tools | AI, PDF, Image | No Signup',
  description:
    '211+ free online tools: AI image generator, PDF to Word, background remover, image compressor, merge PDF & more. No signup, no watermark, 100% free forever. Instant results.',
  alternates: { canonical: SITE },
  keywords: [
    'free online tools', 'ai image generator free', 'pdf to word converter free',
    'background remover free', 'image compressor online', 'merge pdf free',
    'free tools no signup', 'online tools free', 'pdf compressor free', 'quicktoolify'
  ],
  openGraph: {
    title: 'QuickToolify   -   211+ Free Online Tools | AI, PDF, Image',
    description:
      '211+ free online tools: AI image generator, PDF to Word, background remover, image compressor & more. No signup, no watermark, 100% free.',
    url: SITE,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify   –   211+ Free AI-Powered Online Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QuickToolify   -   211+ Free Online Tools | AI, PDF, Image',
    description: '211+ free online tools for images, PDFs, SEO, developers & more. No signup, no watermark.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
};

// Homepage-specific schema   –   ItemList of top tools
const toolsListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '211+ Free AI-Powered Online Tools   –   QuickToolify',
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
    { '@type': 'ListItem', position: 8, name: 'AI Image Upscaler', url: `${SITE}/tools/ai-image-upscaler`, description: 'Upscale images with AI   –   4x resolution enhancement free.' },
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
        {/* ── Single sticky skyscraper component   –   no duplicates ── */}
        <StickySkyscraper />

        {/* 1. Hero */}
        <Hero />

        {/* After Hero   –   Vignette Banner (Best CPM) */}
        <VignetteBanner label="after-hero" />

        {/* 2. Sections (comparison, how it works, why, all-in-one) */}
        <Sections />

        {/* Between Sections   –   Native Banner */}
        <NativeBanner label="mid-1" />

        {/* 3. Sections2 (pricing, categories, what can you do, faq, cta) */}
        <Sections2 />

        {/* Bottom   –   Vignette Banner (Best CPM) */}
        <VignetteBanner label="bottom" />
      </main>
    </>
  );
}
