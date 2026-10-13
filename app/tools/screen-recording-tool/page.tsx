import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import ScreenRecordingClient from './ScreenRecordingClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/screen-recording-tool`

export const metadata: Metadata = {
  title: 'Screen Recording Tool â€” Record Screen Free Online No Install | QuickToolify',
  description: 'Record your screen online for free. No download, no install. Capture screen with audio, download as WebM or MP4. Perfect for tutorials and demos.',
  keywords: 'screen recorder online free, record screen no download, screen recording tool, screen capture online free, record screen with audio',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Screen Recording Tool â€” Record Screen Free Online No Install',
    description: 'Record your screen free online. No download required. Save as WebM or MP4.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Screen%20Recording%20Tool&category=Video%20Tools&color=%23ef4444&emoji=%F0%9F%8E%AC', width: 1200, height: 630, alt: 'Screen Recording Tool â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Screen Recorder Online Free', description: 'Record screen free. No install, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Screen%20Recording%20Tool&category=Video%20Tools&color=%23ef4444&emoji=%F0%9F%8E%AC'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I record my screen online for free?', answer: 'Click Start Recording, choose what to share (entire screen, window, or tab), grant permission, and recording begins. Click Stop when done and download your video.' },
  { question: 'Do I need to install anything?', answer: 'No. The tool uses the browser\'s built-in Screen Capture API. No plugins, no extensions, no downloads required.' },
  { question: 'Can I record audio with my screen?', answer: 'Yes. You can capture system audio (tab audio) and/or microphone audio simultaneously while recording your screen.' },
  { question: 'What format is the recorded video saved in?', answer: 'The video is saved as WebM format, which is supported by all modern browsers and can be played in VLC or converted to MP4.' },
  { question: 'Is there a time limit on recordings?', answer: 'No time limit â€” record for as long as your browser session allows and your storage permits.' },
  { question: 'Is the recording stored on any server?', answer: 'No. Everything happens in your browser. The recording is stored temporarily in browser memory and downloaded directly to your device.' },
  { question: 'Which browsers support screen recording?', answer: 'Chrome, Edge, and Opera support full screen capture. Firefox supports tab and window capture. Safari has limited support.' },
  { question: 'Can I record just one tab?', answer: 'Yes. When prompted to choose what to share, select "This Tab" to record only that browser tab.' },
]

const steps = [
  { number: '01', title: 'Click Start Recording', description: 'Hit Start Recording, then choose to capture your full screen, a specific window, or just a browser tab.' },
  { number: '02', title: 'Record Your Screen', description: 'Your screen is recorded with optional audio. A timer shows the recording duration.' },
  { number: '03', title: 'Stop & Download', description: 'Click Stop Recording and your video downloads instantly as WebM. No upload to any server.' },
]

const features = [
  { title: 'No Install Required', description: 'Works entirely in your browser â€” no plugins, no extensions.' },
  { title: 'Record with Audio', description: 'Capture system audio and microphone simultaneously.' },
  { title: 'Full Screen or Window', description: 'Choose to record the entire screen, a window, or a single tab.' },
  { title: '100% Private', description: 'Recording stays in your browser â€” never uploaded to any server.' },
  { title: 'No Time Limit', description: 'Record for as long as you need without restrictions.' },
  { title: 'Free Forever', description: 'No signup, no cost, no watermark on your recordings.' },
]

const relatedTools = [
  { name: 'Video Reverser', slug: 'video-reverser', description: 'Reverse videos online free.', category: 'Video Tools' },
  { name: 'Video to MP3 Converter', slug: 'video-to-mp3-converter', description: 'Extract audio from video.', category: 'Audio Tools' },
  { name: 'GIF to Video', slug: 'gif-to-video', description: 'Convert GIF to video format.', category: 'Video Tools' },
  { name: 'MP3 Cutter', slug: 'mp3-cutter-trimmer-online', description: 'Trim and cut MP3 files.', category: 'Audio Tools' },
  { name: 'Audio to Text', slug: 'audio-to-text', description: 'Transcribe audio to text free.', category: 'Audio Tools' },
  { name: 'File Metadata Extractor', slug: 'file-metadata-extractor', description: 'Extract metadata from files.', category: 'File Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Screen Recording Tool', url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
    description: 'Free online screen recorder. No install needed. Record screen with audio, capture full screen or single tab, and download as WebM instantly.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '5200', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Record Your Screen Online Free Without Downloading', totalTime: 'PT30S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Video Tools', item: `${SITE}/category/video-tools` },
      { '@type': 'ListItem', position: 3, name: 'Screen Recording Tool', item: TOOL },
    ],
  },
}

export default function ScreenRecordingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          title="Screen Recording Tool â€” Record Screen Free, No Install"
          subtitle="Capture your screen with audio directly in the browser"
          description="No plugins or installs needed. Record full screen, window, or tab with audio. Download as WebM instantly."
          rating={4.7} reviews="5.2K+ Reviews"
          category="Video Tools" categorySlug="video-tools"
          slug="screen-recording-tool" iconBg="#fef2f2" iconColor="#dc2626"
        />
        <SimpleAdSlots position="top" />
        <ScreenRecordingClient />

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

        <section className="j2p-seo-section" aria-label="About screen-recording-tool">
          <div className="j2p-seo-content">
            <h2 id="about">Screen Recording Tool â€” Free Online Tool</h2>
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

        <WhyChoose title="Why Choose Screen Recorder" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
