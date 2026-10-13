import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import AudioTrimmerClient from './AudioTrimmerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/audio-trimmer`;

export const metadata: Metadata = {
  title: 'Audio Trimmer - Trim and Cut Audio Files Free Online | QuickToolify',
  description: 'âœ… Audio Trimmer Free Online: Trim and cut audio files online free. Remove unwanted parts from MP3, WAV, AAC. No signup, instant results, 100% free.',
  keywords: [
    'audio trimmer',
    'trim audio',
    'cut audio',
    'audio cutter free online',
    'mp3 trimmer',
    'wav cutter',
    'quicktoolify audio trimmer'
  ].join(', '),
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Audio Trimmer - Free Online | QuickToolify',
    description: 'âœ… Trim audio files instantly. MP3, WAV, AAC. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Audio%20Trimmer&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'Audio Trimmer â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Audio Trimmer Free Online | QuickToolify',
    description: 'âœ… Cut and trim audio files in seconds. Free online.',
    images: ['https://www.quicktoolify.com/api/og?title=Audio%20Trimmer&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is audio trimming?', answer: 'Trimming cuts unwanted parts from the start or end of audio. You set exact time stamps.' },
  { question: 'What formats are supported?', answer: 'MP3, WAV, AAC, OGG, FLAC, M4A and most audio formats work.' },
  { question: 'Can I trim from the middle?', answer: 'This tool trims from start/end. For middle sections, use multiple trims.' },
  { question: 'Will trimming affect quality?', answer: 'No, trimming just removes sections. Audio quality stays the same.' },
  { question: 'How precise is trimming?', answer: 'Trim down to milliseconds for precise cuts.' },
  { question: 'What is the max file size?', answer: 'Up to 500MB files are supported.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, no hidden charges.' },
  { question: 'Can I preview before trimming?', answer: 'Yes, play and listen before confirming the trim.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Audio Trimmer',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Trim and cut audio files online free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '1950', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'Audio Trimmer', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Audio Converter', slug: 'audio-converter', description: 'Convert audio formats.', icon: 'ðŸŽµ', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Volume Booster', slug: 'volume-booster', description: 'Increase audio volume.', icon: 'ðŸ”Š', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'MP3 Cutter', slug: 'mp3-cutter', description: 'Cut MP3 segments.', icon: 'âœ‚ï¸', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Noise Remover', slug: 'noise-remover', description: 'Remove background noise.', icon: 'ðŸ”‡', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Audio to Text', slug: 'audio-to-text-converter', description: 'Convert speech to text.', icon: 'ðŸ“', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Video to MP3', slug: 'video-to-mp3-converter', description: 'Extract audio from videos.', icon: 'ðŸ“¥', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_audio_trimmer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio Trimmer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio Trimmer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-trimmer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio Trimmer requires.", url: 'https://www.quicktoolify.com/tools/audio-trimmer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-trimmer' }
  ],
};

export default function AudioTrimmerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          slug="audio-trimmer"
          category="Audio Tools"
          categorySlug="audio-tools"
          iconBg="#fce7f3"
          iconColor="#ec4899"
          title="Audio Trimmer"
          subtitle="Trim and Cut Audio Files   â€“   Free Online"
          description="Trim audio files and remove unwanted start and end sections. Fast, free, no signup. MP3, WAV, AAC supported."
          rating={4.6}
          reviews="1.9K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <AudioTrimmerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Precise</span><span className="j2p-stat-lbl">Trim</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV/AAC</span><span className="j2p-stat-lbl">MP3/WAV/AAC</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Waveform</span><span className="j2p-stat-lbl">View</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About audio-trimmer">
          <div className="j2p-seo-content">
            <h2 id="about">Audio Trimmer â€” Trim and Cut Audio Files Free Online</h2>
            <p>Trim MP3, WAV and audio files to any length. Set exact start and end points. Perfect for ringtones, podcasts and clips.</p>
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
            { number: '2', title: 'Set Times', description: 'Choose start and end points.' },
            { number: '3', title: 'Download', description: 'Get trimmed audio instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Audio Trimmer?"
          features={[
            { title: 'Instant Trimming', description: 'Cut audio in seconds.' },
            { title: 'No Quality Loss', description: 'Maintain original audio quality.' },
            { title: 'Precise Control', description: 'Trim to exact milliseconds.' },
            { title: '100% Free', description: 'No signup, no limits.' },
            { title: 'All Formats', description: 'MP3, WAV, AAC, OGG, FLAC.' },
            { title: 'Preview Option', description: 'Listen before trimming.' },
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
