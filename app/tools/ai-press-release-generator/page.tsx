import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AIPressReleaseClient from './aipressreleaseclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Press Release Generator - Create Press Releases',
  description: 'Generate professional press releases using AI. Perfect for announcements, product launches, and company news.',
  keywords: 'press release generator, AI press release, news release, company announcement, media release',
  openGraph: {
    title: 'AI Press Release Generator',
    description: 'Create professional press releases instantly with AI',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-press-release-generator',
  },
}

export default function AIPressReleaseGeneratorPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="AI Press Release Generator"
        subtitle="Create professional press releases instantly"
        description="Generate compelling press releases for announcements, product launches, and company news using AI."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-press-release-generator"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AIPressReleaseClient />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
