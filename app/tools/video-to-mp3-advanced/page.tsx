import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import VideoToMP3Client from './videomp3client'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Video to MP3 Converter - Extract Audio from Video',
  description: 'Convert any video to MP3 audio. Extract audio from YouTube, MP4, WebM, and more. Free online video to audio converter.',
  keywords: 'video to mp3, video to audio, YouTube to mp3, audio converter, video converter',
  openGraph: {
    title: 'Video to MP3 Converter',
    description: 'Convert videos to MP3 audio format instantly',
    type: 'website',
    url: 'https://quicktoolify.com/tools/video-to-mp3-advanced',
  },
}

const faqs = [
  {
    question: 'What video formats are supported?',
    answer: 'MP4, WebM, MOV, AVI, FLV, MKV, and most common video formats.',
  },
  {
    question: 'What is the file size limit?',
    answer: 'Convert videos up to 500MB. Larger files may take longer to process.',
  },
  {
    question: 'What audio quality options are available?',
    answer: 'Choose from 128kbps, 192kbps, 256kbps, and 320kbps bitrate quality.',
  },
  {
    question: 'Will conversion affect audio quality?',
    answer: 'Audio quality depends on your selected bitrate. Higher bitrate means better quality.',
  },
]

export default function VideoToMP3AdvancedPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Video to MP3 Converter"
        subtitle="Extract audio from videos instantly"
        description="Convert any video format to MP3. Extract audio from YouTube videos, MP4s, and more. Free, fast, and easy."
        category="Video Tools"
        categorySlug="video-tools"
        slug="video-to-mp3-advanced"
        iconBg="#cffafe"
        iconColor="#06b6d4"
      />
      <SimpleAdSlots position="top" />
      <VideoToMP3Client />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
