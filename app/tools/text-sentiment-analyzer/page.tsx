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
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Text%20Sentiment%20Analyzer&category=Text+Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F`, width: 1200, height: 630 }],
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


const _faqSchema_text_sentiment_analyzer = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Text Sentiment Analyzer?", acceptedAnswer: { '@type': 'Answer', text: "The Text Sentiment Analyzer is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Text Sentiment Analyzer free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Text Sentiment Analyzer is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Text Sentiment Analyzer?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Text Sentiment Analyzer?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Text Sentiment Analyzer on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Text Sentiment Analyzer is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Text Sentiment Analyzer add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Text Sentiment Analyzer is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_text_sentiment_analyzer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Text Sentiment Analyzer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Text Sentiment Analyzer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Text Sentiment Analyzer requires.", url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer' }
  ],
};

const _breadcrumbSchema_text_sentiment_analyzer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "Text Sentiment Analyzer", item: 'https://www.quicktoolify.com/tools/text-sentiment-analyzer' },
  ],
};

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

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About text-sentiment-analyzer">
          <div className="j2p-seo-content">
            <h2 id="about">Text Sentiment Analyzer â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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
