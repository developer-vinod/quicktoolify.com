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
}

export default function AIFAQGeneratorPage() {
  return (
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
  )
}
