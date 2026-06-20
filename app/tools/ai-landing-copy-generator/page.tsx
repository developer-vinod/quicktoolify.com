import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AILandingCopyGeneratorClient from './ailandingcopygeneratorclient'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Landing Page Copy Generator - High Converting Headlines',
  description: 'Generate high-converting landing page copy with AI. Create hero headlines, subheadlines, benefits, and call-to-action text for product pages and campaigns.',
  keywords: 'landing page copy generator, headline generator, AI landing page, sales page copy, conversion copywriter',
  openGraph: {
    title: 'AI Landing Page Copy Generator',
    description: 'Generate high-converting landing page copy with AI.',
    type: 'website',
    url: 'https://quicktoolify.com/tools/ai-landing-copy-generator',
  },
}

const faqs = [
  {
    question: 'What can I generate with this tool?',
    answer: 'Create hero headlines, subheadlines, benefit bullets, call-to-action text, and product pitch copy for landing pages, ads, and funnels.',
  },
  {
    question: 'Will the copy work for my audience?',
    answer: 'Yes. The tool uses your product description and audience to generate copy tailored to your target customer and conversion objective.',
  },
  {
    question: 'Can I use this for ads and email campaigns?',
    answer: 'Absolutely. The generated messaging is ideal for landing pages, ad headlines, email subject lines, and feature-based marketing copy.',
  },
]

export default function AILandingCopyGeneratorPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="AI Landing Page Copy Generator"
        subtitle="Write conversion-focused copy for your next landing page"
        description="Create compelling landing page headlines, benefit statements, and CTAs that attract clicks and convert visitors into leads. Built for SaaS, eCommerce, and campaigns."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-landing-copy-generator"
        iconBg="#f3e8ff"
        iconColor="#7c3aed"
      />
      <SimpleAdSlots position="top" />
      <AILandingCopyGeneratorClient />
      <section className="tool-features">
        <h2>What this tool gives you</h2>
        <ul>
          <li>✓ Hero headline and subheadline optimized for conversions</li>
          <li>✓ Benefit-driven bullets that highlight user value</li>
          <li>✓ Strong call-to-action text with urgency and clarity</li>
          <li>✓ Persuasive copy tailored for your product and audience</li>
          <li>✓ Smooth flow from problem to solution to action</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <RelatedTools
        title="Related AI Writer Tools"
        tools={[
          { name: 'AI Sales Copy Generator', slug: 'ai-sales-copy-generator', description: 'Generate persuasive product and service copy' },
          { name: 'AI Product Description Writer', slug: 'ai-product-description-writer', description: 'Create SEO product descriptions quickly' },
          { name: 'AI FAQ Generator', slug: 'ai-faq-generator', description: 'Add FAQ sections to landing pages' },
        ]}
      />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
