import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AISummarizerClient from './aisummarizerclient'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Summarizer - Condense Articles & Notes Free | QuickToolify',
  description: '✅ AI Summarizer Free Online: Summarize long articles, reports, and text into concise key points quickly using AI. No signup, 100% free.',
  keywords: [
    'ai summarizer',
    'text summarizer',
    'summarize article',
    'summary generator',
    'quicktoolify ai summarizer'
  ].join(', '),
  openGraph: {
    title: 'AI Summarizer - Free Online | QuickToolify',
    description: '✅ Summarize long text into concise overviews and key takeaways with AI. Free, no signup.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-summarizer',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=AI%20Summarizer&category=AI%20Writing&color=%238b5cf6&emoji=%F0%9F%A4%96', width: 1200, height: 630, alt: 'AI Summarizer — Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Summarizer - Free Online | QuickToolify',
    description: '✅ Summarize long text into concise overviews and key takeaways with AI. Free, no signup.',
    images: ['https://www.quicktoolify.com/api/og?title=AI%20Summarizer&category=AI%20Writing&color=%238b5cf6&emoji=%F0%9F%A4%96'],
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ai-summarizer' },
}


const _appSchema_ai_summarizer = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Summarizer',
  url: 'https://www.quicktoolify.com/tools/ai-summarizer',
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

const _faqSchema_ai_summarizer = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Summarizer?", acceptedAnswer: { '@type': 'Answer', text: "The AI Summarizer is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Summarizer free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Summarizer is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Summarizer?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Summarizer?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Summarizer on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Summarizer is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Summarizer add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Summarizer is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ai_summarizer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Summarizer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Summarizer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-summarizer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Summarizer requires.", url: 'https://www.quicktoolify.com/tools/ai-summarizer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-summarizer' }
  ],
};

const _breadcrumbSchema_ai_summarizer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Summarizer", item: 'https://www.quicktoolify.com/tools/ai-summarizer' },
  ],
};

export default function AISummarizerPage() {
  return (
    <>
      <ToolLayout activeCategorySlug="ai-writer-tools">
      <ToolHeader
        title="AI Summarizer"
        subtitle="Turn long text into concise summaries"
        description="Create quick summaries, article takeaways, and bullet-point overviews from long-form content with AI."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-summarizer"
        iconBg="#fee2e2"
        iconColor="#ef4444"
      />
      <SimpleAdSlots position="top" />
      <AISummarizerClient />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
