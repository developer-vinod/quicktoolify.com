import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import VideoToMp3Client from './VideoToMp3Client'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/video-to-mp3-converter`

export const metadata: Metadata = {
  title: 'Video to MP3 Converter â€” Extract Audio from Video Free Online | QuickToolify',
  description: 'Convert video to MP3 online free. Extract audio from MP4, WebM, MOV and more. Choose quality 64â€“320kbps. No signup, no watermark, browser-based.',
  keywords: 'video to mp3 converter free, extract audio from video, mp4 to mp3 online free, convert video to audio online free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Video to MP3 Converter â€” Extract Audio from Video Free Online',
    description: 'Convert any video to MP3. Choose quality 64â€“320kbps. Free, no signup, no watermark.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Video%20to%20MP3%20Converter&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'Video to MP3 Converter â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Video to MP3 Converter â€” Free Online', description: 'Extract audio from video free. No signup.', images: ['https://www.quicktoolify.com/api/og?title=Video%20to%20MP3%20Converter&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I convert video to MP3?', answer: 'Upload your video file (MP4, WebM, MOV), choose your desired audio quality (64â€“320kbps), and click Convert. Download the MP3 file when processing completes.' },
  { question: 'What video formats are supported?', answer: 'MP4, WebM, MOV, AVI, and MKV are supported. MP4 has the best browser compatibility.' },
  { question: 'What quality should I choose?', answer: '128kbps is good for speech and podcasts. 192kbps is standard for music. 320kbps gives maximum quality for audiophiles.' },
  { question: 'Is the audio extracted at original quality?', answer: 'The tool extracts audio at the quality you select. Higher bitrate = larger file size + better sound.' },
  { question: 'Is my video uploaded to a server?', answer: 'No. Processing happens 100% in your browser using the Web Audio API. Your file never leaves your device.' },
  { question: 'Is there a file size limit?', answer: 'The tool handles files up to 500MB in modern browsers.' },
  { question: 'Is there a watermark on the audio?', answer: 'No watermark whatsoever. The downloaded MP3 is completely clean.' },
  { question: 'Is this tool free?', answer: '100% free â€” no signup, no account, unlimited conversions.' },
]

const steps = [
  { number: '01', title: 'Upload Video', description: 'Click to browse or drag and drop your MP4, WebM, or MOV video file.' },
  { number: '02', title: 'Choose Quality', description: 'Select audio bitrate: 64kbps for speech, 192kbps for music, 320kbps for maximum quality.' },
  { number: '03', title: 'Convert & Download', description: 'Click Convert to MP3 and download your audio file instantly.' },
]

const features = [
  { title: 'Quality Control', description: 'Choose from 64 to 320kbps to balance file size and audio quality.' },
  { title: 'No Server Upload', description: '100% browser-based â€” your video never leaves your device.' },
  { title: 'No Watermark', description: 'Clean audio output, no branding or watermarks added.' },
  { title: 'Multiple Formats', description: 'MP4, WebM, MOV, AVI supported.' },
  { title: 'Up to 500MB', description: 'Handles large video files directly in the browser.' },
  { title: 'Free Forever', description: 'No signup, no cost, unlimited conversions.' },
]

const relatedTools = [
  { name: 'Video to MP3 Advanced', slug: 'video-to-mp3-advanced', description: 'Advanced video to MP3 with more options.', category: 'Audio Tools' },
  { name: 'MP3 Cutter', slug: 'mp3-cutter-trimmer-online', description: 'Trim and cut MP3 files online.', category: 'Audio Tools' },
  { name: 'Audio Normalizer', slug: 'audio-normalizer', description: 'Normalize audio volume levels.', category: 'Audio Tools' },
  { name: 'Audio Effects', slug: 'audio-effects', description: 'Apply effects to audio files.', category: 'Audio Tools' },
  { name: 'Video Reverser', slug: 'video-reverser', description: 'Reverse videos online free.', category: 'Video Tools' },
  { name: 'Screen Recording Tool', slug: 'screen-recording-tool', description: 'Record your screen free online.', category: 'Video Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Video to MP3 Converter', url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
    description: 'Free video to MP3 converter. Extract audio from MP4, WebM, MOV videos. Choose quality from 64â€“320kbps. No watermark, no upload to server.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '11200', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Convert Video to MP3 Online Free', totalTime: 'PT60S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Audio Tools', item: `${SITE}/category/audio-tools` },
      { '@type': 'ListItem', position: 3, name: 'Video to MP3 Converter', item: TOOL },
    ],
  },
}

export default function VideoToMp3ConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="Video to MP3 Converter â€” Extract Audio from Video Free"
          subtitle="Convert MP4, WebM, MOV to MP3 with quality control"
          description="Extract audio from any video file. Choose 64â€“320kbps quality. No watermark, no server upload, no signup."
          rating={4.8} reviews="11.2K+ Reviews"
          category="Audio Tools" categorySlug="audio-tools"
          slug="video-to-mp3-converter" iconBg="#fdf4ff" iconColor="#9333ea"
        />
        <SimpleAdSlots position="top" />
        <VideoToMp3Client />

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

        <section className="j2p-seo-section" aria-label="About video-to-mp3-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Video To Mp3 Converter â€” Free Online Tool</h2>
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

        <WhyChoose title="Why Choose Video to MP3 Converter" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
