import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import EpochConverterClient from './EpochConverterClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/epoch-converter`

export const metadata: Metadata = {
  title: 'Epoch Converter â€” Unix Timestamp to Date Free Online | QuickToolify',
  description: 'Convert Unix epoch timestamps to human-readable dates and vice versa instantly. Free epoch converter online â€” no signup, no install required.',
  keywords: 'epoch converter, unix timestamp converter, epoch to date, timestamp to date online free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Epoch Converter â€” Unix Timestamp to Date Free Online',
    description: 'Convert Unix epoch timestamps to human-readable dates instantly. Free, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Epoch%20Converter&category=Date%20%26%20Time&color=%23f97316&emoji=%F0%9F%95%90', width: 1200, height: 630, alt: 'Epoch Converter â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Epoch Converter â€” Free Online', description: 'Convert Unix timestamps to dates instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Epoch%20Converter&category=Date%20%26%20Time&color=%23f97316&emoji=%F0%9F%95%90'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'What is a Unix epoch timestamp?', answer: 'A Unix timestamp is the number of seconds elapsed since January 1, 1970 (UTC), known as the Unix Epoch. It is widely used in programming and databases.' },
  { question: 'How do I convert epoch to a readable date?', answer: 'Paste your Unix timestamp into the input field and click Convert. The tool instantly shows the equivalent date and time in your local timezone and UTC.' },
  { question: 'Can I convert a date back to epoch?', answer: 'Yes. Select "Date to Epoch" mode, enter your date and time, and the tool outputs the corresponding Unix timestamp in seconds and milliseconds.' },
  { question: 'Does this support millisecond timestamps?', answer: 'Yes. The tool auto-detects whether your input is in seconds (10 digits) or milliseconds (13 digits) and converts accordingly.' },
  { question: 'What timezone does the converter use?', answer: 'Results are shown in both UTC and your local browser timezone for maximum clarity.' },
  { question: 'Is the epoch converter free?', answer: 'Completely free â€” no signup, no account, no watermark. Use it unlimited times.' },
  { question: 'What is the maximum Unix timestamp?', answer: 'The 32-bit Unix timestamp overflows on January 19, 2038 (the Year 2038 problem). 64-bit systems extend this far beyond our lifetimes.' },
  { question: 'Can I use this for JavaScript Date objects?', answer: 'Yes. JavaScript\'s Date.now() returns milliseconds. Divide by 1000 for seconds, or use the milliseconds mode directly in this tool.' },
]

const steps = [
  { number: '01', title: 'Paste Your Timestamp', description: 'Enter a Unix epoch timestamp (seconds or milliseconds) or a human-readable date into the input field.' },
  { number: '02', title: 'Choose Conversion Direction', description: 'Select "Epoch to Date" or "Date to Epoch" depending on which format you need.' },
  { number: '03', title: 'Instant Result', description: 'The converted value appears immediately in UTC and local time. Copy with one click.' },
]

const features = [
  { title: 'Bidirectional Conversion', description: 'Convert epoch â†’ date and date â†’ epoch with a single tool.' },
  { title: 'Auto-detects Seconds/Ms', description: 'Automatically handles both 10-digit (seconds) and 13-digit (milliseconds) timestamps.' },
  { title: 'UTC + Local Time', description: 'Shows results in both UTC and your local timezone simultaneously.' },
  { title: '100% Browser-Based', description: 'No server involved. All conversion happens instantly in your browser.' },
  { title: 'One-Click Copy', description: 'Copy the result to clipboard instantly with a single click.' },
  { title: 'Free Forever', description: 'No signup, no account needed. Use unlimited times at zero cost.' },
]

const relatedTools = [
  { name: 'Number Base Converter', slug: 'number-base-converter', description: 'Convert between decimal, binary, octal, hex.', category: 'Developer Tools' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON data.', category: 'Developer Tools' },
  { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens instantly.', category: 'Developer Tools' },
  { name: 'URL Encoder Decoder', slug: 'url-encoder-decoder', description: 'Encode and decode URLs.', category: 'Developer Tools' },
  { name: 'Random String Generator', slug: 'random-string-generator', description: 'Generate random strings and passwords.', category: 'Random Tools' },
  { name: 'File Metadata Extractor', slug: 'file-metadata-extractor', description: 'Extract metadata from any file.', category: 'File Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Epoch Converter', description: 'Free online Unix epoch timestamp converter. Convert between epoch timestamps and human-readable dates instantly. Supports seconds and milliseconds.',
    url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '3100', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Convert Unix Epoch Timestamp Online Free',
    totalTime: 'PT5S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` },
      { '@type': 'ListItem', position: 3, name: 'Epoch Converter', item: TOOL },
    ],
  },
}

export default function EpochConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader
          title="Epoch Converter â€” Unix Timestamp to Date"
          subtitle="Convert Unix timestamps to readable dates instantly"
          description="Convert epoch timestamps to human-readable dates and back. Supports seconds & milliseconds. Free, no signup."
          rating={4.8} reviews="3.1K+ Reviews"
          category="Date & Time Tools" categorySlug="date-time-tools"
          slug="epoch-converter" iconBg="#fef3c7" iconColor="#d97706"
        />
        <SimpleAdSlots position="top" />
        <EpochConverterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Epoch</span><span className="j2p-stat-lbl">â†” Date</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Milliseconds</span><span className="j2p-stat-lbl">Milliseconds</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Any</span><span className="j2p-stat-lbl">Timezone</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About epoch-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Epoch Converter â€” Convert Unix Timestamp to Date Free Online</h2>
            <p>Convert Unix/Epoch timestamps to human-readable dates and back. Supports seconds and milliseconds with timezone support.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

                <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose Epoch Converter" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
