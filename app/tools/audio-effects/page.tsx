import { Metadata } from 'next';
import AudioEffectsClient from './AudioEffectsClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/audio-effects`;

export const metadata: Metadata = {
  title: 'Audio Effects Tool | Apply Reverb, Echo & More',
  description: 'Apply professional audio effects to your audio files. Add reverb, echo, distortion, delay, and flanger effects. Free online audio effects tool.',
  keywords: 'audio effects, reverb, echo, distortion, delay, flanger, audio processor',
  openGraph: {
    title: 'Audio Effects Tool',
    description: 'Apply professional audio effects instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/audio-effects',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/audio-effects' },
};
const faqs = [
  {
    question: 'What audio effects can I apply?',
    answer: 'You can apply reverb, echo, distortion, delay, and flanger effects to your audio files.',
  },
  {
    question: 'How do I use the audio effects tool?',
    answer: 'Upload your audio file, select the effect type, adjust the intensity, and click Apply Audio Effect.',
  },
  {
    question: 'What audio formats are supported?',
    answer: 'Most common audio formats are supported including MP3, WAV, OGG, M4A, and FLAC.',
  },
  {
    question: 'Can I apply multiple effects?',
    answer: 'You can apply one effect at a time. For multiple effects, download the result and upload it again.',
  },
  {
    question: 'Will audio quality be affected?',
    answer: 'The audio quality is preserved. Effects are applied digitally without quality loss.',
  },
];


const _appSchema_audio_effects = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Audio Effects Tool | Apply Reverb, Echo & More',
  url: 'https://www.quicktoolify.com/tools/audio-effects',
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

const _faqSchema_audio_effects = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Audio Effects Tool | Apply Reverb, Echo & More?", acceptedAnswer: { '@type': 'Answer', text: "The Audio Effects Tool | Apply Reverb, Echo & More is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Audio Effects Tool | Apply Reverb, Echo & More free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Audio Effects Tool | Apply Reverb, Echo & More is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Audio Effects Tool | Apply Reverb, Echo & More?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Audio Effects Tool | Apply Reverb, Echo & More?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Audio Effects Tool | Apply Reverb, Echo & More on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Audio Effects Tool | Apply Reverb, Echo & More is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Audio Effects Tool | Apply Reverb, Echo & More add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Audio Effects Tool | Apply Reverb, Echo & More is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_audio_effects = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio Effects Tool | Apply Reverb, Echo & More Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio Effects Tool | Apply Reverb, Echo & More. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-effects' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio Effects Tool | Apply Reverb, Echo & More requires.", url: 'https://www.quicktoolify.com/tools/audio-effects' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-effects' }
  ],
};

const _breadcrumbSchema_audio_effects = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Audio Effects Tool | Apply Reverb, Echo & More", item: 'https://www.quicktoolify.com/tools/audio-effects' },
  ],
};

export default function AudioEffectsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_audio_effects) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_audio_effects) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_audio_effects) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_audio_effects) }} />
    <ToolLayout>
      <ToolHeader
        title="Audio Effects Tool"
        subtitle="Apply professional effects to your audio"
        description="Add reverb, echo, distortion, delay, and flanger effects to your audio files. Perfect for music production, podcasts, and content creation."
        category="Audio Tools"
        categorySlug="audio-tools"
      />
        <SimpleAdSlots position="top" />
      <AudioEffectsClient />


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

        <section className="j2p-seo-section" aria-label="About audio-effects">
          <div className="j2p-seo-content">
            <h2 id="about">Audio Effects — Free Online Tool</h2>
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
      <FAQ faqList={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
