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

export default function TextSentimentPage() {
  return (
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
  )
}
