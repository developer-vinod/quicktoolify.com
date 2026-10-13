import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import VolumeBoosterClient from './VolumeBoosterClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/volume-booster`;

export const metadata: Metadata = {
  title: 'Volume Booster   -   Increase Audio Volume Free Online',
  description: 'Boost audio volume online free. Increase quiet audio files up to 200%. No quality loss. Works with MP3, WAV, AAC.',
  keywords: 'volume booster, increase audio volume, amplify audio, audio booster free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Volume Booster   -   Free Online | QuickToolify',
    description: 'Increase audio volume instantly. 50-200% boost. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Volume%20Booster&category=Audio+Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Volume Booster Free | QuickToolify',
    description: 'Boost audio volume instantly. Increase quiet audio files.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'How much can I boost volume?', answer: 'Up to 200% amplification. More boost = louder audio but risk of distortion at extreme levels.' },
  { question: 'Will boosting cause distortion?', answer: 'Moderate boosts (50-100%) are safe. Extreme boosts (150%+) may cause audio clipping/distortion.' },
  { question: 'What formats work?', answer: 'MP3, WAV, AAC, OGG, FLAC, M4A, OPUS, and most audio formats.' },
  { question: 'Can I preview before saving?', answer: 'Yes, listen to boosted audio before downloading.' },
  { question: 'Is there a quality loss?', answer: 'No quality loss from boosting itself, only risk of distortion if boosted too much.' },
  { question: 'File size limit?', answer: 'Up to 500MB files supported.' },
  { question: 'Is this free?', answer: 'Yes, 100% free. No signup, unlimited boosts.' },
  { question: 'Can I reduce volume instead?', answer: 'Yes, reduce to 50% or lower to make loud audio quieter.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Volume Booster',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Increase audio volume online free. Boost quiet audio files up to 200%.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.5', reviewCount: '1800', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Audio Tools', item: `${SITE}/category/audio-tools` },
      { '@type': 'ListItem', position: 3, name: 'Volume Booster', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Audio Trimmer', slug: 'audio-trimmer', description: 'Trim audio clips.', icon: 'âœ‚ï¸', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Audio Converter', slug: 'audio-converter', description: 'Convert audio formats.', icon: 'ðŸŽµ', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'MP3 Cutter', slug: 'mp3-cutter', description: 'Cut MP3 segments.', icon: 'ðŸ”ª', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Noise Remover', slug: 'noise-remover', description: 'Remove background noise.', icon: 'ðŸ”‡', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Audio Normalizer', slug: 'audio-normalizer', description: 'Normalize audio levels.', icon: 'ðŸ“Š', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Video to MP3', slug: 'video-to-mp3-converter', description: 'Extract audio from video.', icon: 'ðŸ“¥', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_volume_booster = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Volume Booster Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Volume Booster. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/volume-booster' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Volume Booster requires.", url: 'https://www.quicktoolify.com/tools/volume-booster' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/volume-booster' }
  ],
};

export default function VolumeBoosterPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          slug="volume-booster"
          category="Audio Tools"
          categorySlug="audio-tools"
          iconBg="#fce7f3"
          iconColor="#ec4899"
          title="Volume Booster"
          subtitle="Increase Audio Volume Up to 200%   â€“   Free"
          description="Boost audio volume instantly. Make quiet audio louder. 50-200% amplification. No quality loss, works with all formats."
          rating={4.5}
          reviews="1.8K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <VolumeBoosterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Up</span><span className="j2p-stat-lbl">to 300%</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Quality Loss</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV/AAC</span><span className="j2p-stat-lbl">MP3/WAV/AAC</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About volume-booster">
          <div className="j2p-seo-content">
            <h2 id="about">Volume Booster â€” Increase Audio Volume Free Online</h2>
            <p>Boost the volume of any audio file by up to 300% without quality loss. Fix quiet recordings, normalize audio levels easily.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />
        <HowItWorks
          steps={[
            { number: '1', title: 'Upload Audio', description: 'Select your audio file.' },
            { number: '2', title: 'Set Volume', description: 'Choose boost level (50-200%).' },
            { number: '3', title: 'Download', description: 'Get boosted audio instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Volume Booster?"
          features={[
            { title: 'Powerful Boost', description: 'Up to 200% volume amplification.' },
            { title: 'No Quality Loss', description: 'Maintains audio quality when boosted properly.' },
            { title: 'Preview Option', description: 'Listen before downloading.' },
            { title: '100% Free', description: 'No signup, unlimited boosts.' },
            { title: 'All Formats', description: 'MP3, WAV, AAC, OGG, FLAC supported.' },
            { title: 'Fast Processing', description: 'Boost audio in seconds.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Audio Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
