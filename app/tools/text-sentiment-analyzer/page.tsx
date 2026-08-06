import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import TextSentimentAnalyzerClient from './TextSentimentAnalyzerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/text-sentiment-analyzer`;

export const metadata: Metadata = {
  title: 'Text Sentiment Analyzer   -   Detect Emotional Tone Free',
  description: 'Analyze text sentiment and emotional tone with AI. Get instant sentiment analysis, emotions detected, and actionable insights. Free online sentiment ana...',
  keywords: 'sentiment analyzer, emotion detection, text sentiment analysis, emotional tone checker, AI sentiment analysis free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Text Sentiment Analyzer   -   Detect Emotional Tone | QuickToolify',
    description: 'Instantly analyze text sentiment and emotional tone with AI. Detect positive, negative, neutral, or mixed sentiments.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Text Sentiment Analyzer   -   Detect Emotional Tone',
    description: 'Analyze text for sentiment and emotional tone with AI. Powered by Groq API.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'What is sentiment analysis?',
    answer: 'Sentiment analysis is the process of determining whether text is positive, negative, neutral, or mixed. It helps understand the emotional tone and intent behind words.',
  },
  {
    question: 'How accurate is this sentiment analyzer?',
    answer:
      'This tool uses AI to analyze sentiment with high accuracy. It detects emotional tones, key phrases, and provides detailed insights about the emotional content of your text.',
  },
  {
    question: 'What are emotional tones?',
    answer:
      'Emotional tones are specific feelings or emotions detected in the text, such as joy, sadness, anger, or fear. This tool identifies and scores multiple emotional tones.',
  },
  {
    question: 'Can I analyze multiple texts?',
    answer: 'Yes, you can paste new text and analyze as many pieces of content as you need.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Text Sentiment Analyzer',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Analyze text sentiment and emotional tone with AI.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];

export default function TextSentimentAnalyzerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          title="Text Sentiment Analyzer"
          subtitle="Detect Emotional Tone & Sentiment"
          description="Analyze text sentiment and emotional tone with AI. Get detailed insights about positive, negative, neutral, or mixed sentiments."
          rating={4.8}
          reviews="650+ Reviews"
          category="Text Tools"
          categorySlug="text-tools"
          slug="text-sentiment-analyzer"
          iconBg="#fce7f3"
          iconColor="#ec4899"
        />

        <SimpleAdSlots position="top" />
        <TextSentimentAnalyzerClient />
        <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Understand Text Sentiment and Emotional Tone</h2>
            <p>
              Our <strong>Text Sentiment Analyzer</strong> powered by AI uses advanced natural language processing to analyze
              the emotional tone and sentiment of your text. Whether you're analyzing customer feedback, social media posts,
              or any written content, get instant insights into the emotional meaning behind the words.
            </p>

            <h3>What the analyzer detects</h3>
            <ul>
              <li>Overall sentiment (positive, negative, neutral, mixed)</li>
              <li>Emotional tones and specific feelings</li>
              <li>Confidence scores for accuracy</li>
              <li>Key phrases and emotional indicators</li>
              <li>Actionable suggestions</li>
            </ul>

            <h3>Use cases for sentiment analysis</h3>
            <ul>
              <li>Analyze customer reviews and feedback</li>
              <li>Monitor social media sentiment</li>
              <li>Evaluate brand perception</li>
              <li>Improve customer service responses</li>
              <li>Research public opinion on topics</li>
            </ul>
          </div>
        </section>

        <FAQ faqs={faqs} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
