import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import Mp3CutterClient from './Mp3CutterClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/mp3-cutter-trimmer-online`

export const metadata: Metadata = {
  title: 'MP3 Cutter Online Free â€” Trim & Cut MP3, Make Ringtones | QuickToolify',
  description: 'Cut and trim MP3 files online free. Set start and end points, preview, and download. Make ringtones instantly. No signup, no watermark, 100% browser-based.',
  keywords: 'mp3 cutter online free, trim mp3 online, cut mp3 free, mp3 trimmer, make ringtone online free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'MP3 Cutter Online Free â€” Trim & Cut MP3, Make Ringtones',
    description: 'Cut and trim MP3 files online. Preview and download instantly. Free, no signup, no watermark.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=MP3%20Cutter%20Online%20Free&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'MP3 Cutter Online Free â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'MP3 Cutter Online Free', description: 'Trim and cut MP3 files instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=MP3%20Cutter%20Online%20Free&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I cut an MP3 online?', answer: 'Upload your MP3 file, drag the start and end sliders to select the portion you want to keep, preview it, then click Download to save the trimmed file.' },
  { question: 'Is the MP3 cutter free to use?', answer: 'Yes â€” 100% free with no signup, no watermark, and no file upload to any server. All processing happens in your browser.' },
  { question: 'What audio formats are supported?', answer: 'The tool primarily supports MP3. It also works with WAV and OGG files in modern browsers.' },
  { question: 'Can I make a ringtone with this tool?', answer: 'Yes. Simply cut the desired 30â€“40 second clip from your MP3, download it, and set it as your ringtone.' },
  { question: 'What is the maximum file size?', answer: 'The tool handles files up to 50MB without any issues directly in your browser.' },
  { question: 'Will the audio quality be affected?', answer: 'No. The tool cuts the audio at exact timestamps without re-encoding, so the original bitrate and quality are fully preserved.' },
  { question: 'Is my audio file uploaded to a server?', answer: 'No. Everything runs 100% in your browser using the Web Audio API. Your file never leaves your device.' },
  { question: 'Can I fade in or fade out the cut clip?', answer: 'Yes â€” the tool includes optional fade-in and fade-out effects you can apply before downloading.' },
]

const steps = [
  { number: '01', title: 'Upload Your MP3', description: 'Click to browse or drag and drop your MP3 file. It loads instantly in your browser.' },
  { number: '02', title: 'Set Start & End Points', description: 'Drag the range sliders or type exact timestamps to select the portion you want to keep. Preview in real time.' },
  { number: '03', title: 'Download Trimmed File', description: 'Click Download to save the cut MP3. No re-encoding â€” original quality preserved.' },
]

const features = [
  { title: 'No Re-encoding', description: 'Cuts audio at exact points without quality loss â€” preserves original bitrate.' },
  { title: 'Live Preview', description: 'Preview your selected clip before downloading to make sure it sounds right.' },
  { title: 'Fade In / Fade Out', description: 'Add smooth fade effects to the start and end of your clip.' },
  { title: '100% Private', description: 'Files never leave your browser. Zero server uploads.' },
  { title: 'Make Ringtones', description: 'Perfect for creating custom ringtones from any song.' },
  { title: 'Free & No Watermark', description: 'No signup, no cost, no audio watermark on downloaded files.' },
]

const relatedTools = [
  { name: 'Video to MP3 Converter', slug: 'video-to-mp3-converter', description: 'Extract MP3 audio from video files.', category: 'Audio Tools' },
  { name: 'Audio Effects', slug: 'audio-effects', description: 'Apply effects to audio files.', category: 'Audio Tools' },
  { name: 'Audio Normalizer', slug: 'audio-normalizer', description: 'Normalize audio volume levels.', category: 'Audio Tools' },
  { name: 'Noise Remover', slug: 'noise-remover', description: 'Remove background noise from audio.', category: 'Audio Tools' },
  { name: 'BPM Detector', slug: 'bpm-detector', description: 'Detect BPM of any audio file.', category: 'Audio Tools' },
  { name: 'Audio to Text', slug: 'audio-to-text', description: 'Transcribe audio to text free.', category: 'Audio Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'MP3 Cutter Online', url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
    description: 'Free online MP3 cutter and trimmer. Cut MP3 files to any length, preview clips, add fade effects, and download without quality loss. No signup required.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '9200', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Cut and Trim MP3 Online Free', totalTime: 'PT60S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Audio Tools', item: `${SITE}/category/audio-tools` },
      { '@type': 'ListItem', position: 3, name: 'MP3 Cutter', item: TOOL },
    ],
  },
}

export default function Mp3CutterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="MP3 Cutter Online Free â€” Trim MP3, Make Ringtones"
          subtitle="Cut and trim MP3 files with precision in your browser"
          description="Set start/end points, preview your clip, add fade effects, and download. No quality loss, no signup, no watermark."
          rating={4.8} reviews="9.2K+ Reviews"
          category="Audio Tools" categorySlug="audio-tools"
          slug="mp3-cutter-trimmer-online" iconBg="#fdf2f8" iconColor="#db2777"
        />
        <SimpleAdSlots position="top" />
        <Mp3CutterClient />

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

        <section className="j2p-seo-section" aria-label="About mp3-cutter-trimmer-online">
          <div className="j2p-seo-content">
            <h2 id="about">Mp3 Cutter Trimmer Online â€” Free Online Tool</h2>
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

        <WhyChoose title="Why Choose MP3 Cutter" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
