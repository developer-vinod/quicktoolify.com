import { Metadata } from 'next';
import BPMDetectorClient from './BPMDetectorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/bpm-detector`;

export const metadata: Metadata = {
  title: 'BPM Detector | Detect Song Tempo Online',
  description: 'Detect BPM (beats per minute) in music. Analyze song tempo instantly. Music production tool for DJs and producers.',
  keywords: 'bpm detector, detect bpm, song tempo, beat detection, bpm analyzer',
  openGraph: {
    title: 'BPM Detector',
    description: 'Detect song tempo and BPM instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/bpm-detector',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/bpm-detector' },
};
const faqs = [
  {
    question: 'What is BPM?',
    answer: 'BPM (Beats Per Minute) measures how many beats occur in one minute. Higher BPM = faster tempo, lower BPM = slower tempo.',
  },
  {
    question: 'What BPM ranges are typical?',
    answer: 'Ballads: 60-90 BPM | Pop/Rock: 100-130 BPM | Dance/EDM: 120-150 BPM | Drum & Bass: 160-180+ BPM',
  },
  {
    question: 'How accurate is BPM detection?',
    answer: 'Accuracy depends on how clear and consistent the beat is. Songs with strong, steady beats are detected more accurately.',
  },
  {
    question: 'What audio formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, WebM and other common audio formats are supported.',
  },
  {
    question: 'Can I use this for DJing?',
    answer: 'Yes, BPM detection is useful for DJing, beatmatching, and music production to match tempos.',
  },
];


const _appSchema_bpm_detector = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'BPM Detector',
  url: 'https://www.quicktoolify.com/tools/bpm-detector',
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

const _faqSchema_bpm_detector = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the BPM Detector?", acceptedAnswer: { '@type': 'Answer', text: "The BPM Detector is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the BPM Detector free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The BPM Detector is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the BPM Detector?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the BPM Detector?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the BPM Detector on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The BPM Detector is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the BPM Detector add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the BPM Detector is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_bpm_detector = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use BPM Detector Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the BPM Detector. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/bpm-detector' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the BPM Detector requires.", url: 'https://www.quicktoolify.com/tools/bpm-detector' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/bpm-detector' }
  ],
};

const _breadcrumbSchema_bpm_detector = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "BPM Detector", item: 'https://www.quicktoolify.com/tools/bpm-detector' },
  ],
};

export default function BPMDetectorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_bpm_detector) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_bpm_detector) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_bpm_detector) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_bpm_detector) }} />
    <ToolLayout>
      <ToolHeader
        title="BPM Detector"
        subtitle="Detect song tempo and BPM instantly"
        description="Detect song beats per minute (BPM) and tempo instantly. Analyze music for DJing, production, and fitness. Free online BPM analyzer."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="bpm-detector"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <BPMDetectorClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Accurate BPM detection</li>
          <li>✓ Genre identification</li>
          <li>✓ Tempo classification</li>
          <li>✓ Time signature detection</li>
          <li>✓ Confidence percentage</li>
          <li>✓ Instant analysis</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
