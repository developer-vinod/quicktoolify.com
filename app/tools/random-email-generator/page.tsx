import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import RandomEmailGeneratorClient from '@/components/RandomEmailGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-email-generator`

export const metadata: Metadata = {
  title: 'Random Email Generator — Generate Fake Emails for Testing Free | QuickToolify',
  description: 'Free Random Email Generator — Generate random fake email addresses for software testing, form validation and development. Bulk generate up to 50 emails. No signup, 100% free.',
  keywords: 'random email generator, fake email generator, disposable email generator, temporary email addresses, generate random emails for testing',
  alternates: { canonical: TOOL },
  openGraph: { title: 'Random Email Generator — Fake Emails for Testing Free', description: 'Generate random fake email addresses for testing and development. Bulk generate, copy all. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Email%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random Email Generator — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Random Email Generator Free | QuickToolify', description: 'Generate fake emails for testing. Bulk generate, copy all. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Random Email Generator', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '6800', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What is a random email generator used for?', acceptedAnswer: { '@type': 'Answer', text: 'Software testing, form validation, QA testing, UI testing, creating dummy test data and development without using real email addresses.' } },
    { '@type': 'Question', name: 'Are these emails functional?', acceptedAnswer: { '@type': 'Answer', text: 'No — these are randomly generated email addresses for testing purposes only. They are not real mailboxes and cannot receive emails.' } },
    { '@type': 'Question', name: 'How many emails can I generate?', acceptedAnswer: { '@type': 'Answer', text: 'Up to 50 emails in a single batch. Adjust the quantity and click Generate for more.' } },
    { '@type': 'Question', name: 'Which email domains are used?', acceptedAnswer: { '@type': 'Answer', text: 'Popular domains like gmail.com, yahoo.com, outlook.com, hotmail.com and others for realistic-looking test data.' } },
    { '@type': 'Question', name: 'Can I copy all generated emails at once?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — click Copy All to copy all emails to clipboard, one per line, ready for import into testing tools.' } },
    { '@type': 'Question', name: 'Is the random email generator free?', acceptedAnswer: { '@type': 'Answer', text: '100% free forever. No account, no limits, no watermark.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Generate Random Emails for Testing', totalTime: 'PT15S', step: [{ '@type': 'HowToStep', position: 1, name: 'Set Quantity', text: 'Choose how many email addresses to generate (1–50).' }, { '@type': 'HowToStep', position: 2, name: 'Click Generate', text: 'Press Generate to create random email addresses instantly.' }, { '@type': 'HowToStep', position: 3, name: 'Copy & Use', text: 'Copy individual emails or all at once for use in your testing environment.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` }, { '@type': 'ListItem', position: 3, name: 'Random Email Generator', item: TOOL }] },
}

export default function RandomEmailGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader title="Random Email Generator" subtitle="Generate Fake Emails for Testing — Free Online" description="Generate random fake email addresses for software testing, form validation and QA. Bulk generate up to 50 emails. Copy all at once. No signup, 100% free." rating={4.7} reviews="6.8K+ Reviews" category="Random Tools" categorySlug="random-tools" slug="random-email-generator" iconBg="#fce7f3" iconColor="#db2777" />
        <SimpleAdSlots position="top" />
        <RandomEmailGeneratorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">50 Emails</span><span className="j2p-stat-lbl">Per Batch</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Realistic</span><span className="j2p-stat-lbl">Popular Domains</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Copy All</span><span className="j2p-stat-lbl">One Click</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">For Testing Only</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Random Email Generator">
          <div className="j2p-seo-content">
            <h2 id="about">Random Email Generator — Generate Fake Emails for Testing Free</h2>
            <p>
              QuickToolify&apos;s <strong>free random email generator</strong> creates realistic-looking
              fake email addresses for <strong>software testing, QA, form validation</strong> and
              dummy data creation. Uses popular domains like gmail.com, yahoo.com, outlook.com
              for authentic test data. Generate up to <strong>50 emails per batch</strong> and
              copy all at once — no signup, no daily limits.
            </p>
            <h3 id="usecases">Common Use Cases for Fake Email Generation</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🧪', title: 'QA Testing', description: 'Generate test user accounts without using real emails in your test environment.' },
                { icon: '📋', title: 'Form Validation', description: 'Test email input validation logic with varied realistic email formats.' },
                { icon: '🤖', title: 'Automated Testing', description: 'Seed test databases with dummy emails for automated integration tests.' },
                { icon: '🔒', title: 'Privacy', description: 'Never expose real email addresses in code, logs or test reports.' },
                { icon: '📧', title: 'Load Testing', description: 'Generate thousands of unique emails for stress testing your app.' },
                { icon: '🛠️', title: 'Demo Data', description: 'Create realistic dummy users for demos, screenshots and staging environments.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Generate Random Emails in 3 Steps" subtitle="Instant — bulk generate up to 50" steps={[{ number: '1', title: 'Set Quantity', description: 'Choose how many email addresses you need — 1 to 50.' }, { number: '2', title: 'Click Generate', description: 'Press Generate to instantly create random realistic email addresses.' }, { number: '3', title: 'Copy & Test', description: 'Copy individual or all emails at once for use in your test environment or QA suite.' }]} />
        <WhyChoose title="Why Use QuickToolify Email Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Random & Developer Tools" tools={[{ name: 'Random Name Generator', description: 'Generate random names for testing', slug: 'random-name-generator-free' }, { name: 'Random String Generator', description: 'Generate random strings and passwords', slug: 'random-string-generator' }, { name: 'UUID Generator', description: 'Generate unique UUIDs v1/v4/v7', slug: 'uuid-generator' }, { name: 'Password Generator', description: 'Generate strong secure passwords', slug: 'password-generator' }, { name: 'Hash Generator', description: 'Generate MD5, SHA256 hashes', slug: 'hash-generator' }, { name: 'Random Address Generator', description: 'Generate random postal addresses', slug: 'random-address-generator' }]} />
        <FAQ title="Random Email Generator — Frequently Asked Questions" faqs={[{ question: 'What is a random email generator used for?', answer: 'Software testing, form validation, QA, UI testing, dummy data generation — without using real emails.' }, { question: 'Are these emails functional?', answer: 'No — they are randomly generated for testing only. Not real mailboxes, cannot receive emails.' }, { question: 'How many emails can I generate?', answer: 'Up to 50 in one batch. Click Generate again for more.' }, { question: 'Which domains are used?', answer: 'gmail.com, yahoo.com, outlook.com, hotmail.com and others for realistic test data.' }, { question: 'Can I copy all emails at once?', answer: 'Yes — click Copy All. Emails copied one per line, ready for testing tools.' }, { question: 'Is it free?', answer: '100% free. No account, no limits.' }]} />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Developer tools, random tools, text tools and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
