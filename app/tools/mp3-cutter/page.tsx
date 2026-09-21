import { Metadata } from 'next';
import MP3CutterClient from './MP3CutterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/mp3-cutter`;

export const metadata: Metadata = {
  title: 'MP3 Cutter | Trim Audio Segments Online',
  description: 'Cut and trim MP3 audio segments online. Extract specific parts from audio files. Free MP3 trimmer with instant preview.',
  keywords: 'mp3 cutter, trim audio, audio cutter, mp3 trimmer, trim mp3 online',
  openGraph: {
    title: 'MP3 Cutter',
    description: 'Trim and cut audio segments instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/mp3-cutter',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/mp3-cutter' },
};
const faqs = [
  {
    question: 'What audio formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, WebM and other common audio formats are supported.',
  },
  {
    question: 'How do I cut audio?',
    answer: 'Upload audio, set start and end times in seconds, then click "Cut Audio". The tool will extract that segment for you.',
  },
  {
    question: 'Can I preview before cutting?',
    answer: 'Yes, the audio player shows the full track. You can play and check which part you want to cut before processing.',
  },
  {
    question: 'Does cutting affect audio quality?',
    answer: 'No, the original audio quality is preserved. Cutting only extracts the desired segment without re-encoding.',
  },
  {
    question: 'What file size limits exist?',
    answer: 'Files up to 100MB are supported. Very large files may take longer to process.',
  },
];


const _appSchema_mp3_cutter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MP3 Cutter',
  url: 'https://www.quicktoolify.com/tools/mp3-cutter',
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

const _faqSchema_mp3_cutter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the MP3 Cutter?", acceptedAnswer: { '@type': 'Answer', text: "The MP3 Cutter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the MP3 Cutter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The MP3 Cutter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the MP3 Cutter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the MP3 Cutter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the MP3 Cutter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The MP3 Cutter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the MP3 Cutter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the MP3 Cutter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_mp3_cutter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use MP3 Cutter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the MP3 Cutter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/mp3-cutter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the MP3 Cutter requires.", url: 'https://www.quicktoolify.com/tools/mp3-cutter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/mp3-cutter' }
  ],
};

const _breadcrumbSchema_mp3_cutter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "MP3 Cutter", item: 'https://www.quicktoolify.com/tools/mp3-cutter' },
  ],
};

export default function MP3CutterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_mp3_cutter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_mp3_cutter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_mp3_cutter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_mp3_cutter) }} />
    <ToolLayout>
      <ToolHeader
        title="MP3 Cutter"
        subtitle="Trim and cut audio segments instantly"
        description="Trim and cut audio segments from MP3 and other audio files. Extract specific parts instantly. Perfect for ringtones, podcasts, and music editing."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="mp3-cutter"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <MP3CutterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Support for multiple audio formats</li>
          <li>✓ Precise time-based trimming</li>
          <li>✓ Real-time audio preview</li>
          <li>✓ No quality loss</li>
          <li>✓ Fast processing</li>
          <li>✓ Download instantly</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
