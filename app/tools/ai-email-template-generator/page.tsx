import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AIEmailTemplateClient from './aiemailtemplateClient'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Email Template Generator - Professional Emails',
  description: 'Generate professional email templates for marketing, newsletters, and customer communication. Create engaging emails that convert.',
  keywords: 'email template generator, professional email, marketing email, newsletter template, AI email',
  openGraph: {
    title: 'AI Email Template Generator',
    description: 'Create professional email templates instantly with AI',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-email-template-generator',
  },
}

const faqs = [
  {
    question: 'What types of emails can I generate?',
    answer: 'Marketing emails, newsletters, welcome sequences, promotional campaigns, customer support, feedback requests, and more.',
  },
  {
    question: 'Are the templates mobile-responsive?',
    answer: 'The generated templates follow best practices for responsiveness and can be customized to your needs.',
  },
  {
    question: 'Can I use these with email platforms?',
    answer: 'Yes, copy the template code into Mailchimp, Constant Contact, ConvertKit, or any email platform.',
  },
]

export default function AIEmailTemplatePage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="AI Email Template Generator"
        subtitle="Create professional email templates instantly"
        description="Generate engaging, conversion-focused email templates for marketing, newsletters, and customer communication."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-email-template-generator"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AIEmailTemplateClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
