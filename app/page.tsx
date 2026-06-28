import type { Metadata } from 'next'
import Hero from '../components/Hero'
import Sections from '../components/Sections'
import Sections2 from '../components/Sections2'
import { NativeBanner, VignetteBanner } from '../components/AdSlots';

const SITE = 'https://www.quicktoolify.com';

export const metadata: Metadata = {
  title: '240+ Free Online Tools | AI, PDF, Image, SEO, Developer Tools | QuickToolify - No Signup',
  description:
    '✅ QuickToolify: 240+ FREE Online Tools! AI Writing, PDF Converter, Image Compressor, Background Remover, SEO Tools, Developer Tools & more. No signup, no watermark, 100% free forever!',
  alternates: { canonical: SITE },
  keywords: [
    'free online tools', 'online tools free', 'free ai tools', 'free pdf tools',
    'free image tools', 'image compressor online', 'background remover free',
    'pdf to word converter free', 'pdf compressor free', 'merge pdf online free',
    'free seo tools', 'developer tools online', 'free tools no signup',
    'quicktoolify', 'online tools', 'free online tools no signup',
    'ai tools free', 'free pdf converter', 'image resizer online free',
    'json formatter', 'word counter', 'qr code generator', 'video to mp3',
    'grammar checker', 'file converter', 'text tools', 'calculator tools',
    'best free online tools', 'online tools for free'
  ],
  openGraph: {
    title: '240+ Free Online Tools | AI, PDF, Image, SEO, Developer | QuickToolify',
    description:
      '240+ FREE Online Tools at QuickToolify! AI writing, PDF converter, image compressor, background remover, SEO tools & more. No signup, no watermark, instant results!',
    url: SITE,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify - 240+ Free Online Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '240+ Free Online Tools | AI, PDF, Image, SEO, Developer | QuickToolify',
    description: '240+ FREE Online Tools: AI writing, PDF converter, image compressor, background remover, SEO tools & more. No signup required!',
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
  numberOfItems: 200,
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
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What is QuickToolify?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'QuickToolify is an all-in-one collection of free online tools for AI writing, PDFs, images, SEO, developers, text, converters, files, audio and video.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are QuickToolify tools free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. QuickToolify tools are free to use and do not require signup for core workflows.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which QuickToolify tools should I start with?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Popular starting points include Image Compressor, Background Remover, PDF Compressor, Merge PDF, Word Counter, JSON Formatter and Resume Builder.',
      },
    },
  ],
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
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* After Hero   –   Native Banner (Above the Fold - Prime Spot!) */}
        <NativeBanner label="after-hero-native" />
        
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
