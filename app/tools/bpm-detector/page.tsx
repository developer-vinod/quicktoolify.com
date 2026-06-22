import { Metadata } from 'next';
import BPMDetectorClient from './BPMDetectorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'BPM Detector | Detect Song Tempo Online',
  description: 'Detect BPM (beats per minute) in music. Analyze song tempo instantly. Music production tool for DJs and producers.',
  keywords: 'bpm detector, detect bpm, song tempo, beat detection, bpm analyzer',
  openGraph: {
    title: 'BPM Detector',
    description: 'Detect song tempo and BPM instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/bpm-detector',
  },
};

const faqs = [
  {
    question: 'What is BPM?',
    answer: 'BPM (Beats Per Minute) measures how many beats occur in one minute. Higher BPM = faster tempo, lower BPM = slower tempo.',
  },
  {
    question: 'What BPM ranges are typical?',
    answer: 'Ballads: 60-90 BPM | Pop/Rock: 100-130 BPM | Dance/EDM: 120-150 BPM | Drum & Bass: 160-180+ BPM',
  },
  {
    question: 'How accurate is BPM detection?',
    answer: 'Accuracy depends on how clear and consistent the beat is. Songs with strong, steady beats are detected more accurately.',
  },
  {
    question: 'What audio formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, WebM and other common audio formats are supported.',
  },
  {
    question: 'Can I use this for DJing?',
    answer: 'Yes, BPM detection is useful for DJing, beatmatching, and music production to match tempos.',
  },
];

export default function BPMDetectorPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="BPM Detector"
        subtitle="Detect song tempo and BPM instantly"
        description="Detect song beats per minute (BPM) and tempo instantly. Analyze music for DJing, production, and fitness. Free online BPM analyzer."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="bpm-detector"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <BPMDetectorClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Accurate BPM detection</li>
          <li>✓ Genre identification</li>
          <li>✓ Tempo classification</li>
          <li>✓ Time signature detection</li>
          <li>✓ Confidence percentage</li>
          <li>✓ Instant analysis</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
