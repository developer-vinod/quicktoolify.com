import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import AudioConverterClient from './AudioConverterClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/audio-converter`;

export const metadata: Metadata = {
  title: 'Audio Converter - Convert Audio Formats Free Online | QuickToolify',
  description: 'âœ… Audio Converter Free Online: Convert audio between MP3, WAV, AAC, OGG, FLAC formats online free. No signup, instant results. High quality conversion, 100% free.',
  keywords: [
    'audio converter',
    'convert audio format',
    'mp3 converter',
    'wav converter free',
    'flac to mp3',
    'quicktoolify audio converter'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Audio Converter - Free Online | QuickToolify',
    description: 'âœ… Convert audio to MP3, WAV, AAC, OGG, FLAC instantly. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Audio%20Converter&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'Audio Converter â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Audio Converter Free Online | QuickToolify',
    description: 'âœ… Convert audio files instantly. MP3, WAV, AAC, OGG, FLAC.',
    images: ['https://www.quicktoolify.com/api/og?title=Audio%20Converter&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What audio formats are supported?', answer: 'MP3, WAV, AAC, OGG, FLAC, M4A, OPUS, WMA, AIFF, and more are supported.' },
  { question: 'Which format is best?', answer: 'MP3: small size, good quality. WAV: lossless, large files. FLAC: lossless, compressed. AAC: iTunes quality.' },
  { question: 'Can I adjust bitrate?', answer: 'Yes, choose bitrate 128-320 kbps. Higher bitrate = better quality but larger file.' },
  { question: 'Will conversion lose quality?', answer: 'Depends on format. MP3/AAC are lossy (minor quality loss). WAV/FLAC are lossless (no quality loss).' },
  { question: 'What is the file size limit?', answer: 'Up to 500MB per file. Larger files can be split first.' },
  { question: 'How long does conversion take?', answer: 'Most files convert in seconds. Large files may take a minute.' },
  { question: 'Is conversion free forever?', answer: 'Yes, 100% free with no signup, no watermark, unlimited conversions.' },
  { question: 'Can I convert video audio?', answer: 'Yes, extract audio from videos and convert to any audio format.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Audio Converter',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Convert audio between MP3, WAV, AAC, OGG, FLAC formats online free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '2100', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'Audio Converter', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Audio Trimmer', slug: 'audio-trimmer', description: 'Trim audio clips.', icon: 'âœ‚ï¸', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Volume Booster', slug: 'volume-booster', description: 'Increase audio volume.', icon: 'ðŸ”Š', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'MP3 Cutter', slug: 'mp3-cutter', description: 'Cut MP3 files.', icon: 'ðŸŽµ', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Audio to Text', slug: 'audio-to-text-converter', description: 'Convert speech to text.', icon: 'ðŸ“', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Noise Remover', slug: 'noise-remover', description: 'Remove background noise.', icon: 'ðŸ”‡', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Video to MP3', slug: 'video-to-mp3-converter', description: 'Extract audio from videos.', icon: 'ðŸ“¥', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_audio_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio Converter requires.", url: 'https://www.quicktoolify.com/tools/audio-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-converter' }
  ],
};

export default function AudioConverterPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          slug="audio-converter"
          category="Audio Tools"
          categorySlug="audio-tools"
          iconBg="#fce7f3"
          iconColor="#ec4899"
          title="Audio Converter"
          subtitle="Convert Audio Between MP3, WAV, AAC, OGG, FLAC   â€“   Free"
          description="Convert audio files between multiple formats. MP3, WAV, AAC, OGG, FLAC, M4A, OPUS. Fast, free, no signup needed."
          rating={4.7}
          reviews="2.1K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <AudioConverterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV/AAC/OGG</span><span className="j2p-stat-lbl">MP3/WAV/AAC/OGG</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About audio-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Audio Converter â€” Convert Audio Files Free Online</h2>
            <p>Convert between MP3, WAV, AAC, OGG, FLAC and more. Batch convert multiple files. Browser-based â€” no upload to server.</p>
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
            { number: '1', title: 'Upload Audio', description: 'Select your audio file to convert.' },
            { number: '2', title: 'Choose Format', description: 'Pick target format (MP3, WAV, AAC, etc).' },
            { number: '3', title: 'Download', description: 'Get your converted audio instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Audio Converter?"
          features={[
            { title: 'All Formats', description: 'MP3, WAV, AAC, OGG, FLAC, M4A, OPUS, WMA.' },
            { title: 'High Quality', description: 'Maintain audio quality during conversion.' },
            { title: 'Instant Convert', description: 'Fast conversion in seconds.' },
            { title: '100% Free', description: 'No signup, no limits, no watermark.' },
            { title: 'Adjust Bitrate', description: 'Control quality vs file size.' },
            { title: 'Mobile Ready', description: 'Works on all devices and browsers.' },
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
