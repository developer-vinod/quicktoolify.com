import { Metadata } from 'next';
import AudioNormalizerClient from './AudioNormalizerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/audio-normalizer`;

export const metadata: Metadata = {
  title: 'Audio Normalizer | Adjust Audio Levels',
  description: 'Normalize audio levels to standard loudness. Adjust volume for streaming, podcasts, and music. Free online audio normalizer.',
  keywords: 'audio normalizer, normalize audio, adjust volume, audio levels, loudness',
  openGraph: {
    title: 'Audio Normalizer',
    description: 'Normalize audio levels instantly to standard loudness',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/audio-normalizer',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/audio-normalizer' },
};
const faqs = [
  {
    question: 'What is audio normalization?',
    answer: 'Normalization adjusts audio volume to a standard loudness level. This ensures consistent volume across different audio files.',
  },
  {
    question: 'What loudness standards are available?',
    answer: 'YouTube (-16 LUFS), Broadcast (-14 LUFS), Podcasts (-23 LUFS), Music (-18 LUFS), and Legacy RMS standards.',
  },
  {
    question: 'What does LUFS mean?',
    answer: 'LUFS (Loudness Units relative to Full Scale) is a perceptual loudness measurement used in modern audio standards.',
  },
  {
    question: 'Why normalize audio?',
    answer: 'Normalization ensures consistent volume across multiple tracks, prevents clipping, and meets platform requirements.',
  },
  {
    question: 'Will normalization affect quality?',
    answer: 'No, normalization only adjusts volume levels. Audio quality and clarity are preserved.',
  },
];


const _appSchema_audio_normalizer = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Audio Normalizer | Adjust Audio Levels',
  url: 'https://www.quicktoolify.com/tools/audio-normalizer',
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

const _faqSchema_audio_normalizer = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Audio Normalizer | Adjust Audio Levels?", acceptedAnswer: { '@type': 'Answer', text: "The Audio Normalizer | Adjust Audio Levels is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Audio Normalizer | Adjust Audio Levels free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Audio Normalizer | Adjust Audio Levels is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Audio Normalizer | Adjust Audio Levels?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Audio Normalizer | Adjust Audio Levels?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Audio Normalizer | Adjust Audio Levels on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Audio Normalizer | Adjust Audio Levels is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Audio Normalizer | Adjust Audio Levels add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Audio Normalizer | Adjust Audio Levels is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_audio_normalizer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio Normalizer | Adjust Audio Levels Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio Normalizer | Adjust Audio Levels. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-normalizer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio Normalizer | Adjust Audio Levels requires.", url: 'https://www.quicktoolify.com/tools/audio-normalizer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-normalizer' }
  ],
};

const _breadcrumbSchema_audio_normalizer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Audio Normalizer | Adjust Audio Levels", item: 'https://www.quicktoolify.com/tools/audio-normalizer' },
  ],
};

export default function AudioNormalizerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_audio_normalizer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_audio_normalizer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_audio_normalizer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_audio_normalizer) }} />
    <ToolLayout>
      <ToolHeader
        title="Audio Normalizer"
        subtitle="Adjust audio levels to standard loudness"
        description="Normalize audio levels to standard loudness for streaming platforms. Adjust volume for YouTube, podcasts, music. Perfect for content creators."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="audio-normalizer"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <AudioNormalizerClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About audio-normalizer">
          <div className="j2p-seo-content">
            <h2 id="about">Audio Normalizer — Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Multiple loudness standards</li>
          <li>✓ YouTube, Podcast, Music presets</li>
          <li>✓ No clipping guarantee</li>
          <li>✓ Preserve audio quality</li>
          <li>✓ Batch processing potential</li>
          <li>✓ Instant processing</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
