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
}

export default function AISalesCopyGeneratorPage() {
  return (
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
  )
}
