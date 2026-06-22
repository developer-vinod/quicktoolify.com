import { Metadata } from 'next';
import AudioEffectsClient from './AudioEffectsClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Audio Effects Tool | Apply Reverb, Echo & More',
  description: 'Apply professional audio effects to your audio files. Add reverb, echo, distortion, delay, and flanger effects. Free online audio effects tool.',
  keywords: 'audio effects, reverb, echo, distortion, delay, flanger, audio processor',
  openGraph: {
    title: 'Audio Effects Tool',
    description: 'Apply professional audio effects instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/audio-effects',
  },
};

const faqs = [
  {
    question: 'What audio effects can I apply?',
    answer: 'You can apply reverb, echo, distortion, delay, and flanger effects to your audio files.',
  },
  {
    question: 'How do I use the audio effects tool?',
    answer: 'Upload your audio file, select the effect type, adjust the intensity, and click Apply Audio Effect.',
  },
  {
    question: 'What audio formats are supported?',
    answer: 'Most common audio formats are supported including MP3, WAV, OGG, M4A, and FLAC.',
  },
  {
    question: 'Can I apply multiple effects?',
    answer: 'You can apply one effect at a time. For multiple effects, download the result and upload it again.',
  },
  {
    question: 'Will audio quality be affected?',
    answer: 'The audio quality is preserved. Effects are applied digitally without quality loss.',
  },
];

export default function AudioEffectsPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Audio Effects Tool"
        subtitle="Apply professional effects to your audio"
        description="Add reverb, echo, distortion, delay, and flanger effects to your audio files. Perfect for music production, podcasts, and content creation."
        category="Audio Tools"
        categorySlug="audio-tools"
      />
        <SimpleAdSlots position="top" />
      <AudioEffectsClient />
      <FAQ faqList={faqs} />
    </ToolLayout>
  );
}
