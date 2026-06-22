import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AIProductDescriptionClient from './aiproductdescriptionclient'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Product Description Writer - E-commerce Descriptions',
  description: 'Generate compelling product descriptions for e-commerce stores. Create SEO-optimized, conversion-focused descriptions that increase sales.',
  keywords: 'product description generator, ecommerce description, AI product description, sales description',
  openGraph: {
    title: 'AI Product Description Writer',
    description: 'Create compelling product descriptions that increase conversions',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-product-description-writer',
  },
}

const faqs = [
  {
    question: 'How does AI improve product descriptions?',
    answer: 'AI analyzes product features and generates compelling, benefit-focused descriptions that highlight key selling points and improve conversions.',
  },
  {
    question: 'Can I use these for different platforms?',
    answer: 'Yes, generated descriptions work on Shopify, WooCommerce, Amazon, eBay, and any e-commerce platform.',
  },
  {
    question: 'How long should product descriptions be?',
    answer: 'Ideal length is 100-200 words - long enough to be informative but short enough to keep customers engaged.',
  },
  {
    question: 'Does it include keywords for SEO?',
    answer: 'Yes, the AI naturally incorporates relevant keywords to improve product visibility in search results.',
  },
]

export default function AIProductDescriptionPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="AI Product Description Writer"
        subtitle="Generate e-commerce product descriptions"
        description="Create compelling, SEO-optimized product descriptions that boost conversions. Perfect for Shopify, WooCommerce, and other platforms."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-product-description-writer"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AIProductDescriptionClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
      <RelatedTools
        title="Related Tools"
        tools={[
          { name: 'AI Meta Description Generator', description: 'Generate meta descriptions', slug: 'ai-meta-description-generator' },
          { name: 'AI Sales Copy Generator', description: 'Create persuasive copy', slug: 'ai-sales-copy-generator' },
        ]}
      />
    </ToolLayout>
  )
}
