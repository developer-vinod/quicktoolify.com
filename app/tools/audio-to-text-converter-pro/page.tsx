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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/audio-to-text-converter-pro' },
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


const _appSchema_audio_to_text_converter_pro = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Audio to Text Converter - Speech Recognition Tool',
  url: 'https://www.quicktoolify.com/tools/audio-to-text-converter-pro',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_audio_to_text_converter_pro = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Audio to Text Converter - Speech Recognition Tool?", acceptedAnswer: { '@type': 'Answer', text: "The Audio to Text Converter - Speech Recognition Tool is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Audio to Text Converter - Speech Recognition Tool free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Audio to Text Converter - Speech Recognition Tool is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Audio to Text Converter - Speech Recognition Tool?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Audio to Text Converter - Speech Recognition Tool?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Audio to Text Converter - Speech Recognition Tool on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Audio to Text Converter - Speech Recognition Tool is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Audio to Text Converter - Speech Recognition Tool add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Audio to Text Converter - Speech Recognition Tool is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_audio_to_text_converter_pro = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Audio to Text Converter - Speech Recognition Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Audio to Text Converter - Speech Recognition Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/audio-to-text-converter-pro' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Audio to Text Converter - Speech Recognition Tool requires.", url: 'https://www.quicktoolify.com/tools/audio-to-text-converter-pro' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/audio-to-text-converter-pro' }
  ],
};

const _breadcrumbSchema_audio_to_text_converter_pro = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Audio to Text Converter - Speech Recognition Tool", item: 'https://www.quicktoolify.com/tools/audio-to-text-converter-pro' },
  ],
};

export default function AudioToTextConverterPage() {
  return (
    <>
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
  </>
  )
}
