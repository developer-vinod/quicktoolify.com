import { Metadata } from 'next';
import MP4ConverterClient from './MP4ConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/mp4-converter`;

export const metadata: Metadata = {
  title: 'MP4 Converter | Convert Video Formats Online',
  description: 'Convert between MP4, WebM, MOV, AVI, MKV, and FLV formats. Fast video format conversion online. Free MP4 converter tool.',
  keywords: 'mp4 converter, video format converter, convert video, format conversion',
  openGraph: {
    title: 'MP4 Converter',
    description: 'Convert videos between multiple formats instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/mp4-converter',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/mp4-converter' },
};
const faqs = [
  {
    question: 'What formats can I convert?',
    answer: 'You can convert between MP4, WebM, MOV, AVI, MKV, and FLV. All combinations are supported.',
  },
  {
    question: 'Does conversion affect video quality?',
    answer: 'Conversion maintains video quality as much as possible. Some formats may compress slightly depending on codec used.',
  },
  {
    question: 'What about audio tracks?',
    answer: 'Audio tracks are preserved during conversion. If the source has multiple audio tracks, they are maintained in the output.',
  },
  {
    question: 'How long does conversion take?',
    answer: 'Time depends on video length and file size. Usually 2-10 minutes. Larger files take proportionally longer.',
  },
  {
    question: 'Can I convert subtitles?',
    answer: 'Yes, if the video contains embedded subtitles, they are preserved during format conversion.',
  },
];


const _appSchema_mp4_converter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MP4 Converter',
  url: 'https://www.quicktoolify.com/tools/mp4-converter',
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

const _faqSchema_mp4_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the MP4 Converter?", acceptedAnswer: { '@type': 'Answer', text: "The MP4 Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the MP4 Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The MP4 Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the MP4 Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the MP4 Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the MP4 Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The MP4 Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the MP4 Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the MP4 Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_mp4_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use MP4 Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the MP4 Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/mp4-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the MP4 Converter requires.", url: 'https://www.quicktoolify.com/tools/mp4-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/mp4-converter' }
  ],
};

const _breadcrumbSchema_mp4_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "MP4 Converter", item: 'https://www.quicktoolify.com/tools/mp4-converter' },
  ],
};

export default function MP4ConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_mp4_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_mp4_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_mp4_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_mp4_converter) }} />
    <ToolLayout>
      <ToolHeader
        title="MP4 Converter"
        subtitle="Video format conversion"
        description="Convert video between multiple formats including MP4, WebM, MOV, AVI, MKV, and FLV. Instant format conversion online."
      />
        <SimpleAdSlots position="top" />
      <MP4ConverterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Support for 6+ video formats</li>
          <li>✓ High-quality conversion</li>
          <li>✓ Preserves audio and subtitles</li>
          <li>✓ Batch processing capable</li>
          <li>✓ Fast conversion</li>
          <li>✓ No quality loss</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
