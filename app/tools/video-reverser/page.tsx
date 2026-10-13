import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import VideoReverserClient from './VideoReverserClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/video-reverser`

export const metadata: Metadata = {
  title: 'Video Reverser â€” Reverse Video Online Free, Play Backwards | QuickToolify',
  description: 'Reverse any video online for free. Play videos backwards with optional audio reversal. No signup, no watermark, no upload to server required.',
  keywords: 'reverse video online free, video reverser, play video backwards free, reverse mp4 online, reverse video no watermark',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Video Reverser â€” Reverse Video Online Free, Play Backwards',
    description: 'Reverse any video free online. Play backwards with optional audio reversal. No watermark.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Video%20Reverser&category=Video%20Tools&color=%23ef4444&emoji=%F0%9F%8E%AC', width: 1200, height: 630, alt: 'Video Reverser â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Video Reverser â€” Free Online', description: 'Reverse videos online free. No watermark, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Video%20Reverser&category=Video%20Tools&color=%23ef4444&emoji=%F0%9F%8E%AC'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I reverse a video online?', answer: 'Upload your video file, choose whether to reverse audio as well, and click Reverse. The reversed video is processed in your browser and ready to download.' },
  { question: 'What video formats are supported?', answer: 'MP4, WebM, and MOV files are supported in modern browsers. MP4 is recommended for best compatibility.' },
  { question: 'Can I reverse the audio too?', answer: 'Yes. Toggle the "Reverse Audio" option to also play the audio track backwards. Or keep the original audio with the reversed video.' },
  { question: 'What is the maximum file size?', answer: 'The tool handles files up to 100MB directly in your browser without any server upload.' },
  { question: 'Is my video uploaded to a server?', answer: 'No. All processing happens 100% in your browser using the Canvas and Web APIs. Your video never leaves your device.' },
  { question: 'What format is the reversed video saved in?', answer: 'The reversed video is saved as WebM format. Use HandBrake or CloudConvert to convert to MP4 if needed.' },
  { question: 'Is there a watermark on the reversed video?', answer: 'No watermark at all. The output is completely clean.' },
  { question: 'Is this tool free?', answer: '100% free â€” no signup, no account, no watermark, no file size limits (up to 100MB).' },
]

const steps = [
  { number: '01', title: 'Upload Your Video', description: 'Click to browse or drag and drop your MP4, WebM, or MOV file.' },
  { number: '02', title: 'Choose Options', description: 'Toggle whether to reverse the audio track as well as the video.' },
  { number: '03', title: 'Download Reversed Video', description: 'Click Reverse & Download to get your backwards video instantly.' },
]

const features = [
  { title: 'No Server Upload', description: 'Video processing happens entirely in your browser â€” private and instant.' },
  { title: 'Optional Audio Reversal', description: 'Choose to reverse audio alongside video or keep original audio.' },
  { title: 'No Watermark', description: 'Reversed videos are completely clean â€” no branding added.' },
  { title: 'Up to 100MB', description: 'Handles large video files up to 100MB without issues.' },
  { title: 'MP4, WebM, MOV', description: 'Supports the most common video formats.' },
  { title: 'Free Forever', description: 'No signup, no cost, unlimited use.' },
]

const relatedTools = [
  { name: 'Screen Recording Tool', slug: 'screen-recording-tool', description: 'Record your screen free online.', category: 'Video Tools' },
  { name: 'Video to MP3 Converter', slug: 'video-to-mp3-converter', description: 'Extract audio from video files.', category: 'Audio Tools' },
  { name: 'GIF to Video', slug: 'gif-to-video', description: 'Convert GIF to video format.', category: 'Video Tools' },
  { name: 'MP4 Converter', slug: 'mp4-converter', description: 'Convert videos to MP4 format.', category: 'Video Tools' },
  { name: 'MP3 Cutter', slug: 'mp3-cutter-trimmer-online', description: 'Trim and cut MP3 files.', category: 'Audio Tools' },
  { name: 'Audio Effects', slug: 'audio-effects', description: 'Apply effects to audio files.', category: 'Audio Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Video Reverser', url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
    description: 'Free online video reverser. Reverse any video to play backwards with optional audio reversal. No watermark, no server upload, no signup required.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '4100', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Reverse a Video Online Free', totalTime: 'PT60S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Video Tools', item: `${SITE}/category/video-tools` },
      { '@type': 'ListItem', position: 3, name: 'Video Reverser', item: TOOL },
    ],
  },
}

export default function VideoReverserPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          title="Video Reverser â€” Reverse Video Online Free"
          subtitle="Play any video backwards with optional audio reversal"
          description="Reverse MP4, WebM, or MOV videos in your browser. No watermark, no server upload, no signup required."
          rating={4.7} reviews="4.1K+ Reviews"
          category="Video Tools" categorySlug="video-tools"
          slug="video-reverser" iconBg="#fef2f2" iconColor="#dc2626"
        />
        <SimpleAdSlots position="top" />
        <VideoReverserClient />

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

        <section className="j2p-seo-section" aria-label="About video-reverser">
          <div className="j2p-seo-content">
            <h2 id="about">Video Reverser â€” Free Online Tool</h2>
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

        <WhyChoose title="Why Choose Video Reverser" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
