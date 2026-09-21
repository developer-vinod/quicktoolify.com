import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/ai-landing-copy-generator`

export const metadata: Metadata = {
  title: 'AI Landing Page Copy Generator — Free High-Converting Copy | QuickToolify',
  description: 'Generate high-converting landing page copy with AI. Create headlines, CTAs, hero text, and feature sections in seconds. Free, no signup required.',
  keywords: 'landing page copy generator ai, ai landing page copy, landing page copywriter free, ai copywriting tool, generate landing page text free, conversion copy generator',
  openGraph: {
    title: 'AI Landing Page Copy Generator — Free High-Converting Copy | QuickToolify',
    description: 'Generate high-converting landing page copy with AI. Free, no signup, instant.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'AI Landing Page Copy Generator Free | QuickToolify', description: 'Generate high-converting landing page copy with AI. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=AI%20Landing%20Page%20Copy%20Generator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Landing Page Copy Generator', url: TOOL,
  description: 'Free AI-powered landing page copy generator. Create high-converting headlines, hero text, CTAs, and feature sections instantly.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7340', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is an AI landing page copy generator?', acceptedAnswer: { '@type': 'Answer', text: 'An AI landing page copy generator uses artificial intelligence to automatically write persuasive marketing copy for your landing pages — including headlines, hero text, feature descriptions, CTAs, and more.' } },
    { '@type': 'Question', name: 'Is this landing page copy generator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no credit card, no limits. Generate as much landing page copy as you need.' } },
    { '@type': 'Question', name: 'What copy sections can it generate?', acceptedAnswer: { '@type': 'Answer', text: 'It can generate hero headlines, sub-headlines, feature benefit descriptions, CTAs, social proof sections, FAQs, and full above-the-fold copy for any product or service.' } },
    { '@type': 'Question', name: 'How do I use AI landing page copy?', acceptedAnswer: { '@type': 'Answer', text: 'Describe your product or service, select the tone (professional, casual, urgent), and the AI generates conversion-optimized copy. Edit and personalize as needed.' } },
    { '@type': 'Question', name: 'Does the AI generate SEO-optimized copy?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The AI incorporates your target keywords naturally into the copy, improving both conversions and on-page SEO.' } },
    { '@type': 'Question', name: 'Can I use the generated copy directly?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The generated copy is ready to use. Always review and personalize it to match your brand voice and specific offering.' } },
    { '@type': 'Question', name: 'What industries does it support?', acceptedAnswer: { '@type': 'Answer', text: 'All industries — SaaS, e-commerce, services, agencies, courses, apps, and more. Describe your specific niche for best results.' } },
    { '@type': 'Question', name: 'How is this better than hiring a copywriter?', acceptedAnswer: { '@type': 'Answer', text: 'It\'s instant and free. Professional copywriters charge $200-$2000+ per landing page. Use AI to get a solid draft in seconds, then refine it.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Generate Landing Page Copy with AI',
  totalTime: 'PT60S',
  step: [
    { '@type': 'HowToStep', name: 'Describe Your Product', text: 'Enter your product name, key benefits, and target audience.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Choose Copy Style', text: 'Select your desired tone — professional, casual, urgent, or friendly.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Copy & Deploy', text: 'Copy the generated landing page sections and paste them into your page builder.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'AI Writing Tools', item: `${SITE}/category/ai-writing-tools` },
    { '@type': 'ListItem', position: 3, name: 'AI Landing Page Copy Generator', item: TOOL },
  ],
}

export default function AILandingCopyPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="ai-writing-tools">
        <ToolHeader
          title="AI Landing Page Copy Generator"
          subtitle="Generate High-Converting Landing Page Copy with AI — Free, Instant."
          description="Create headlines, hero text, CTAs, and feature sections in seconds. AI-powered copywriting for any product or service. No signup required."
          rating={4.8} reviews="7.3K+ Reviews"
          category="AI Writing Tools" categorySlug="ai-writing-tools" slug="ai-landing-copy-generator"
          iconBg="#eff6ff" iconColor="#3b82f6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="ai-landing-copy-generator" toolName="AI Landing Page Copy Generator"
          outputExt="txt" acceptTypes="text/plain" acceptLabel="Text"
          actionLabel="Generate Landing Copy" accentColor="#3b82f6" maxMB={1}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">7.3K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">10+</span><span className="j2p-stat-lbl">Copy Sections</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">AI-Powered</span><span className="j2p-stat-lbl">Conversion Copy</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Industries</span><span className="j2p-stat-lbl">Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>AI Landing Page Copy Generator — Create High-Converting Copy Free</h2>
            <p>QuickToolify&apos;s <strong>free AI landing page copy generator</strong> creates conversion-optimized marketing copy for your landing pages in seconds. Get headlines, hero text, feature descriptions, CTAs, and social proof — all crafted by AI trained on thousands of high-converting pages. No signup, no cost.</p>
            <h3>What Copy Sections Can You Generate?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎯', title: 'Hero Headlines', description: 'Attention-grabbing H1 headlines that communicate your core value proposition instantly.' },
                { icon: '✍️', title: 'Sub-Headlines', description: 'Supporting copy that expands on the headline and keeps visitors engaged.' },
                { icon: '🚀', title: 'CTA Buttons', description: 'Action-driving CTA text that compels visitors to click and convert.' },
                { icon: '⭐', title: 'Feature Benefits', description: 'Benefit-focused feature descriptions that explain why customers should care.' },
                { icon: '💬', title: 'Social Proof', description: 'Testimonial templates and trust signals to overcome objections.' },
                { icon: '📢', title: 'Value Propositions', description: 'Clear, concise statements that explain what makes your product unique.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Copy.ai vs Jasper vs Writesonic — Landing Page Copy</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Copy.ai</div>
                <div role="columnheader">Jasper</div>
                <div role="columnheader">Writesonic</div>
              </div>
              {[
                ['100% Free', '✅', '⚠️ Limited', '❌ Paid', '⚠️ Limited'],
                ['No Signup Required', '✅', '❌', '❌', '❌'],
                ['No Word Limits', '✅', '❌', '❌', '❌'],
                ['Multiple Sections', '✅', '✅', '✅', '✅'],
                ['SEO Optimized Copy', '✅', '⚠️', '✅', '✅'],
                ['Instant Generation', '✅', '✅', '✅', '✅'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Generate Landing Page Copy in 3 Steps" subtitle="AI-powered copy in under 60 seconds"
          steps={[
            { number: '1', title: 'Describe Your Product', description: 'Enter your product name, core benefit, and target audience for personalized copy.' },
            { number: '2', title: 'Select Copy Style', description: 'Choose your tone — professional, casual, urgent, or friendly to match your brand.' },
            { number: '3', title: 'Copy & Deploy', description: 'Copy the generated sections and paste directly into your landing page builder.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify AI Landing Page Copy Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free AI Writing Tools"
          tools={[
            { name: 'AI Blog Outline Generator', description: 'Generate SEO blog outlines with AI', slug: 'ai-blog-outline-generator' },
            { name: 'AI Product Description Writer', description: 'Write product descriptions with AI', slug: 'ai-product-description-writer' },
            { name: 'Grammar Checker', description: 'Check grammar and spelling mistakes', slug: 'grammar-checker' },
            { name: 'Plagiarism Checker', description: 'Detect duplicate content instantly', slug: 'plagiarism-detector-pro' },
            { name: 'AI Paraphrase Tool', description: 'Rewrite and rephrase text with AI', slug: 'paraphrase-tool' },
            { name: 'AI Summary Generator', description: 'Summarize long content instantly', slug: 'summary-generator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — AI Landing Page Copy Generator" subtitle="Everything about generating landing page copy with AI"
          faqs={[
            { question: 'What is an AI landing page copy generator?', answer: 'An AI landing page copy generator uses machine learning to write persuasive marketing copy for landing pages — headlines, hero text, CTAs, and feature descriptions — automatically.' },
            { question: 'Is this tool really free to use?', answer: 'Yes, completely free. No signup, no credit card, no usage limits. Generate as much copy as you need.' },
            { question: 'What landing page sections can AI generate?', answer: 'Hero headlines, sub-headlines, feature benefit bullets, CTA button text, social proof sections, FAQ sections, value propositions, and full above-the-fold copy.' },
            { question: 'How do I make AI copy sound more human?', answer: 'Edit the output to add specific numbers, real customer names, your brand voice, and industry-specific terms. AI gives you a strong draft — personalize it for best results.' },
            { question: 'Does the AI understand my specific product?', answer: 'Provide detailed input about your product features, benefits, and target audience. The more context you give, the more relevant and accurate the copy.' },
            { question: 'Can I generate copy for SaaS products?', answer: 'Yes. Works for SaaS, e-commerce, services, agencies, apps, courses, and any product type. Just describe your offering clearly.' },
            { question: 'How does AI landing page copy compare to hiring a copywriter?', answer: 'AI generates drafts instantly and for free. A professional copywriter charges $200-$2000+ per page. Use AI for the first draft, then refine with your expertise.' },
            { question: 'Does the generated copy convert well?', answer: 'AI copy follows proven conversion frameworks (AIDA, PAS, BAB). Always A/B test different versions to find what resonates best with your audience.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="AI writing, image tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
