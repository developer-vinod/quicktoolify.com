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

export default function AIMetaDescriptionGeneratorPage() {
  return (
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
  )
}
