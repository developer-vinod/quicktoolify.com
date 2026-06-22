import { Metadata } from 'next';
import AudioNormalizerClient from './AudioNormalizerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Audio Normalizer | Adjust Audio Levels',
  description: 'Normalize audio levels to standard loudness. Adjust volume for streaming, podcasts, and music. Free online audio normalizer.',
  keywords: 'audio normalizer, normalize audio, adjust volume, audio levels, loudness',
  openGraph: {
    title: 'Audio Normalizer',
    description: 'Normalize audio levels instantly to standard loudness',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/audio-normalizer',
  },
};

const faqs = [
  {
    question: 'What is audio normalization?',
    answer: 'Normalization adjusts audio volume to a standard loudness level. This ensures consistent volume across different audio files.',
  },
  {
    question: 'What loudness standards are available?',
    answer: 'YouTube (-16 LUFS), Broadcast (-14 LUFS), Podcasts (-23 LUFS), Music (-18 LUFS), and Legacy RMS standards.',
  },
  {
    question: 'What does LUFS mean?',
    answer: 'LUFS (Loudness Units relative to Full Scale) is a perceptual loudness measurement used in modern audio standards.',
  },
  {
    question: 'Why normalize audio?',
    answer: 'Normalization ensures consistent volume across multiple tracks, prevents clipping, and meets platform requirements.',
  },
  {
    question: 'Will normalization affect quality?',
    answer: 'No, normalization only adjusts volume levels. Audio quality and clarity are preserved.',
  },
];

export default function AudioNormalizerPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Audio Normalizer"
        subtitle="Adjust audio levels to standard loudness"
        description="Normalize audio levels to standard loudness for streaming platforms. Adjust volume for YouTube, podcasts, music. Perfect for content creators."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="audio-normalizer"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <AudioNormalizerClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Multiple loudness standards</li>
          <li>✓ YouTube, Podcast, Music presets</li>
          <li>✓ No clipping guarantee</li>
          <li>✓ Preserve audio quality</li>
          <li>✓ Batch processing potential</li>
          <li>✓ Instant processing</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
