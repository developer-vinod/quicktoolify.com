import { Metadata } from 'next';
import PodcastEditorClient from './PodcastEditorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/podcast-editor`;

export const metadata: Metadata = {
  title: 'Podcast Editor | Edit & Merge Podcast Audio',
  description: 'Edit and merge multiple audio tracks for podcasts. Add fade in/out effects, adjust volume. Free online podcast editor.',
  keywords: 'podcast editor, edit podcast, merge audio, podcast editing, audio mixing',
  openGraph: {
    title: 'Podcast Editor',
    description: 'Edit and merge podcast audio tracks instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/podcast-editor',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/podcast-editor' },
};
const faqs = [
  {
    question: 'Can I merge multiple audio tracks?',
    answer: 'Yes, add multiple audio files and they will be combined in order. Perfect for podcast episodes with multiple sections.',
  },
  {
    question: 'What editing features are available?',
    answer: 'Fade in/out transitions, volume adjustment, and track ordering. More features can be added as needed.',
  },
  {
    question: 'How do I add intro music?',
    answer: 'Add your intro music as the first track, then add the main podcast audio. They will be merged together.',
  },
  {
    question: 'Can I remove parts of tracks?',
    answer: 'Use the MP3 Cutter tool to trim individual tracks first, then add them to the podcast editor.',
  },
  {
    question: 'What output format?',
    answer: 'The final podcast is exported as MP3, which is the most compatible format for podcast platforms.',
  },
];


const _appSchema_podcast_editor = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Podcast Editor | Edit & Merge Podcast Audio',
  url: 'https://www.quicktoolify.com/tools/podcast-editor',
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

const _faqSchema_podcast_editor = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Podcast Editor | Edit & Merge Podcast Audio?", acceptedAnswer: { '@type': 'Answer', text: "The Podcast Editor | Edit & Merge Podcast Audio is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Podcast Editor | Edit & Merge Podcast Audio free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Podcast Editor | Edit & Merge Podcast Audio is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Podcast Editor | Edit & Merge Podcast Audio?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Podcast Editor | Edit & Merge Podcast Audio?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Podcast Editor | Edit & Merge Podcast Audio on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Podcast Editor | Edit & Merge Podcast Audio is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Podcast Editor | Edit & Merge Podcast Audio add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Podcast Editor | Edit & Merge Podcast Audio is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_podcast_editor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Podcast Editor | Edit & Merge Podcast Audio Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Podcast Editor | Edit & Merge Podcast Audio. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/podcast-editor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Podcast Editor | Edit & Merge Podcast Audio requires.", url: 'https://www.quicktoolify.com/tools/podcast-editor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/podcast-editor' }
  ],
};

const _breadcrumbSchema_podcast_editor = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Podcast Editor | Edit & Merge Podcast Audio", item: 'https://www.quicktoolify.com/tools/podcast-editor' },
  ],
};

export default function PodcastEditorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_podcast_editor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_podcast_editor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_podcast_editor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_podcast_editor) }} />
    <ToolLayout>
      <ToolHeader
        title="Podcast Editor"
        subtitle="Edit and merge podcast audio tracks"
        description="Edit and merge podcast audio tracks. Add effects, adjust volume, combine segments. Perfect for podcast production and audio editing."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="podcast-editor"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <PodcastEditorClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Merge multiple tracks</li>
          <li>✓ Fade in/out effects</li>
          <li>✓ Volume adjustment</li>
          <li>✓ Track ordering</li>
          <li>✓ Real-time preview</li>
          <li>✓ Export to MP3</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
    </>

  );
}
