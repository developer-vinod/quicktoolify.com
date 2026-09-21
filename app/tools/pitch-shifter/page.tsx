import { Metadata } from 'next';
import PitchShifterClient from './PitchShifterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/pitch-shifter`;

export const metadata: Metadata = {
  title: 'Pitch Shifter | Change Audio Pitch Online',
  description: 'Change audio pitch instantly. Shift music pitch up or down by semitones. Perfect for singing practice and music editing.',
  keywords: 'pitch shifter, change pitch, pitch changer, audio pitch, music pitch',
  openGraph: {
    title: 'Pitch Shifter',
    description: 'Change audio pitch instantly without speed change',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/pitch-shifter',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/pitch-shifter' },
};
const faqs = [
  {
    question: 'What is a semitone?',
    answer: 'A semitone is 1/12 of an octave. 1 octave = 12 semitones. 1 octave = 2x frequency increase.',
  },
  {
    question: 'How much can I shift the pitch?',
    answer: 'You can shift pitch from -12 semitones (1 octave down) to +12 semitones (1 octave up).',
  },
  {
    question: 'Will pitch shifting change the speed?',
    answer: 'No, pitch shifting only changes frequency, not speed. The tempo and duration stay the same.',
  },
  {
    question: 'What formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, WebM and other common audio formats are supported.',
  },
  {
    question: 'Common pitch shifts for singing?',
    answer: '+2 to +5 semitones for higher female key, -2 to -5 semitones for lower male key.',
  },
];


const _appSchema_pitch_shifter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Pitch Shifter',
  url: 'https://www.quicktoolify.com/tools/pitch-shifter',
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

const _faqSchema_pitch_shifter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Pitch Shifter?", acceptedAnswer: { '@type': 'Answer', text: "The Pitch Shifter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Pitch Shifter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Pitch Shifter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Pitch Shifter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Pitch Shifter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Pitch Shifter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Pitch Shifter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Pitch Shifter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Pitch Shifter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_pitch_shifter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Pitch Shifter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Pitch Shifter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/pitch-shifter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Pitch Shifter requires.", url: 'https://www.quicktoolify.com/tools/pitch-shifter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/pitch-shifter' }
  ],
};

const _breadcrumbSchema_pitch_shifter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Pitch Shifter", item: 'https://www.quicktoolify.com/tools/pitch-shifter' },
  ],
};

export default function PitchShifterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_pitch_shifter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_pitch_shifter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_pitch_shifter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_pitch_shifter) }} />
    <ToolLayout>
      <ToolHeader
        title="Pitch Shifter"
        subtitle="Change audio pitch instantly"
        description="Change audio pitch instantly without affecting speed. Shift music pitch up or down by semitones. Perfect for singing practice and music editing."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="pitch-shifter"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <PitchShifterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Shift pitch up to 1 octave</li>
          <li>✓ Preserve original speed</li>
          <li>✓ Maintain audio quality</li>
          <li>✓ Real-time preview</li>
          <li>✓ Multiple format support</li>
          <li>✓ Instant download</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
