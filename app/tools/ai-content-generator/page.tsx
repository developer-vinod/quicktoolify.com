import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AIContentGeneratorClient from './aicontentgeneratorclient'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Content Generator - Generate Articles & Blog Posts',
  description: 'Create SEO-optimized content instantly with AI. Generate blog posts, articles and long-form copy for your website.',
  keywords: 'ai content generator, blog content generator, article generator, write article with ai',
  openGraph: {
    title: 'AI Content Generator',
    description: 'Generate SEO-friendly articles and website content instantly with AI.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-content-generator',
  },
}

export default function AIContentGeneratorPage() {
  return (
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
  )
}
