import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import TextToSpeechClient from './texttospeechclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Text to Speech Converter - Natural Voice Online',
  description: 'Convert text to speech with natural voices. Multiple languages, adjustable speed and pitch. Free online text-to-speech tool with no sign-up required.',
  keywords: 'text to speech, text to voice, tts converter, speech synthesis, read text aloud',
  openGraph: {
    title: 'Free Text to Speech Converter',
    description: 'Convert any text to natural speech with multiple voices and languages.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/text-to-speech',
  },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Text to Speech Converter',
  description: 'Free online tool to convert text to speech with multiple languages and voice options.',
  url: 'https://www.quicktoolify.com/tools/text-to-speech',
  applicationCategory: 'Utility',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.6',
    ratingCount: '3840',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Enter Text',
    description: 'Type or paste any text you want to convert to speech.',
  },
  {
    number: '2',
    title: 'Choose Voice',
    description: 'Select your preferred voice, language, speed and pitch settings.',
  },
  {
    number: '3',
    title: 'Listen',
    description: 'Click Speak to hear your text in natural speech instantly.',
  },
]

const faqItems = [
  {
    question: 'How many voices are available?',
    answer: 'The number of voices varies by browser and operating system. Most modern browsers provide 10-50+ voices in different languages.',
  },
  {
    question: 'Can I adjust the speaking speed?',
    answer: 'Yes! You can set the speed from 0.5x (slower) to 2x (faster) to match your preference.',
  },
  {
    question: 'What languages are supported?',
    answer: 'We support multiple languages including English, Spanish, French, German, Mandarin, Japanese, and many more depending on your system.',
  },
  {
    question: 'Is this tool free?',
    answer: 'Yes, completely free! No sign-up, no login, no hidden charges. Use it as much as you want.',
  },
  {
    question: 'Does it work offline?',
    answer: 'Text-to-speech works partially offline. Most modern browsers have offline voice support, but some features require internet.',
  },
]

export default function Page() {
  return (
    <ToolLayout activeCategorySlug="text-tools">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema),
        }}
      />
      <ToolHeader
        title="Text to Speech Converter"
        subtitle="Convert text to natural speech with multiple voices"
        description="Transform any text into clear, natural-sounding speech instantly. Choose from multiple voices and languages."
        rating={4.6}
        reviews="3840"
        category="Text Tools"
        categorySlug="text-tools"
        slug="text-to-speech"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <TextToSpeechClient />
      <SimpleAdSlots position="between" />

      <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Use Our Text-to-Speech Tool?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🎧 Natural Voices</h3>
            <p>High-quality, natural-sounding voices in multiple languages and accents.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>⚙️ Full Control</h3>
            <p>Adjust speed, pitch, and voice to get the exact sound you want.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>🔒 Private & Secure</h3>
            <p>All processing happens in your browser. Your text is never stored or shared.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Text to Speech   –   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Word Counter', description: 'Count words and characters', slug: 'word-counter' }, { name: 'Text Case Converter', description: 'Convert text case styles', slug: 'text-case-converter' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Listen to Text Instantly" subtitle="Convert your text to natural speech in seconds!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  )
}
