import { Metadata } from 'next';
import NoiseRemoverClient from './NoiseRemoverClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Noise Remover | Remove Background Noise from Audio',
  description: 'Remove background noise from audio recordings. Reduce hiss, hum, and environmental noise. Free online noise removal tool.',
  keywords: 'noise remover, remove background noise, audio noise reduction, denoise audio',
  openGraph: {
    title: 'Noise Remover',
    description: 'Remove background noise from audio instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/noise-remover',
  },
};

const faqs = [
  {
    question: 'What types of noise can be removed?',
    answer: 'Background hum, white noise, hiss, fan noise, traffic sounds, and environmental noise can all be reduced.',
  },
  {
    question: 'Will noise removal affect my speech/music?',
    answer: 'Modern noise removal preserves the main audio content while reducing background noise. Higher intensity may affect quality more.',
  },
  {
    question: 'What is the best intensity setting?',
    answer: 'Light (25%) for subtle noise, Moderate (50%) for typical cases, Heavy (75%) for heavy noise. Maximum for extreme cases.',
  },
  {
    question: 'How long does noise removal take?',
    answer: 'Usually 1-5 minutes depending on file length and intensity. Longer files naturally take more time.',
  },
  {
    question: 'Can multiple passes improve results?',
    answer: 'Yes, you can download the cleaned audio and run it through again for even better results.',
  },
];

export default function NoiseRemoverPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Noise Remover"
        subtitle="Remove background noise from audio"
        description="Remove background noise from audio recordings. Advanced AI-powered noise reduction. Perfect for podcasts, voiceovers, and music recording."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="noise-remover"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <NoiseRemoverClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ AI-powered noise reduction</li>
          <li>✓ Adjustable intensity levels</li>
          <li>✓ Preserves speech and music</li>
          <li>✓ Multiple pass support</li>
          <li>✓ Real-time preview</li>
          <li>✓ Fast processing</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
