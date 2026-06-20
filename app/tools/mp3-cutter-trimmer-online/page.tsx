import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import MP3CutterClient from './mp3cutterclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'MP3 Cutter - Trim & Cut MP3 Songs Online Free',
  description: 'Free online MP3 cutter. Trim, cut, and edit MP3 audio files. Extract parts of songs, create ringtones, and edit podcasts instantly.',
  keywords: 'MP3 cutter, trim MP3, cut audio, audio trimmer, MP3 editor, ringtone maker',
  openGraph: {
    title: 'MP3 Cutter',
    description: 'Cut and trim MP3 files online for free',
    type: 'website',
    url: 'https://quicktoolify.com/tools/mp3-cutter-trimmer-online',
  },
}

const faqs = [
  {
    question: 'Can I trim multiple MP3 files?',
    answer: 'Yes! Trim and cut multiple files at once for batch processing.',
  },
  {
    question: 'What file formats are supported?',
    answer: 'MP3, WAV, M4A, OGG, and WebM audio formats are all supported.',
  },
  {
    question: 'Can I export as different formats?',
    answer: 'Yes! Export your trimmed audio as MP3, WAV, OGG, or M4A.',
  },
]

export default function MP3CutterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="MP3 Cutter"
        subtitle="Trim and cut MP3 files online"
        description="Free MP3 cutter and audio trimmer. Cut songs, create ringtones, trim podcasts. No installation required."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="mp3-cutter-trimmer-online"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <MP3CutterClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
