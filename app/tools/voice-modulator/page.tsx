import { Metadata } from 'next';
import VoiceModulatorClient from './VoiceModulatorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/voice-modulator`;

export const metadata: Metadata = {
  title: 'Voice Modulator | Change Voice Pitch & Speed',
  description: 'Modulate and transform your voice with pitch and speed controls. Change voice type, adjust pitch, and modify speed. Free online voice modulator tool.',
  keywords: 'voice modulator, pitch shifter, voice changer, speed control, audio modification',
  openGraph: {
    title: 'Voice Modulator',
    description: 'Transform your voice instantly with pitch and speed controls',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/voice-modulator',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/voice-modulator' },
};
const faqs = [
  {
    question: 'What voice types are available?',
    answer: 'You can choose from deep, high, robotic, female, and male voice types.',
  },
  {
    question: 'How does pitch adjustment work?',
    answer: 'Pitch can be adjusted from -12 to +12 semitones. Negative values lower the pitch, positive values raise it.',
  },
  {
    question: 'Can I speed up or slow down the audio?',
    answer: 'Yes, you can adjust speed from 0.5x to 2x the original speed.',
  },
  {
    question: 'What formats are supported?',
    answer: 'Most audio formats are supported including MP3, WAV, OGG, M4A, and FLAC.',
  },
  {
    question: 'Will voice modulation affect audio quality?',
    answer: 'The audio quality is preserved during modulation. Only the voice characteristics are changed.',
  },
];


const _appSchema_voice_modulator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Voice Modulator | Change Voice Pitch & Speed',
  url: 'https://www.quicktoolify.com/tools/voice-modulator',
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

const _faqSchema_voice_modulator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Voice Modulator | Change Voice Pitch & Speed?", acceptedAnswer: { '@type': 'Answer', text: "The Voice Modulator | Change Voice Pitch & Speed is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Voice Modulator | Change Voice Pitch & Speed free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Voice Modulator | Change Voice Pitch & Speed is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Voice Modulator | Change Voice Pitch & Speed?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Voice Modulator | Change Voice Pitch & Speed?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Voice Modulator | Change Voice Pitch & Speed on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Voice Modulator | Change Voice Pitch & Speed is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Voice Modulator | Change Voice Pitch & Speed add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Voice Modulator | Change Voice Pitch & Speed is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_voice_modulator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Voice Modulator | Change Voice Pitch & Speed Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Voice Modulator | Change Voice Pitch & Speed. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/voice-modulator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Voice Modulator | Change Voice Pitch & Speed requires.", url: 'https://www.quicktoolify.com/tools/voice-modulator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/voice-modulator' }
  ],
};

const _breadcrumbSchema_voice_modulator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Voice Modulator | Change Voice Pitch & Speed", item: 'https://www.quicktoolify.com/tools/voice-modulator' },
  ],
};

export default function VoiceModulatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_voice_modulator) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_voice_modulator) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_voice_modulator) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_voice_modulator) }} />
    <ToolLayout>
      <ToolHeader
        title="Voice Modulator"
        subtitle="Transform and change your voice"
        description="Modulate your voice by adjusting pitch, speed, and voice type. Perfect for content creators, voiceover artists, and audio enthusiasts."
        category="Audio Tools"
        categorySlug="audio-tools"
      />
        <SimpleAdSlots position="top" />
      <VoiceModulatorClient />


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

        <section className="j2p-seo-section" aria-label="About voice-modulator">
          <div className="j2p-seo-content">
            <h2 id="about">Voice Modulator — Free Online Tool</h2>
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
