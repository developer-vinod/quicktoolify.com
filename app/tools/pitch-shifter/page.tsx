import { Metadata } from 'next';
import PitchShifterClient from './PitchShifterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Pitch Shifter | Change Audio Pitch Online',
  description: 'Change audio pitch instantly. Shift music pitch up or down by semitones. Perfect for singing practice and music editing.',
  keywords: 'pitch shifter, change pitch, pitch changer, audio pitch, music pitch',
  openGraph: {
    title: 'Pitch Shifter',
    description: 'Change audio pitch instantly without speed change',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/pitch-shifter',
  },
};

const faqs = [
  {
    question: 'What is a semitone?',
    answer: 'A semitone is 1/12 of an octave. 1 octave = 12 semitones. 1 octave = 2x frequency increase.',
  },
  {
    question: 'How much can I shift the pitch?',
    answer: 'You can shift pitch from -12 semitones (1 octave down) to +12 semitones (1 octave up).',
  },
  {
    question: 'Will pitch shifting change the speed?',
    answer: 'No, pitch shifting only changes frequency, not speed. The tempo and duration stay the same.',
  },
  {
    question: 'What formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, WebM and other common audio formats are supported.',
  },
  {
    question: 'Common pitch shifts for singing?',
    answer: '+2 to +5 semitones for higher female key, -2 to -5 semitones for lower male key.',
  },
];

export default function PitchShifterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Pitch Shifter"
        subtitle="Change audio pitch instantly"
        description="Change audio pitch instantly without affecting speed. Shift music pitch up or down by semitones. Perfect for singing practice and music editing."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="pitch-shifter"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <PitchShifterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Shift pitch up to 1 octave</li>
          <li>✓ Preserve original speed</li>
          <li>✓ Maintain audio quality</li>
          <li>✓ Real-time preview</li>
          <li>✓ Multiple format support</li>
          <li>✓ Instant download</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
