import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AISalesColorClient from './aisalescopyclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Sales Copy Generator - Persuasive Content',
  description: 'Generate persuasive sales copy that converts. Create compelling marketing content for ads, landing pages, and sales emails.',
  keywords: 'sales copy generator, copywriting AI, persuasive copy, marketing copy, sales content',
  openGraph: {
    title: 'AI Sales Copy Generator',
    description: 'Create persuasive sales copy that increases conversions',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-sales-copy-generator',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ai-sales-copy-generator' },
}


const _appSchema_ai_sales_copy_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Sales Copy Generator - Persuasive Content',
  url: 'https://www.quicktoolify.com/tools/ai-sales-copy-generator',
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

const _faqSchema_ai_sales_copy_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Sales Copy Generator - Persuasive Content?", acceptedAnswer: { '@type': 'Answer', text: "The AI Sales Copy Generator - Persuasive Content is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Sales Copy Generator - Persuasive Content free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Sales Copy Generator - Persuasive Content is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Sales Copy Generator - Persuasive Content?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Sales Copy Generator - Persuasive Content?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Sales Copy Generator - Persuasive Content on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Sales Copy Generator - Persuasive Content is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Sales Copy Generator - Persuasive Content add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Sales Copy Generator - Persuasive Content is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ai_sales_copy_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Sales Copy Generator - Persuasive Content Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Sales Copy Generator - Persuasive Content. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-sales-copy-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Sales Copy Generator - Persuasive Content requires.", url: 'https://www.quicktoolify.com/tools/ai-sales-copy-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-sales-copy-generator' }
  ],
};

const _breadcrumbSchema_ai_sales_copy_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Sales Copy Generator - Persuasive Content", item: 'https://www.quicktoolify.com/tools/ai-sales-copy-generator' },
  ],
};

export default function AISalesCopyGeneratorPage() {
  return (
    <>
      <ToolLayout>
      <ToolHeader
        title="AI Sales Copy Generator"
        subtitle="Create persuasive sales copy that converts"
        description="Generate compelling sales copy for ads, landing pages, emails, and more. Increase conversions with AI-powered persuasive writing."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-sales-copy-generator"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AISalesColorClient />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
