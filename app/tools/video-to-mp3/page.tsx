import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import VideoToMp3Client from './VideoToMp3Client'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/video-to-mp3`

export const metadata: Metadata = {
  title: 'Video to MP3 Converter — Extract Audio from Video Online Free | QuickToolify',
  description:
    'Extract MP3 audio from MP4, MOV or WEBM videos online free. High quality MP3 output, no signup, no upload required. Convert video to MP3 in your browser in seconds.',
  openGraph: {
    title: 'Video to MP3 Converter — Extract Audio from Video Online Free',
    description: 'Convert MP4 to MP3, MOV to MP3 or WEBM to MP3 quickly in your browser. No uploads, private and fast.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [
      { url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify Video to MP3' },
    ],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Video to MP3 Converter',
  description: 'Extract MP3 audio from video files (MP4, MOV, WEBM) online for free. Browser-based conversion, no upload.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function VideoToMp3Page() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="Video to MP3 Converter"
          subtitle="Extract MP3 audio from MP4, MOV or WEBM files — Free & Private"
          description="Extract high-quality MP3 audio from your video files directly in the browser. No uploads, no signup, unlimited conversions."
          rating={4.8}
          reviews="5K+ Reviews"
          category="Audio Tools"
          categorySlug="audio-tools"
          slug="video-to-mp3"
          iconBg="#fff7ed"
          iconColor="#d97706"
        />

        <SimpleAdSlots position="top" />

        <VideoToMp3Client />

        <SimpleAdSlots position="between" />

        <HowItWorks
          title="How to Extract MP3 from Video"
          subtitle="3 simple steps — upload, extract, download"
          steps={[
            { number: '1', title: 'Upload Video', description: 'Choose an MP4, MOV or WEBM file from your device.' },
            { number: '2', title: 'Extract Audio', description: 'Our browser-based converter extracts a high-quality MP3.' },
            { number: '3', title: 'Download MP3', description: 'Save the MP3 file and use it anywhere — podcasts, music, lectures.' },
          ]}
        />

        <SimpleAdSlots position="middle" />


        <WhyChoose title="Why QuickToolify Video to MP3 Converter is #1" />
        <RelatedTools title="More Conversion Tools" tools={[{ name: 'MP4 to GIF', description: 'Convert videos to animated GIFs', slug: 'mp4-to-gif' }, { name: 'YouTube Downloader', description: 'Download videos from YouTube', slug: 'youtube-downloader' }]} />
        <FAQ title="Video to MP3 Converter FAQ" subtitle="Common questions about audio extraction" faqs={[
          { question: 'How do I extract MP3 from a video?', answer: 'Upload your video file (MP4/MOV/WEBM), select bitrate, and click Convert. Your MP3 downloads instantly.' },
          { question: 'What bitrate should I use?', answer: 'Use 192 kbps for high quality. 128 kbps is standard, 256 kbps is for maximum quality.' },
          { question: 'What video formats are supported?', answer: 'We support MP4, MOV, WEBM and most common video formats up to 200MB.' },
        ]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  )
}
