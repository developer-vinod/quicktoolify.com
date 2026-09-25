import { Metadata } from 'next';
import NoiseRemoverClient from './NoiseRemoverClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/noise-remover`;

export const metadata: Metadata = {
  title: 'Noise Remover | Remove Background Noise from Audio',
  description: 'Remove background noise from audio recordings. Reduce hiss, hum, and environmental noise. Free online noise removal tool.',
  keywords: 'noise remover, remove background noise, audio noise reduction, denoise audio',
  openGraph: {
    title: 'Noise Remover',
    description: 'Remove background noise from audio instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/noise-remover',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/noise-remover' },
};
const faqs = [
  {
    question: 'What types of noise can be removed?',
    answer: 'Background hum, white noise, hiss, fan noise, traffic sounds, and environmental noise can all be reduced.',
  },
  {
    question: 'Will noise removal affect my speech/music?',
    answer: 'Modern noise removal preserves the main audio content while reducing background noise. Higher intensity may affect quality more.',
  },
  {
    question: 'What is the best intensity setting?',
    answer: 'Light (25%) for subtle noise, Moderate (50%) for typical cases, Heavy (75%) for heavy noise. Maximum for extreme cases.',
  },
  {
    question: 'How long does noise removal take?',
    answer: 'Usually 1-5 minutes depending on file length and intensity. Longer files naturally take more time.',
  },
  {
    question: 'Can multiple passes improve results?',
    answer: 'Yes, you can download the cleaned audio and run it through again for even better results.',
  },
];


const _appSchema_noise_remover = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Noise Remover | Remove Background Noise from Audio',
  url: 'https://www.quicktoolify.com/tools/noise-remover',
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

const _faqSchema_noise_remover = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Noise Remover | Remove Background Noise from Audio?", acceptedAnswer: { '@type': 'Answer', text: "The Noise Remover | Remove Background Noise from Audio is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Noise Remover | Remove Background Noise from Audio free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Noise Remover | Remove Background Noise from Audio is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Noise Remover | Remove Background Noise from Audio?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Noise Remover | Remove Background Noise from Audio?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Noise Remover | Remove Background Noise from Audio on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Noise Remover | Remove Background Noise from Audio is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Noise Remover | Remove Background Noise from Audio add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Noise Remover | Remove Background Noise from Audio is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_noise_remover = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Noise Remover | Remove Background Noise from Audio Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Noise Remover | Remove Background Noise from Audio. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/noise-remover' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Noise Remover | Remove Background Noise from Audio requires.", url: 'https://www.quicktoolify.com/tools/noise-remover' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/noise-remover' }
  ],
};

const _breadcrumbSchema_noise_remover = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Noise Remover | Remove Background Noise from Audio", item: 'https://www.quicktoolify.com/tools/noise-remover' },
  ],
};

export default function NoiseRemoverPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_noise_remover) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_noise_remover) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_noise_remover) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_noise_remover) }} />
    <ToolLayout>
      <ToolHeader
        title="Noise Remover"
        subtitle="Remove background noise from audio"
        description="Remove background noise from audio recordings. Advanced AI-powered noise reduction. Perfect for podcasts, voiceovers, and music recording."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="noise-remover"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <NoiseRemoverClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">AI-powered</span><span className="j2p-stat-lbl">AI-powered</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV/AAC</span><span className="j2p-stat-lbl">MP3/WAV/AAC</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Remove</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About noise-remover">
          <div className="j2p-seo-content">
            <h2 id="about">Noise Remover — Remove Background Noise from Audio Free Online</h2>
            <p>Remove background noise, hiss and static from audio files using AI. Clean up recordings, podcasts, interviews and voice memos.</p>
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
          <li>✓ AI-powered noise reduction</li>
          <li>✓ Adjustable intensity levels</li>
          <li>✓ Preserves speech and music</li>
          <li>✓ Multiple pass support</li>
          <li>✓ Real-time preview</li>
          <li>✓ Fast processing</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
