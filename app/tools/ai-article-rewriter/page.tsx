import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AIArticleRewriterClient from './aiarewriterclient'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Article Rewriter - Rewrite Content for Clarity Free | QuickToolify',
  description: '✅ AI Article Rewriter Free Online: Rewrite articles, paragraphs and web copy instantly with AI. Improve clarity, tone and SEO without losing meaning. No signup, 100% free.',
  keywords: [
    'ai article rewriter',
    'content rewriter',
    'rewrite text',
    'paraphrase tool',
    'quicktoolify ai rewriter'
  ].join(', '),
  openGraph: {
    title: 'AI Article Rewriter - Free Online | QuickToolify',
    description: '✅ Rewrite your existing content with AI to improve flow, tone, and SEO. Free, no signup.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-article-rewriter',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'AI Article Rewriter - Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Article Rewriter - Free Online | QuickToolify',
    description: '✅ Rewrite your existing content with AI to improve flow, tone, and SEO. Free, no signup.',
    images: ['https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'],
  },
}

export default function AIArticleRewriterPage() {
  return (
    <ToolLayout activeCategorySlug="ai-writer-tools">
      <ToolHeader
        title="AI Article Rewriter"
        subtitle="Rewrite content for clarity, style, and SEO"
        description="Improve existing articles, blog posts, and web copy with AI-powered rewriting. Keep meaning while enhancing readability."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-article-rewriter"
        iconBg="#fee2e2"
        iconColor="#ef4444"
      />
      <SimpleAdSlots position="top" />
      <AIArticleRewriterClient />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
