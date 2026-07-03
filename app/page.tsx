import type { Metadata } from 'next'
import Hero from '../components/Hero'
import Sections from '../components/Sections'
import Sections2 from '../components/Sections2'
import { VignetteBanner, InPagePushAd } from '../components/AdSlots';
import { SmartNativeBanner } from '../components/SmartAdSlots';

const SITE = 'https://www.quicktoolify.com';

export const metadata: Metadata = {
  title: '240+ Free Online Tools - AI, PDF, Image, SEO, Developer | QuickToolify - No Signup',
  description:
    '✅ QuickToolify: 240+ FREE Online Tools! AI Writing, PDF Converter, Image Compressor, Background Remover, SEO Tools, Developer Tools & more. No signup, no watermark, 100% free forever. Trusted by users in USA, UK, Canada, Australia!',
  alternates: { canonical: SITE },
  keywords: [
    'free online tools', 'online tools free', 'free ai tools', 'free pdf tools',
    'free image tools', 'image compressor online', 'background remover free',
    'pdf to word converter free', 'pdf compressor free', 'merge pdf online free',
    'free seo tools', 'developer tools online', 'free tools no signup',
    'quicktoolify', 'quicktoolify tools', 'quicktoolify ai', 'quicktoolify pdf',
    'online tools', 'free online tools no signup', 'ai tools free',
    'free pdf converter', 'image resizer online free', 'json formatter',
    'word counter', 'qr code generator', 'video to mp3', 'grammar checker',
    'file converter', 'text tools', 'calculator tools', 'best free online tools',
    'online tools for free', 'free tools usa', 'free tools uk', 'free tools canada',
    'free tools australia', 'no signup tools', 'no watermark tools'
  ],
  openGraph: {
    title: '240+ Free Online Tools - AI, PDF, Image, SEO, Developer | QuickToolify',
    description:
      '✅ 240+ FREE Online Tools at QuickToolify! AI writing, PDF converter, image compressor, background remover, SEO tools & more. No signup, no watermark, instant results! Trusted globally.',
    url: SITE,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify - 240+ Free Online Tools' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '240+ Free Online Tools - AI, PDF, Image, SEO, Developer | QuickToolify',
    description: '✅ 240+ FREE Online Tools: AI writing, PDF converter, image compressor, background remover, SEO tools & more. No signup, no watermark!',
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
      name: 'Is QuickToolify really free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! QuickToolify is 100% free forever. No hidden charges, no premium plans, no credit card required. Every single tool is free forever — always.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need to create an account?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No account needed. Just open any tool and start using it instantly. No sign-up, no login required.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you store my data or files?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Never. All files are processed in your browser or deleted immediately after use. We never store your data or files on our servers.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are the tools safe to use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely. All tools are secure, private, and safe. Your data is never shared with third parties. Perfect for users in USA, UK, Canada, and Australia.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I use QuickToolify on mobile?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! QuickToolify is fully responsive and works perfectly on all devices — mobile, tablet, and desktop. Access tools from anywhere in the world.',
      },
    },
    {
      '@type': 'Question',
      name: 'How fast will I get my results?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Results are instant. Most tools deliver output in under 5 seconds, powered by AI for accuracy and speed.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you add watermarks to output files?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No! All tools provide watermark-free outputs. Your files remain clean and professional.',
      },
    },
    {
      '@type': 'Question',
      name: 'What tools does QuickToolify offer?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'QuickToolify offers 240+ free tools including AI writer, image compressor, PDF converter, background remover, SEO tools, developer tools, text tools, and many more.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is QuickToolify available worldwide?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! QuickToolify is available globally. Users from USA, UK, Canada, Australia, and all other countries can access all tools for free.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I use QuickToolify for commercial purposes?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! All tools are free for both personal and commercial use. No restrictions on how you use your results.',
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

        {/* After Hero   –   Native Banner 1 */}
        <SmartNativeBanner label="after-hero-native" />
        
        {/* After Hero   –   Vignette Banner 1 */}
        <VignetteBanner label="after-hero" />

        {/* Native Banner 2 */}
        <SmartNativeBanner label="native-2" />

        {/* In-Page Push Ad */}
        <div style={{margin: '1rem 0'}}><InPagePushAd /></div>

        {/* 2. Sections (comparison, how it works, why, all-in-one) */}
        <Sections />

        {/* Native Banner 3 */}
        <SmartNativeBanner label="native-3" />

        {/* Between Sections   –   Native Banner 4 */}
        <SmartNativeBanner label="mid-1" />

        {/* Vignette Banner 2 */}
        <VignetteBanner label="mid-vignette" />

        {/* Native Banner 4 */}
        <SmartNativeBanner label="native-4" />

        {/* 3. Sections2 (pricing, categories, what can you do, faq, cta) */}
        <Sections2 />

        {/* Native Banner 5 */}
        <SmartNativeBanner label="native-5" />

        {/* Native Banner 6 */}
        <SmartNativeBanner label="native-6" />

        {/* Bottom   –   Vignette Banner 3 */}
        <VignetteBanner label="bottom" />

        {/* Native Banner 7 (Bottom of Page) */}
        <SmartNativeBanner label="native-bottom" />
      </main>
    </>
  );
}
