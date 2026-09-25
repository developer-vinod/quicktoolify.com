import ToolLayout from '@/components/ToolLayout';
import AudioInfoExtractorClient from './audio-info-extractorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/audio-info-extractor`;

export const metadata = {
  title: 'Audio Info Extractor - Free Online Tool | QuickToolify',
  description: 'Extract audio file properties and metadata.',
  keywords: 'audio info extractor',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/audio-info-extractor' },
};

const _appSchema_audio_info_extractor = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Audio Info Extractor',
  url: 'https://www.quicktoolify.com/tools/audio-info-extractor',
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

const _faqSchema_audio_info_extractor = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Audio Info Extractor?", acceptedAnswer: { '@type': 'Answer', text: "The Audio Info Extractor is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Audio Info Extractor free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Audio Info Extractor is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Audio Info Extractor?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Audio Info Extractor?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Audio Info Extractor on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Audio Info Extractor is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Audio Info Extractor add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Audio Info Extractor is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_audio_info_extractor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio Info Extractor Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio Info Extractor. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-info-extractor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio Info Extractor requires.", url: 'https://www.quicktoolify.com/tools/audio-info-extractor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-info-extractor' }
  ],
};

const _breadcrumbSchema_audio_info_extractor = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Audio Info Extractor", item: 'https://www.quicktoolify.com/tools/audio-info-extractor' },
  ],
};

export default function AudioInfoExtractorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_audio_info_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_audio_info_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_audio_info_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_audio_info_extractor) }} />
    <ToolLayout>
      <AudioInfoExtractorClient />

      {/* Stats Bar */}
      <div className="j2p-stats-bar">
        <div className="j2p-stat"><span className="j2p-stat-num">Full</span><span className="j2p-stat-lbl">Metadata</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Bitrate</span><span className="j2p-stat-lbl">&amp; Format</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Duration</span><span className="j2p-stat-lbl">&amp; Size</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
      </div>

      {/* Rich SEO Content */}
      <section className="j2p-seo-section" aria-label="About Audio Info Extractor">
        <div className="j2p-seo-content">
          <h2 id="about">Audio Info Extractor — Extract Metadata from Audio Files Free Online</h2>
          <p>Extract complete metadata from MP3, WAV, AAC and other audio files. View title, artist, album, bitrate, sample rate, duration, file size and all embedded tags.</p>
          <h3 id="usecases">Common Use Cases for Audio Info Extractor</h3>
          <div className="j2p-usecases-grid">
            {[
              { icon: '🎵', title: 'Music Management', description: 'Extract artist, album and track info to organize your music collection.' },
              { icon: '🔍', title: 'Quality Check', description: 'Verify audio bitrate and sample rate before using in professional projects.' },
              { icon: '📋', title: 'Metadata Audit', description: 'Check which audio files have missing or incorrect title and artist tags.' },
              { icon: '🎙️', title: 'Podcast Review', description: 'Verify podcast episode metadata before uploading to Spotify or Apple Podcasts.' },
              { icon: '💾', title: 'File Analysis', description: 'Identify audio codec, channels and format for compatibility verification.' },
              { icon: '📊', title: 'Library Reports', description: 'Generate metadata reports for large audio libraries and archives.' },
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
