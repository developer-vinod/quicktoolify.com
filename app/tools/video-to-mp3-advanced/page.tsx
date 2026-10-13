import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import VideoToMp3AdvancedClient from './VideoToMp3AdvancedClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/video-to-mp3-advanced`

export const metadata: Metadata = {
  title: 'Video to MP3 Converter Advanced â€” Extract Audio, Trim & Convert Free | QuickToolify',
  description: 'Advanced video to MP3 converter. Extract audio from any video, trim to specific timestamps, choose quality, and download free. No signup, no watermark.',
  keywords: 'video to mp3 converter free, advanced video to mp3, extract audio from video free, mp4 to mp3 high quality, video audio extractor online',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Video to MP3 Converter Advanced â€” Extract, Trim & Convert Free',
    description: 'Extract audio from video with trim controls and quality options. Free, no watermark, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Video%20to%20MP3%20Converter%20Advanced&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'Video to MP3 Converter Advanced â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Video to MP3 Advanced â€” Free Online', description: 'Extract audio from video with trim and quality options. Free.', images: ['https://www.quicktoolify.com/api/og?title=Video%20to%20MP3%20Converter%20Advanced&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'What makes this the advanced version?', answer: 'This version adds audio trimming controls so you can extract only a specific time range from the video, plus channel selection (stereo/mono) and volume normalization.' },
  { question: 'Can I trim the audio while converting?', answer: 'Yes. Set start and end timestamps to extract only the portion of audio you need from the video.' },
  { question: 'What video formats are supported?', answer: 'MP4, WebM, MOV, AVI, and MKV. MP4 provides the best compatibility across all browsers.' },
  { question: 'What audio quality options are available?', answer: 'Choose from 64kbps (small/speech), 128kbps (standard), 192kbps (good), or 320kbps (maximum quality).' },
  { question: 'Is there a file size limit?', answer: 'Handles video files up to 500MB directly in your browser.' },
  { question: 'Is my video uploaded to a server?', answer: 'No. All processing is 100% browser-based. Your file never leaves your device.' },
  { question: 'Is there a watermark?', answer: 'No watermark on any downloaded audio file.' },
  { question: 'Is this tool free?', answer: '100% free â€” no signup, no account, unlimited use.' },
]

const steps = [
  { number: '01', title: 'Upload Your Video', description: 'Drag and drop or click to upload your MP4, WebM, or MOV video.' },
  { number: '02', title: 'Set Options', description: 'Choose quality, set trim timestamps if needed, and select stereo or mono output.' },
  { number: '03', title: 'Convert & Download', description: 'Click Convert and download your extracted audio file instantly.' },
]

const features = [
  { title: 'Audio Trimming', description: 'Extract only a specific time range from the video.' },
  { title: 'Quality Control', description: '64â€“320kbps to balance file size and audio fidelity.' },
  { title: 'Stereo & Mono', description: 'Choose stereo for music or mono for speech/podcasts.' },
  { title: 'Volume Normalizer', description: 'Normalize audio volume for consistent output levels.' },
  { title: '100% Private', description: 'Files never leave your browser â€” no server upload.' },
  { title: 'Free & No Watermark', description: 'Completely free, clean audio output, no branding.' },
]

const relatedTools = [
  { name: 'Video to MP3 Converter', slug: 'video-to-mp3-converter', description: 'Standard video to MP3 converter.', category: 'Audio Tools' },
  { name: 'MP3 Cutter', slug: 'mp3-cutter-trimmer-online', description: 'Trim and cut MP3 files online.', category: 'Audio Tools' },
  { name: 'Audio Normalizer', slug: 'audio-normalizer', description: 'Normalize audio volume levels.', category: 'Audio Tools' },
  { name: 'Audio Effects', slug: 'audio-effects', description: 'Apply effects to audio files.', category: 'Audio Tools' },
  { name: 'Video Reverser', slug: 'video-reverser', description: 'Reverse videos online free.', category: 'Video Tools' },
  { name: 'Screen Recording Tool', slug: 'screen-recording-tool', description: 'Record your screen free online.', category: 'Video Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Video to MP3 Converter (Advanced)', url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
    description: 'Advanced free video to MP3 converter with audio trimming, quality control, stereo/mono selection, and volume normalization. No watermark, no server upload.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7400', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Convert Video to MP3 with Trim Controls Free', totalTime: 'PT60S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Audio Tools', item: `${SITE}/category/audio-tools` },
      { '@type': 'ListItem', position: 3, name: 'Video to MP3 Advanced', item: TOOL },
    ],
  },
}

export default function VideoToMp3AdvancedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="Video to MP3 Advanced â€” Extract, Trim & Convert Free"
          subtitle="Advanced audio extraction with trim controls and quality options"
          description="Extract audio from any video with timestamp trimming, quality selection, stereo/mono, and volume normalization. Free, no watermark."
          rating={4.8} reviews="7.4K+ Reviews"
          category="Audio Tools" categorySlug="audio-tools"
          slug="video-to-mp3-advanced" iconBg="#eff6ff" iconColor="#2563eb"
        />
        <SimpleAdSlots position="top" />
        <VideoToMp3AdvancedClient />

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

        <section className="j2p-seo-section" aria-label="About video-to-mp3-advanced">
          <div className="j2p-seo-content">
            <h2 id="about">Video To Mp3 Advanced â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

                <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose Video to MP3 Advanced" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
