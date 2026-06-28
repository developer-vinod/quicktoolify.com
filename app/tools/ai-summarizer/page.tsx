import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AISummarizerClient from './aisummarizerclient'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Summarizer - Condense Articles & Notes Free | QuickToolify',
  description: '✅ AI Summarizer Free Online: Summarize long articles, reports, and text into concise key points quickly using AI. No signup, 100% free.',
  keywords: [
    'ai summarizer',
    'text summarizer',
    'summarize article',
    'summary generator',
    'quicktoolify ai summarizer'
  ].join(', '),
  openGraph: {
    title: 'AI Summarizer - Free Online | QuickToolify',
    description: '✅ Summarize long text into concise overviews and key takeaways with AI. Free, no signup.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-summarizer',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'AI Summarizer - Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Summarizer - Free Online | QuickToolify',
    description: '✅ Summarize long text into concise overviews and key takeaways with AI. Free, no signup.',
    images: ['https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'],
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
