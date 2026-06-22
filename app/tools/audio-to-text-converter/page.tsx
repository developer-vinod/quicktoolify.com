import { Metadata } from 'next';
import AudioToTextConverterClient from './AudioToTextConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Audio to Text Converter | Speech Recognition',
  description: 'Convert audio to text using AI speech recognition. Transcribe MP3, WAV files instantly. Support 10+ languages. Free online transcription tool.',
  keywords: 'audio to text, speech to text, transcriber, speech recognition, transcription',
  openGraph: {
    title: 'Audio to Text Converter',
    description: 'Convert speech to text instantly with AI',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/audio-to-text-converter',
  },
};

const faqs = [
  {
    question: 'What audio formats are supported?',
    answer: 'MP3, WAV, AAC, OGG, FLAC, M4A, WebM and other audio formats are supported. Maximum file size: 100MB.',
  },
  {
    question: 'How many languages are supported?',
    answer: 'English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Chinese, and Hindi are supported.',
  },
  {
    question: 'How accurate is the transcription?',
    answer: 'Accuracy depends on audio quality and background noise. Clear audio typically results in 95%+ accuracy.',
  },
  {
    question: 'Can I download the transcription?',
    answer: 'Yes, you can copy the text to clipboard and download it as a text file for further editing.',
  },
  {
    question: 'Is the audio data kept private?',
    answer: 'Audio files are processed securely and deleted after transcription. Your data is not stored or shared.',
  },
];

export default function AudioToTextConverterPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Audio to Text Converter"
        subtitle="Convert speech to text with AI recognition"
        description="Convert speech to text instantly using advanced AI recognition. Support 10+ languages. Perfect for transcribing podcasts, interviews, and meetings."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="audio-to-text"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <AudioToTextConverterClient />
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ AI-powered speech recognition</li>
          <li>✓ 10+ language support</li>
          <li>✓ High accuracy transcription</li>
          <li>✓ Copy to clipboard</li>
          <li>✓ Download as text file</li>
          <li>✓ Timestamp support</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
