import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AudioBatchConverterClient from '@/components/AudioBatchConverterClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/audio-batch-converter`

export const metadata: Metadata = {
  title: 'Audio Batch Converter — Convert Multiple Audio Files Free Online | QuickToolify',
  description: 'Free Audio Batch Converter — Convert multiple audio files at once between MP3, WAV, AAC, OGG, FLAC formats. Bulk audio conversion in browser. No signup, no watermark, 100% free.',
  keywords: 'batch audio converter, convert multiple audio files, bulk audio converter free, audio batch processing, MP3 WAV AAC OGG FLAC batch convert',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Audio Batch Converter — Convert Multiple Audio Files Free Online',
    description: 'Batch convert multiple audio files between MP3, WAV, AAC, OGG, FLAC formats instantly. Free, no signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Audio%20Batch%20Converter&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'Audio Batch Converter — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Audio Batch Converter Free Online | QuickToolify', description: 'Batch convert multiple audio files free. MP3, WAV, AAC, OGG, FLAC. No signup required.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Audio Batch Converter', url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '5800', bestRating: '5', worstRating: '1' }, description: 'Free online audio batch converter. Convert multiple audio files between MP3, WAV, AAC, OGG, and FLAC formats simultaneously in your browser.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'Which audio formats can I batch convert?', acceptedAnswer: { '@type': 'Answer', text: 'Our batch converter supports MP3, WAV, AAC, OGG, and FLAC. Convert any of these formats to any other format in bulk.' } },
    { '@type': 'Question', name: 'How many files can I convert at once?', acceptedAnswer: { '@type': 'Answer', text: 'You can add multiple audio files and convert them all at once. The tool processes each file and lets you download all converted files.' } },
    { '@type': 'Question', name: 'Will audio quality be lost during conversion?', acceptedAnswer: { '@type': 'Answer', text: 'Lossless formats (WAV, FLAC) maintain perfect quality. Lossy formats (MP3, AAC) may have minimal compression. Converting from lossy to lossless won\'t recover lost quality.' } },
    { '@type': 'Question', name: 'Is the batch converter free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no limits, no watermark. Convert as many audio files as you need.' } },
    { '@type': 'Question', name: 'Are my audio files uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'All processing happens entirely in your browser. Audio files are never uploaded to any server, keeping your files completely private.' } },
    { '@type': 'Question', name: 'What is the best format for different uses?', acceptedAnswer: { '@type': 'Answer', text: 'MP3 for general use and sharing. WAV for professional audio editing. FLAC for lossless archival. AAC for Apple devices. OGG for web and open-source projects.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Batch Convert Audio Files Online Free', totalTime: 'PT1M', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload Audio Files', text: 'Drag and drop multiple audio files or click to select them from your device.' }, { '@type': 'HowToStep', position: 2, name: 'Choose Output Format', text: 'Select the target format: MP3, WAV, AAC, OGG, or FLAC.' }, { '@type': 'HowToStep', position: 3, name: 'Download Converted Files', text: 'Click convert and download all your converted audio files instantly.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Audio Tools', item: `${SITE}/category/audio-tools` }, { '@type': 'ListItem', position: 3, name: 'Audio Batch Converter', item: TOOL }] },
}

export default function AudioBatchConverterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="Audio Batch Converter"
          subtitle="Convert Multiple Audio Files Free Online"
          description="Batch convert multiple audio files between MP3, WAV, AAC, OGG, and FLAC formats in your browser. No uploads, no signup, no watermark."
          rating={4.7} reviews="5.8K+ Reviews"
          category="Audio Tools" categorySlug="audio-tools" slug="audio-batch-converter"
          iconBg="#ffedd5" iconColor="#ea580c"
        />
        <SimpleAdSlots position="top" />
        <AudioBatchConverterClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Files</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV/AAC</span><span className="j2p-stat-lbl">Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Batch</span><span className="j2p-stat-lbl">Process</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Audio Batch Converter">
          <div className="j2p-seo-content">
            <h2 id="about">Audio Batch Converter — Convert Multiple Audio Files at Once Free</h2>
            <p>Convert multiple audio files simultaneously to MP3, WAV, AAC, OGG and FLAC. Save hours of manual conversion — process your entire music library in one batch.</p>
            <h3 id="usecases">Common Use Cases for Audio Batch Converter</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎵', title: 'Music Library', description: 'Convert entire album folders from FLAC to MP3 for portable device storage.' },
                { icon: '📱', title: 'Mobile Upload', description: 'Batch convert WAV recordings to compressed MP3 for phone storage savings.' },
                { icon: '🎙️', title: 'Podcast Production', description: 'Convert raw recordings from multiple formats to consistent MP3 output.' },
                { icon: '🎬', title: 'Video Production', description: 'Extract and convert audio from multiple video files simultaneously.' },
                { icon: '💾', title: 'Archive', description: 'Batch convert legacy audio formats to modern AAC or MP3 for long-term storage.' },
                { icon: '📤', title: 'Platform Upload', description: 'Convert audio files to the specific format required by streaming platforms.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks
          title="How to Batch Convert Audio Files in 3 Steps"
          subtitle="Convert multiple audio files in under a minute"
          steps={[
            { number: '1', title: 'Upload Your Audio Files', description: 'Drag and drop multiple audio files or click to browse. Supports MP3, WAV, AAC, OGG, and FLAC.' },
            { number: '2', title: 'Select Output Format', description: 'Choose your desired output audio format. All files in the batch will be converted to the same format.' },
            { number: '3', title: 'Download Converted Files', description: 'Hit convert and download all converted audio files instantly — individually or as a batch.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Audio Batch Converter?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Audio Tools"
          tools={[
            { name: 'Audio Converter', description: 'Convert single audio files to any format', slug: 'audio-converter' },
            { name: 'Audio Trimmer', description: 'Trim and cut audio files online', slug: 'audio-trimmer' },
            { name: 'MP3 Cutter', description: 'Cut and split MP3 files free', slug: 'mp3-cutter' },
            { name: 'Noise Remover', description: 'Remove background noise from audio', slug: 'noise-remover' },
            { name: 'Audio Normalizer', description: 'Normalize audio volume levels', slug: 'audio-normalizer' },
            { name: 'Audio Fade Effects', description: 'Add fade in/out to audio files', slug: 'audio-fade-effects' },
          ]}
        />
        <FAQ
          title="Audio Batch Converter — Frequently Asked Questions"
          faqs={[
            { question: 'Which audio formats can I batch convert?', answer: 'MP3, WAV, AAC, OGG, and FLAC. Convert between any of these formats in bulk.' },
            { question: 'How many files can I convert at once?', answer: 'You can add multiple audio files and convert them all at once in a single batch.' },
            { question: 'Will audio quality be lost during conversion?', answer: 'Lossless formats (WAV, FLAC) maintain perfect quality. Lossy formats (MP3, AAC) apply compression. Converting from lossy to lossless won\'t restore lost quality.' },
            { question: 'Is the audio batch converter free?', answer: '100% free forever. No account, no limits, no watermark. Convert as many audio files as you need.' },
            { question: 'Are my audio files uploaded to a server?', answer: 'No — all processing happens in your browser. Your audio files are never uploaded anywhere.' },
            { question: 'What is the best audio format for streaming?', answer: 'MP3 is the most widely supported for streaming. AAC offers better quality at similar file sizes for Apple devices.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Audio & Media Tools" subtitle="Audio converters, trimmers, noise removers and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
