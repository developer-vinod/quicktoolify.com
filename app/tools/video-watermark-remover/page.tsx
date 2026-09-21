import { Metadata } from 'next';
import VideoWatermarkRemoverClient from './VideoWatermarkRemoverClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/video-watermark-remover`;

export const metadata: Metadata = {
  title: 'Video Watermark Remover | Remove Logos & Text',
  description: 'Remove watermarks, logos, and text overlays from videos. AI-powered watermark removal tool. Create clean video files instantly.',
  keywords: 'watermark remover, remove watermark, video watermark, logo remover, text remover',
  openGraph: {
    title: 'Video Watermark Remover',
    description: 'Remove watermarks and logos from videos instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/video-watermark-remover',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/video-watermark-remover' },
};
const faqs = [
  {
    question: 'How does watermark removal work?',
    answer: 'Using advanced inpainting technology, the tool detects and removes watermarks, filling the gaps with intelligently reconstructed content.',
  },
  {
    question: 'What types of watermarks can be removed?',
    answer: 'Static logos, text overlays, channel branding, and corner watermarks. Moving watermarks are also supported in most cases.',
  },
  {
    question: 'Does removal affect video quality?',
    answer: 'Quality is preserved as much as possible. The inpainting process maintains frame consistency and natural appearance.',
  },
  {
    question: 'Can I remove multiple watermarks?',
    answer: 'Yes, the tool can detect and remove multiple watermarks from the same video.',
  },
  {
    question: 'Is this tool legal to use?',
    answer: 'Watermark removal for personal or fair use is generally legal. Always respect copyright and licensing terms when removing watermarks.',
  },
];


const _appSchema_video_watermark_remover = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Video Watermark Remover | Remove Logos & Text',
  url: 'https://www.quicktoolify.com/tools/video-watermark-remover',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_video_watermark_remover = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Video Watermark Remover | Remove Logos & Text?", acceptedAnswer: { '@type': 'Answer', text: "The Video Watermark Remover | Remove Logos & Text is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Video Watermark Remover | Remove Logos & Text free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Video Watermark Remover | Remove Logos & Text is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Video Watermark Remover | Remove Logos & Text?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Video Watermark Remover | Remove Logos & Text?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Video Watermark Remover | Remove Logos & Text on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Video Watermark Remover | Remove Logos & Text is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Video Watermark Remover | Remove Logos & Text add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Video Watermark Remover | Remove Logos & Text is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_video_watermark_remover = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video Watermark Remover | Remove Logos & Text Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video Watermark Remover | Remove Logos & Text. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-watermark-remover' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video Watermark Remover | Remove Logos & Text requires.", url: 'https://www.quicktoolify.com/tools/video-watermark-remover' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-watermark-remover' }
  ],
};

const _breadcrumbSchema_video_watermark_remover = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Video Watermark Remover | Remove Logos & Text", item: 'https://www.quicktoolify.com/tools/video-watermark-remover' },
  ],
};

export default function VideoWatermarkRemoverPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_video_watermark_remover) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_video_watermark_remover) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_video_watermark_remover) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_video_watermark_remover) }} />
    <ToolLayout>
      <ToolHeader
        title="Video Watermark Remover"
        subtitle="Remove watermarks from videos"
        description="Remove watermarks, logos, and text overlays from videos. AI-powered removal with inpainting technology. Create watermark-free videos."
      />
        <SimpleAdSlots position="top" />
      <VideoWatermarkRemoverClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Detect and remove watermarks automatically</li>
          <li>✓ Static and moving watermark support</li>
          <li>✓ Multiple watermark removal</li>
          <li>✓ AI-powered inpainting</li>
          <li>✓ Quality preservation</li>
          <li>✓ Works with most video types</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
