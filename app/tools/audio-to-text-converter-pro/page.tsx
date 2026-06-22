import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AudioToTextClient from './audiototextclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Audio to Text Converter - Speech Recognition Tool',
  description: 'Convert audio to text instantly. AI-powered speech recognition for MP3, WAV, M4A files. Accurate transcription in seconds.',
  keywords: 'audio to text, speech recognition, audio transcription, convert audio to text, voice to text',
  openGraph: {
    title: 'Audio to Text Converter',
    description: 'Convert speech to text with AI transcription',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/audio-to-text-converter-pro',
  },
}

const faqs = [
  {
    question: 'What audio formats are supported?',
    answer: 'MP3, WAV, M4A, OGG, WebM, and most common audio formats are supported.',
  },
  {
    question: 'How accurate is the transcription?',
    answer: 'Our AI achieves 95%+ accuracy with clear audio. Accuracy depends on audio quality.',
  },
  {
    question: 'What\is the file size limit?',
    answer: 'Up to 25MB audio files can be transcribed. Larger files require splitting.',
  },
]

export default function AudioToTextConverterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Audio to Text Converter"
        subtitle="Convert speech to text with AI"
        description="Advanced speech recognition tool. Convert audio files to text instantly. Perfect for transcription, notes, and documentation."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="audio-to-text-converter-pro"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AudioToTextClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
