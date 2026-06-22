import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AISummarizerClient from './aisummarizerclient'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Summarizer - Condense Articles & Notes',
  description: 'Summarize long articles, reports, and text into concise key points quickly using AI.',
  keywords: 'ai summarizer, text summarizer, summarize article, summary generator',
  openGraph: {
    title: 'AI Summarizer',
    description: 'Summarize long text into concise overviews and key takeaways with AI.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-summarizer',
  },
}

export default function AISummarizerPage() {
  return (
    <ToolLayout activeCategorySlug="ai-writer-tools">
      <ToolHeader
        title="AI Summarizer"
        subtitle="Turn long text into concise summaries"
        description="Create quick summaries, article takeaways, and bullet-point overviews from long-form content with AI."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-summarizer"
        iconBg="#fee2e2"
        iconColor="#ef4444"
      />
      <SimpleAdSlots position="top" />
      <AISummarizerClient />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
