import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import Mp4ToGifClient from './Mp4ToGifClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/mp4-to-gif`

export const metadata: Metadata = {
  title: 'MP4 to GIF Converter   -   Convert Video to Animated GIF... | QuickToolify',
  description:
    'Convert MP4 videos to animated GIF online free. High-quality GIF creation from any video. No upload, browser-based, instant results. Perfect for social...',
  keywords: 'mp4 to gif, video to gif, convert video to gif, animated gif maker, gif converter',
  openGraph: {
    title: 'MP4 to GIF Converter   -   Convert Video to GIF Online Free',
    description: 'Create animated GIFs from MP4 videos instantly. No uploads, no signup, high-quality output.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'MP4 to GIF Converter' }],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MP4 to GIF Converter',
  description: 'Free online video to GIF converter. Convert MP4, WEBM or MOV videos to animated GIF format instantly.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function Mp4ToGifPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          title="MP4 to GIF Converter"
          subtitle="Convert Videos to Animated GIF   –   Free & Instant"
          description="Turn any video (MP4, WEBM, MOV) into a high-quality animated GIF. Perfect for social media, messaging, and web sharing."
          rating={4.8}
          reviews="2.1K+ Reviews"
          category="Video Tools"
          categorySlug="video-tools"
          slug="mp4-to-gif"
          iconBg="#fce7f3"
          iconColor="#ec4899"
        />

        <SimpleAdSlots position="top" />

        <Mp4ToGifClient />

        <SimpleAdSlots position="between" />

        <HowItWorks
          title="Convert MP4 to GIF in 3 Steps"
          subtitle="Create animated GIFs from any video"
          steps={[
            { number: '1', title: 'Upload Video', description: 'Choose an MP4, WEBM or MOV file from your device.' },
            { number: '2', title: 'Adjust GIF Settings', description: 'Set frame rate and quality for your animated GIF.' },
            { number: '3', title: 'Download GIF', description: 'Your GIF is ready instantly   –   share on social media or web.' },
          ]}
        />

        <SimpleAdSlots position="middle" />


        <WhyChoose title="Why QuickToolify MP4 to GIF Converter is #1" />
        <RelatedTools title="More Video Tools" tools={[{ name: 'Video to MP3', description: 'Extract MP3 audio from video', slug: 'video-to-mp3' }, { name: 'YouTube Downloader', description: 'Download videos from YouTube', slug: 'youtube-downloader' }]} />
        <FAQ title="MP4 to GIF Converter FAQ" subtitle="Common questions about video to GIF conversion" faqs={[
          { question: 'How do I convert an MP4 to GIF?', answer: 'Upload your MP4 file, adjust FPS and quality settings, then click Convert. Your GIF downloads instantly.' },
          { question: 'What FPS should I use for smooth animation?', answer: 'Use 10-15 FPS for smooth playback. Higher FPS creates larger files but smoother animation.' },
          { question: 'Why is my GIF file large?', answer: 'GIF quality and FPS affect file size. Lower quality or FPS settings create smaller files.' },
        ]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  )
}
