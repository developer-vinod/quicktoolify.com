import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import TextSentimentClient from './textsentimentclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Text Sentiment Analyzer - Analyze Emotions in Text',
  description: 'Free text sentiment analyzer. Detect emotions, analyze tone, and understand sentiment in any text instantly.',
  keywords: 'sentiment analyzer, emotion detection, text analyzer, sentiment analysis, tone detector',
  openGraph: {
    title: 'Text Sentiment Analyzer',
    description: 'Analyze emotions and sentiment in text',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer-advanced',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer-advanced' },
}

const faqs = [
  {
    question: 'How does sentiment analysis work?',
    answer: 'Uses AI to analyze text and classify emotions as positive, negative, or neutral based on keywords and context.',
  },
  {
    question: 'What are typical use cases?',
    answer: 'Social media monitoring, customer feedback analysis, content moderation, and brand sentiment tracking.',
  },
]


const _appSchema_text_sentiment_analyzer_advanced = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Text Sentiment Analyzer - Analyze Emotions in Text',
  url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer-advanced',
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

const _faqSchema_text_sentiment_analyzer_advanced = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Text Sentiment Analyzer - Analyze Emotions in Text?", acceptedAnswer: { '@type': 'Answer', text: "The Text Sentiment Analyzer - Analyze Emotions in Text is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Text Sentiment Analyzer - Analyze Emotions in Text free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Text Sentiment Analyzer - Analyze Emotions in Text is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Text Sentiment Analyzer - Analyze Emotions in Text?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Text Sentiment Analyzer - Analyze Emotions in Text?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Text Sentiment Analyzer - Analyze Emotions in Text on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Text Sentiment Analyzer - Analyze Emotions in Text is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Text Sentiment Analyzer - Analyze Emotions in Text add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Text Sentiment Analyzer - Analyze Emotions in Text is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_text_sentiment_analyzer_advanced = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Text Sentiment Analyzer - Analyze Emotions in Text Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Text Sentiment Analyzer - Analyze Emotions in Text. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer-advanced' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Text Sentiment Analyzer - Analyze Emotions in Text requires.", url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer-advanced' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer-advanced' }
  ],
};

const _breadcrumbSchema_text_sentiment_analyzer_advanced = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "Text Sentiment Analyzer - Analyze Emotions in Text", item: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer-advanced' },
  ],
};

export default function TextSentimentPage() {
  return (
    <>
      <ToolLayout>
      <ToolHeader
        title="Text Sentiment Analyzer"
        subtitle="Analyze emotions in text instantly"
        description="Advanced sentiment analysis tool. Detect positive, negative, and neutral emotions in any text."
        category="Text Tools"
        categorySlug="text-tools"
        slug="text-sentiment-analyzer-advanced"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <TextSentimentClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
