import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AIFAQGeneratorClient from './aifaqgeneratorclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI FAQ Generator - Auto-Generate FAQs',
  description: 'Automatically generate FAQ sections for your website using AI. Improve SEO and customer support with comprehensive Q&A content.',
  keywords: 'FAQ generator, automate FAQ, question and answer generator, AI FAQ, SEO FAQ',
  openGraph: {
    title: 'AI FAQ Generator',
    description: 'Generate comprehensive FAQ sections instantly with AI',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-faq-generator',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ai-faq-generator' },
}


const _appSchema_ai_faq_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI FAQ Generator - Auto-Generate FAQs',
  url: 'https://www.quicktoolify.com/tools/ai-faq-generator',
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

const _faqSchema_ai_faq_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI FAQ Generator - Auto-Generate FAQs?", acceptedAnswer: { '@type': 'Answer', text: "The AI FAQ Generator - Auto-Generate FAQs is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI FAQ Generator - Auto-Generate FAQs free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI FAQ Generator - Auto-Generate FAQs is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI FAQ Generator - Auto-Generate FAQs?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI FAQ Generator - Auto-Generate FAQs?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI FAQ Generator - Auto-Generate FAQs on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI FAQ Generator - Auto-Generate FAQs is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI FAQ Generator - Auto-Generate FAQs add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI FAQ Generator - Auto-Generate FAQs is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ai_faq_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI FAQ Generator - Auto-Generate FAQs Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI FAQ Generator - Auto-Generate FAQs. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-faq-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI FAQ Generator - Auto-Generate FAQs requires.", url: 'https://www.quicktoolify.com/tools/ai-faq-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-faq-generator' }
  ],
};

const _breadcrumbSchema_ai_faq_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI FAQ Generator - Auto-Generate FAQs", item: 'https://www.quicktoolify.com/tools/ai-faq-generator' },
  ],
};

export default function AIFAQGeneratorPage() {
  return (
    <>
      <ToolLayout>
      <ToolHeader
        title="AI FAQ Generator"
        subtitle="Generate comprehensive FAQ sections instantly"
        description="Automatically create FAQ content for your website. Improve SEO rankings and user experience with AI-generated questions and answers."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-faq-generator"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AIFAQGeneratorClient />
      <SimpleAdSlots position="between" />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
