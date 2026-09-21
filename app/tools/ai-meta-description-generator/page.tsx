import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AIMetaDescriptionGeneratorClient from './aimetadescriptiongeneratorclient'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Meta Description Generator - SEO Descriptions',
  description: 'Generate SEO-optimized meta descriptions for your web pages using AI. Improve click-through rates and search rankings with compelling 155-160 character...',
  keywords: 'meta description generator, SEO description, AI description, search description, meta tag generator',
  openGraph: {
    title: 'AI Meta Description Generator',
    description: 'Create SEO-optimized meta descriptions instantly with AI',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-meta-description-generator',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ai-meta-description-generator' },
}

const faqs = [
  {
    question: 'What is a meta description?',
    answer: 'A meta description is an HTML attribute that summarizes a webpage\'s content in 155-160 characters. It appears below the page title in search results.',
  },
  {
    question: 'How does AI help generate meta descriptions?',
    answer: 'AI analyzes your content and creates compelling, keyword-rich descriptions optimized for search engines and user click-through.',
  },
  {
    question: 'Why is character count important?',
    answer: 'Google typically displays 155-160 characters on desktop and 120 characters on mobile. Keeping descriptions within this range ensures they display fully.',
  },
  {
    question: 'Can I edit the generated descriptions?',
    answer: 'Yes, you can fully customize any generated description before using it on your website.',
  },
  {
    question: 'Will this improve my SEO?',
    answer: 'Meta descriptions don\'t directly affect rankings, but well-written descriptions can improve click-through rates from search results, boosting traffic.',
  },
]


const _appSchema_ai_meta_description_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Meta Description Generator - SEO Descriptions',
  url: 'https://www.quicktoolify.com/tools/ai-meta-description-generator',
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

const _faqSchema_ai_meta_description_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Meta Description Generator - SEO Descriptions?", acceptedAnswer: { '@type': 'Answer', text: "The AI Meta Description Generator - SEO Descriptions is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Meta Description Generator - SEO Descriptions free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Meta Description Generator - SEO Descriptions is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Meta Description Generator - SEO Descriptions?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Meta Description Generator - SEO Descriptions?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Meta Description Generator - SEO Descriptions on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Meta Description Generator - SEO Descriptions is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Meta Description Generator - SEO Descriptions add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Meta Description Generator - SEO Descriptions is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ai_meta_description_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Meta Description Generator - SEO Descriptions Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Meta Description Generator - SEO Descriptions. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-meta-description-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Meta Description Generator - SEO Descriptions requires.", url: 'https://www.quicktoolify.com/tools/ai-meta-description-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-meta-description-generator' }
  ],
};

const _breadcrumbSchema_ai_meta_description_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Meta Description Generator - SEO Descriptions", item: 'https://www.quicktoolify.com/tools/ai-meta-description-generator' },
  ],
};

export default function AIMetaDescriptionGeneratorPage() {
  return (
    <>
      <ToolLayout>
      <ToolHeader
        title="AI Meta Description Generator"
        subtitle="Generate SEO-optimized descriptions instantly"
        description="Create compelling meta descriptions optimized for search engines and users. Improve click-through rates with AI-powered suggestions."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-meta-description-generator"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AIMetaDescriptionGeneratorClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
      <RelatedTools
        title="Related AI Tools"
        tools={[
          { name: 'AI Product Description Writer', description: 'Generate product descriptions', slug: 'ai-product-description-writer' },
          { name: 'AI Sales Copy Generator', description: 'Create persuasive sales copy', slug: 'ai-sales-copy-generator' },
          { name: 'Meta Tag Analyzer', description: 'Analyze meta tags', slug: 'meta-tag-analyzer' },
        ]}
      />
    </ToolLayout>
  </>
  )
}
