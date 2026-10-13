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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/text-to-speech' },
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


const _faqSchema_text_to_speech = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Free Text to Speech Converter?", acceptedAnswer: { '@type': 'Answer', text: "The Free Text to Speech Converter is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Free Text to Speech Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Free Text to Speech Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Free Text to Speech Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Free Text to Speech Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Free Text to Speech Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Free Text to Speech Converter is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Free Text to Speech Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Free Text to Speech Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_text_to_speech = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Free Text to Speech Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Free Text to Speech Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/text-to-speech' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Free Text to Speech Converter requires.", url: 'https://www.quicktoolify.com/tools/text-to-speech' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/text-to-speech' }
  ],
};

const _breadcrumbSchema_text_to_speech = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "Free Text to Speech Converter", item: 'https://www.quicktoolify.com/tools/text-to-speech' },
  ],
};

export default function Page() {
  return (
    <>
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

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">20+</span><span className="j2p-stat-lbl">Languages</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Natural</span><span className="j2p-stat-lbl">Voice</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3</span><span className="j2p-stat-lbl">Download</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About text-to-speech">
          <div className="j2p-seo-content">
            <h2 id="about">Text to Speech â€” Convert Text to Natural Speech Free Online</h2>
            <p>Convert any text to natural-sounding speech in 20+ languages and accents. Download as MP3. No signup, no limits.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

              <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Use Our Text-to-Speech Tool?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸŽ§ Natural Voices</h3>
            <p>High-quality, natural-sounding voices in multiple languages and accents.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>âš™ï¸ Full Control</h3>
            <p>Adjust speed, pitch, and voice to get the exact sound you want.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸ”’ Private & Secure</h3>
            <p>All processing happens in your browser. Your text is never stored or shared.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Text to Speech   â€“   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Word Counter', description: 'Count words and characters', slug: 'word-counter' }, { name: 'Text Case Converter', description: 'Convert text case styles', slug: 'text-case-converter' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Listen to Text Instantly" subtitle="Convert your text to natural speech in seconds!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  </>
  )
}
