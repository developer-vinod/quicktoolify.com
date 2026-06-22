import { Metadata } from 'next';
import MP3CutterClient from './MP3CutterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'MP3 Cutter | Trim Audio Segments Online',
  description: 'Cut and trim MP3 audio segments online. Extract specific parts from audio files. Free MP3 trimmer with instant preview.',
  keywords: 'mp3 cutter, trim audio, audio cutter, mp3 trimmer, trim mp3 online',
  openGraph: {
    title: 'MP3 Cutter',
    description: 'Trim and cut audio segments instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/mp3-cutter',
  },
};

const faqs = [
  {
    question: 'What audio formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, WebM and other common audio formats are supported.',
  },
  {
    question: 'How do I cut audio?',
    answer: 'Upload audio, set start and end times in seconds, then click "Cut Audio". The tool will extract that segment for you.',
  },
  {
    question: 'Can I preview before cutting?',
    answer: 'Yes, the audio player shows the full track. You can play and check which part you want to cut before processing.',
  },
  {
    question: 'Does cutting affect audio quality?',
    answer: 'No, the original audio quality is preserved. Cutting only extracts the desired segment without re-encoding.',
  },
  {
    question: 'What file size limits exist?',
    answer: 'Files up to 100MB are supported. Very large files may take longer to process.',
  },
];

export default function MP3CutterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="MP3 Cutter"
        subtitle="Trim and cut audio segments instantly"
        description="Trim and cut audio segments from MP3 and other audio files. Extract specific parts instantly. Perfect for ringtones, podcasts, and music editing."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="mp3-cutter"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <MP3CutterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Support for multiple audio formats</li>
          <li>✓ Precise time-based trimming</li>
          <li>✓ Real-time audio preview</li>
          <li>✓ No quality loss</li>
          <li>✓ Fast processing</li>
          <li>✓ Download instantly</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
