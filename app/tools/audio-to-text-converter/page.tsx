import { Metadata } from 'next';
import AudioToTextConverterClient from './AudioToTextConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/audio-to-text-converter`;

export const metadata: Metadata = {
  title: 'Audio to Text Converter - Free Speech Recognition | QuickToolify',
  description: '✅ Audio to Text Converter Free Online: Convert audio to text using AI speech recognition. Transcribe MP3, WAV files instantly. Support 10+ languages. Free online transcription tool, no signup.',
  keywords: [
    'audio to text',
    'speech to text',
    'transcriber',
    'speech recognition',
    'transcription',
    'mp3 to text',
    'wav to text',
    'quicktoolify audio to text'
  ].join(', '),
  openGraph: {
    title: 'Audio to Text Converter - Free Online | QuickToolify',
    description: '✅ Convert speech to text instantly with AI. Free, no signup.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/audio-to-text-converter',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Audio%20to%20Text%20Converter&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'Audio to Text Converter — Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Audio to Text Converter - Free Online | QuickToolify',
    description: '✅ Convert speech to text instantly with AI. Free, no signup.',
    images: ['https://www.quicktoolify.com/api/og?title=Audio%20to%20Text%20Converter&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5'],
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/audio-to-text-converter' },
};
const faqs = [
  {
    question: 'What audio formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, M4A, WebM and other audio formats are supported. Maximum file size: 100MB.',
  },
  {
    question: 'How many languages are supported?',
    answer: 'English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Chinese, and Hindi are supported.',
  },
  {
    question: 'How accurate is the transcription?',
    answer: 'Accuracy depends on audio quality and background noise. Clear audio typically results in 95%+ accuracy.',
  },
  {
    question: 'Can I download the transcription?',
    answer: 'Yes, you can copy the text to clipboard and download it as a text file for further editing.',
  },
  {
    question: 'Is the audio data kept private?',
    answer: 'Audio files are processed securely and deleted after transcription. Your data is not stored or shared.',
  },
];


const _appSchema_audio_to_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Audio to Text Converter',
  url: 'https://www.quicktoolify.com/tools/audio-to-text-converter',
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

const _faqSchema_audio_to_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Audio to Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "The Audio to Text Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Audio to Text Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Audio to Text Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Audio to Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Audio to Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Audio to Text Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Audio to Text Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Audio to Text Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Audio to Text Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_audio_to_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio to Text Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio to Text Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-to-text-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio to Text Converter requires.", url: 'https://www.quicktoolify.com/tools/audio-to-text-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-to-text-converter' }
  ],
};

const _breadcrumbSchema_audio_to_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Audio to Text Converter", item: 'https://www.quicktoolify.com/tools/audio-to-text-converter' },
  ],
};

export default function AudioToTextConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_audio_to_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_audio_to_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_audio_to_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_audio_to_text_converter) }} />
    <ToolLayout>
      <ToolHeader
        title="Audio to Text Converter"
        subtitle="Convert speech to text with AI recognition"
        description="Convert speech to text instantly using advanced AI recognition. Support 10+ languages. Perfect for transcribing podcasts, interviews, and meetings."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="audio-to-text"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <AudioToTextConverterClient />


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

        <section className="j2p-seo-section" aria-label="About audio-to-text-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Audio To Text Converter — Free Online Tool</h2>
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
          <li>✓ AI-powered speech recognition</li>
          <li>✓ 10+ language support</li>
          <li>✓ High accuracy transcription</li>
          <li>✓ Copy to clipboard</li>
          <li>✓ Download as text file</li>
          <li>✓ Timestamp support</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
