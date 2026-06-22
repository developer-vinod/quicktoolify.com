import { Metadata } from 'next';
import VoiceModulatorClient from './VoiceModulatorClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Voice Modulator | Change Voice Pitch & Speed',
  description: 'Modulate and transform your voice with pitch and speed controls. Change voice type, adjust pitch, and modify speed. Free online voice modulator tool.',
  keywords: 'voice modulator, pitch shifter, voice changer, speed control, audio modification',
  openGraph: {
    title: 'Voice Modulator',
    description: 'Transform your voice instantly with pitch and speed controls',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/voice-modulator',
  },
};

const faqs = [
  {
    question: 'What voice types are available?',
    answer: 'You can choose from deep, high, robotic, female, and male voice types.',
  },
  {
    question: 'How does pitch adjustment work?',
    answer: 'Pitch can be adjusted from -12 to +12 semitones. Negative values lower the pitch, positive values raise it.',
  },
  {
    question: 'Can I speed up or slow down the audio?',
    answer: 'Yes, you can adjust speed from 0.5x to 2x the original speed.',
  },
  {
    question: 'What formats are supported?',
    answer: 'Most audio formats are supported including MP3, WAV, OGG, M4A, and FLAC.',
  },
  {
    question: 'Will voice modulation affect audio quality?',
    answer: 'The audio quality is preserved during modulation. Only the voice characteristics are changed.',
  },
];

export default function VoiceModulatorPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Voice Modulator"
        subtitle="Transform and change your voice"
        description="Modulate your voice by adjusting pitch, speed, and voice type. Perfect for content creators, voiceover artists, and audio enthusiasts."
        category="Audio Tools"
        categorySlug="audio-tools"
      />
        <SimpleAdSlots position="top" />
      <VoiceModulatorClient />
      <FAQ faqList={faqs} />
    </ToolLayout>
  );
}
