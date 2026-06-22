import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import PlagiarismCheckerClient from './plagiarismcheckerclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Plagiarism Checker - Detect Copy & Original Content',
  description: 'Check text for plagiarism. Detect duplicate content across the web. Ensure originality for blogs, essays, and web content.',
  keywords: 'plagiarism checker, plagiarism detector, duplicate content check, content originality, anti-plagiarism',
  openGraph: {
    title: 'Plagiarism Checker',
    description: 'Detect plagiarism and check content originality',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/plagiarism-checker-advanced',
  },
}

const faqs = [
  {
    question: 'How accurate is plagiarism detection?',
    answer: 'Our tool compares content against billions of web pages. However, some common phrases may appear similar without being plagiarized.',
  },
  {
    question: 'What text length can I check?',
    answer: 'You can check up to 10,000 words at a time. For longer documents, split them into sections.',
  },
  {
    question: 'Is my content private?',
    answer: 'Yes, all texts are processed securely and not stored. Your privacy is protected.',
  },
]

export default function PlagiarismCheckerPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Plagiarism Checker"
        subtitle="Detect copied content and ensure originality"
        description="Check your content for plagiarism across the web. Detect duplicate content and verify originality for SEO and quality."
        category="SEO Tools"
        categorySlug="seo-tools"
        slug="plagiarism-checker-advanced"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
      <SimpleAdSlots position="top" />
      <PlagiarismCheckerClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
