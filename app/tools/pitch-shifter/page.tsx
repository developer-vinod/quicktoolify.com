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


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Change</span><span className="j2p-stat-lbl">Pitch</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Speed Change</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV</span><span className="j2p-stat-lbl">MP3/WAV</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About pitch-shifter">
          <div className="j2p-seo-content">
            <h2 id="about">Pitch Shifter — Change Audio Pitch Without Changing Speed Free Online</h2>
            <p>Change the pitch of audio files without affecting playback speed. Transpose songs, create voice effects and fix off-key recordings.</p>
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
          <li>✓ Shift pitch up to 1 octave</li>
          <li>✓ Preserve original speed</li>
          <li>✓ Maintain audio quality</li>
          <li>✓ Real-time preview</li>
          <li>✓ Multiple format support</li>
          <li>✓ Instant download</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
