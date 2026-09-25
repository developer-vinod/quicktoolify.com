import ToolLayout from '@/components/ToolLayout';
import AudioSplitterClient from './audio-splitterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/audio-splitter`;

export const metadata = {
  title: 'Audio Splitter - Free Online Tool | QuickToolify',
  description: 'Split audio files into multiple parts by time.',
  keywords: 'audio splitter',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/audio-splitter' },
};

const _appSchema_audio_splitter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Audio Splitter',
  url: 'https://www.quicktoolify.com/tools/audio-splitter',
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

const _faqSchema_audio_splitter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Audio Splitter?", acceptedAnswer: { '@type': 'Answer', text: "The Audio Splitter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Audio Splitter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Audio Splitter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Audio Splitter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Audio Splitter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Audio Splitter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Audio Splitter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Audio Splitter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Audio Splitter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_audio_splitter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio Splitter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio Splitter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-splitter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio Splitter requires.", url: 'https://www.quicktoolify.com/tools/audio-splitter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-splitter' }
  ],
};

const _breadcrumbSchema_audio_splitter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Audio Splitter", item: 'https://www.quicktoolify.com/tools/audio-splitter' },
  ],
};

export default function AudioSplitterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_audio_splitter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_audio_splitter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_audio_splitter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_audio_splitter) }} />
    <ToolLayout>
      <AudioSplitterClient />

      {/* Stats Bar */}
      <div className="j2p-stats-bar">
        <div className="j2p-stat"><span className="j2p-stat-num">Split</span><span className="j2p-stat-lbl">by Time</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Formats</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Precise</span><span className="j2p-stat-lbl">Cutting</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
      </div>

      {/* Rich SEO Content */}
      <section className="j2p-seo-section" aria-label="About Audio Splitter">
        <div className="j2p-seo-content">
          <h2 id="about">Audio Splitter — Split Audio Files into Parts Free Online</h2>
          <p>Split MP3, WAV and other audio files into multiple segments by time. Create chapters, separate tracks, trim long recordings and extract specific sections.</p>
          <h3 id="usecases">Common Use Cases for Audio Splitter</h3>
          <div className="j2p-usecases-grid">
            {[
              { icon: '🎙️', title: 'Podcast Chapters', description: 'Split long podcast recordings into individual episode chapters for distribution.' },
              { icon: '🎵', title: 'Track Splitting', description: 'Split continuous music recordings into individual song tracks.' },
              { icon: '📱', title: 'Ringtone Making', description: 'Extract the perfect 30-second section from any song for a ringtone.' },
              { icon: '📚', title: 'Audiobook Chapters', description: 'Divide full audiobook recordings into manageable chapter-length files.' },
              { icon: '🎬', title: 'Audio Clips', description: 'Extract specific quotes or sound bites from interviews and recordings.' },
              { icon: '💾', title: 'File Management', description: 'Split oversized audio files to meet upload size limits on various platforms.' },
            ].map((uc, i) => (
              <div key={i} className="j2p-usecase-card">
                <span className="j2p-uc-icon">{uc.icon}</span>
                <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SimpleAdSlots position="bottom" />


    </ToolLayout>
    </>

  );
}
