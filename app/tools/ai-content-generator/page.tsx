import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AIContentGeneratorClient from './aicontentgeneratorclient'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Content Generator - Generate Articles & Blog Posts Free | QuickToolify',
  description: '✅ AI Content Generator Free Online: Create SEO-optimized content instantly with AI. Generate blog posts, articles and long-form copy for your website. No signup, 100% free.',
  keywords: [
    'ai content generator',
    'blog content generator',
    'article generator',
    'write article with ai',
    'quicktoolify ai content'
  ].join(', '),
  openGraph: {
    title: 'AI Content Generator - Free Online | QuickToolify',
    description: '✅ Generate SEO-friendly articles and website content instantly with AI. Free, no signup.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-content-generator',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=AI%20Content%20Generator&category=AI%20Writing&color=%238b5cf6&emoji=%F0%9F%A4%96', width: 1200, height: 630, alt: 'AI Content Generator — Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Content Generator - Free Online | QuickToolify',
    description: '✅ Generate SEO-friendly articles and website content instantly with AI. Free, no signup.',
    images: ['https://www.quicktoolify.com/api/og?title=AI%20Content%20Generator&category=AI%20Writing&color=%238b5cf6&emoji=%F0%9F%A4%96'],
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ai-content-generator' },
}


const _appSchema_ai_content_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Content Generator',
  url: 'https://www.quicktoolify.com/tools/ai-content-generator',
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

const _faqSchema_ai_content_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Content Generator?", acceptedAnswer: { '@type': 'Answer', text: "The AI Content Generator is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Content Generator free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Content Generator is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Content Generator?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Content Generator?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Content Generator on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Content Generator is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Content Generator add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Content Generator is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ai_content_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Content Generator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Content Generator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-content-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Content Generator requires.", url: 'https://www.quicktoolify.com/tools/ai-content-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-content-generator' }
  ],
};

const _breadcrumbSchema_ai_content_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Content Generator", item: 'https://www.quicktoolify.com/tools/ai-content-generator' },
  ],
};

export default function AIContentGeneratorPage() {
  return (
    <>
      <ToolLayout activeCategorySlug="ai-writer-tools">
      <ToolHeader
        title="AI Content Generator"
        subtitle="Generate SEO-ready articles and long-form content"
        description="Create blog posts, website articles, product content and more with AI. Perfect for marketers, entrepreneurs, and writers."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-content-generator"
        iconBg="#fee2e2"
        iconColor="#ef4444"
      />
      <SimpleAdSlots position="top" />
      <AIContentGeneratorClient />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
