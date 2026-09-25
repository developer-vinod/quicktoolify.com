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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ai-press-release-generator' },
}


const _appSchema_ai_press_release_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Press Release Generator - Create Press Releases',
  url: 'https://www.quicktoolify.com/tools/ai-press-release-generator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_ai_press_release_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Press Release Generator - Create Press Releases?", acceptedAnswer: { '@type': 'Answer', text: "The AI Press Release Generator - Create Press Releases is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Press Release Generator - Create Press Releases free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Press Release Generator - Create Press Releases is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Press Release Generator - Create Press Releases?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Press Release Generator - Create Press Releases?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Press Release Generator - Create Press Releases on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Press Release Generator - Create Press Releases is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Press Release Generator - Create Press Releases add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Press Release Generator - Create Press Releases is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ai_press_release_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Press Release Generator - Create Press Releases Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Press Release Generator - Create Press Releases. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-press-release-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Press Release Generator - Create Press Releases requires.", url: 'https://www.quicktoolify.com/tools/ai-press-release-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-press-release-generator' }
  ],
};

const _breadcrumbSchema_ai_press_release_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Press Release Generator - Create Press Releases", item: 'https://www.quicktoolify.com/tools/ai-press-release-generator' },
  ],
};

export default function AIPressReleaseGeneratorPage() {
  return (
    <>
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

      {/* Stats Bar */}
      <div className="j2p-stats-bar">
        <div className="j2p-stat"><span className="j2p-stat-num">AI-Powered</span><span className="j2p-stat-lbl">Writing</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Professional</span><span className="j2p-stat-lbl">Format</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Output</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
      </div>

      <SimpleAdSlots position="between" />

      {/* Rich SEO Content */}
      <section className="j2p-seo-section" aria-label="About AI Press Release Generator">
        <div className="j2p-seo-content">
          <h2 id="about">AI Press Release Generator — Write Press Releases Free Online</h2>
          <p>Generate professional press releases for product launches, events, company announcements and news. AI formats with proper AP style headline, dateline, body and boilerplate.</p>
          <h3 id="usecases">Common Use Cases for AI Press Release Generator</h3>
          <div className="j2p-usecases-grid">
            {[
              { icon: '🚀', title: 'Product Launch', description: 'Write a professional press release for any new product or feature launch.' },
              { icon: '📢', title: 'Event Announcement', description: 'Announce corporate events, conferences or community activities properly.' },
              { icon: '🏆', title: 'Awards & Milestones', description: 'Share company achievements, certifications and milestones with media.' },
              { icon: '💡', title: 'Startup PR', description: 'Help startups build media presence with properly formatted press releases.' },
              { icon: '📰', title: 'Media Outreach', description: 'Send polished releases to journalists and PR distribution services.' },
              { icon: '🔗', title: 'SEO Backlinks', description: 'Published press releases create authoritative backlinks to your website.' },
            ].map((uc, i) => (
              <div key={i} className="j2p-usecase-card">
                <span className="j2p-uc-icon">{uc.icon}</span>
                <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SimpleAdSlots position="bottom" />


    </ToolLayout>
  </>
  )
}
