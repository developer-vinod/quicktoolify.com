import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import UuidGeneratorClient from './UuidGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/uuid-generator`

export const metadata: Metadata = {
  title: 'UUID Generator — Generate UUID v1 & v4 Online Free | QuickToolify',
  description: 'Generate UUID v1 and v4 online free. Bulk generate up to 100 UUIDs. Uppercase, no-dashes format options. Instant, no signup, no watermark — 100% free.',
  keywords: 'uuid generator, generate uuid online, uuid v4 generator, uuid v1 generator, random uuid free, bulk uuid generator, guid generator online, unique id generator',
  openGraph: {
    title: 'UUID Generator — Generate UUID v1 & v4 Free Online',
    description: 'Generate UUID v1 and v4 instantly. Bulk generate up to 100 UUIDs. No signup, 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify UUID Generator' }],
  },
  twitter: { card: 'summary_large_image', title: 'UUID Generator — Free Online | QuickToolify', description: 'Generate UUID v4, v1 instantly. Bulk up to 100. No signup.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'UUID Generator', description: 'Free online UUID v1 and v4 generator. Bulk generate up to 100 UUIDs instantly.', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '5430', bestRating: '5', worstRating: '1' }, creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE } }
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
  { '@type': 'Question', name: 'What is a UUID?', acceptedAnswer: { '@type': 'Answer', text: 'UUID (Universally Unique Identifier) is a 128-bit identifier formatted as 8-4-4-4-12 hexadecimal digits. Example: 550e8400-e29b-41d4-a716-446655440000. UUIDs are used as unique keys in databases and distributed systems.' } },
  { '@type': 'Question', name: 'What is the difference between UUID v1 and v4?', acceptedAnswer: { '@type': 'Answer', text: 'UUID v1 is time-based — it uses the current timestamp and MAC address. UUID v4 is random — generated using a cryptographically random number generator. v4 is preferred for most use cases as it does not expose timestamp or machine info.' } },
  { '@type': 'Question', name: 'Are generated UUIDs truly unique?', acceptedAnswer: { '@type': 'Answer', text: 'UUID v4 uses 122 bits of randomness. The probability of two identical UUIDs is astronomically small — about 1 in 2^122. For all practical purposes, generated UUIDs are unique.' } },
  { '@type': 'Question', name: 'What is a GUID vs UUID?', acceptedAnswer: { '@type': 'Answer', text: 'GUID (Globally Unique Identifier) is Microsoft\'s term for UUID. They are functionally identical — same format, same purpose, different name used in different ecosystems.' } },
  { '@type': 'Question', name: 'Can I generate bulk UUIDs?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Set the count to any number up to 100 and click Generate. All UUIDs are generated at once and can be copied individually or all at once.' } },
  { '@type': 'Question', name: 'How to use UUID in a database?', acceptedAnswer: { '@type': 'Answer', text: 'UUIDs are commonly used as primary keys in databases instead of auto-increment integers. They allow distributed systems to generate IDs without coordination. Use UUID() in MySQL, gen_random_uuid() in PostgreSQL.' } },
  { '@type': 'Question', name: 'What is UUID without dashes?', acceptedAnswer: { '@type': 'Answer', text: 'Some systems require UUID without hyphens — a 32-character hex string like 550e8400e29b41d4a716446655440000. Use the No Dashes option in our generator.' } },
  { '@type': 'Question', name: 'Is UUID generation secure?', acceptedAnswer: { '@type': 'Answer', text: 'UUID v4 uses the browser\'s built-in cryptographic random number generator (crypto.getRandomValues), making it cryptographically secure for most purposes.' } },
] }
const howToSchema = { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Generate UUID Online Free', totalTime: 'PT3S', step: [
  { '@type': 'HowToStep', position: 1, name: 'Choose version and count', text: 'Select UUID v4 (random) or v1 (time-based). Set how many UUIDs you need (1-100).' },
  { '@type': 'HowToStep', position: 2, name: 'Click Generate UUID', text: 'Click Generate and get your UUIDs instantly with optional uppercase or no-dashes format.' },
  { '@type': 'HowToStep', position: 3, name: 'Copy and use', text: 'Copy individual UUIDs or all at once with the Copy All button.' },
] }
const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
  { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
  { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
  { '@type': 'ListItem', position: 3, name: 'UUID Generator', item: TOOL },
] }

export default function UuidGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader title="UUID Generator" subtitle="Generate UUID v1 & v4 Online Free — Bulk Up to 100 UUIDs" description="Cryptographically random UUID generation. Uppercase, no-dashes options. No signup, 100% free." rating={4.9} reviews="5.4K+ Reviews" category="Developer Tools" categorySlug="developer-tools" slug="uuid-generator" iconBg="#e0e7ff" iconColor="#4f46e5" />
        <SimpleAdSlots position="top" />
        <UuidGeneratorClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">5K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">v1 + v4</span><span className="j2p-stat-lbl">Both Versions</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Up to 100</span><span className="j2p-stat-lbl">Bulk Generate</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Browser-Based</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>UUID Generator — Generate Unique IDs Online Free</h2>
            <p>QuickToolify&apos;s <strong>free UUID generator</strong> creates cryptographically random UUID v4 and time-based UUID v1 identifiers instantly. Generate 1 to 100 UUIDs at once, with uppercase or no-dashes format options. Completely browser-based — no server, no signup.</p>
            <h3>UUID v4 vs UUID v1 — Which to Use?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎲', title: 'UUID v4 — Random', desc: 'Generated using cryptographic randomness. No timestamp, no machine info. Best for most use cases.' },
                { icon: '⏱️', title: 'UUID v1 — Time-based', desc: 'Encodes current timestamp. Sequential UUIDs, better for time-ordered databases.' },
                { icon: '🗄️', title: 'Database Primary Keys', desc: 'Use UUIDs as table primary keys for distributed systems without ID coordination.' },
                { icon: '🔗', title: 'API Resource IDs', desc: 'UUIDs as REST API resource identifiers prevent enumeration attacks.' },
                { icon: '🪪', title: 'Session Tokens', desc: 'Generate unique session IDs that cannot be guessed or predicted.' },
                { icon: '📦', title: 'File Naming', desc: 'Use UUID as unique filenames to avoid collisions in file storage systems.' },
              ].map((uc, i) => <div key={i} className="j2p-usecase-card"><span className="j2p-uc-icon">{uc.icon}</span><div><strong>{uc.title}</strong><p>{uc.desc}</p></div></div>)}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Generate UUID in 3 Steps" subtitle="Free bulk UUID generator — instant results" steps={[
          { number: '1', title: 'Choose Version & Count', description: 'Select UUID v4 (random) or v1 (time-based). Set count from 1 to 100.' },
          { number: '2', title: 'Set Format Options', description: 'Toggle uppercase or no-dashes format as needed for your system.' },
          { number: '3', title: 'Copy & Use', description: 'Copy individual UUIDs or click Copy All to get all generated UUIDs at once.' },
        ]} />
        <WhyChoose title="Why Use QuickToolify UUID Generator?" features={[
          { title: 'UUID v4 & v1 Both', description: 'Generate random v4 or time-based v1 UUIDs depending on your requirements.' },
          { title: 'Bulk Generate 100', description: 'Generate up to 100 UUIDs at once and copy all with a single click.' },
          { title: 'Format Options', description: 'Uppercase and no-dashes format options for different system requirements.' },
          { title: 'Cryptographically Secure', description: 'Uses the browser crypto API (crypto.getRandomValues) for true randomness.' },
          { title: '100% Private', description: 'All generation runs in your browser. No UUIDs are ever sent to any server.' },
          { title: 'No Signup Required', description: 'Open and generate instantly — no account, no email, completely free.' },
        ]} />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools" tools={[
          { name: 'JSON Formatter', description: 'Format & validate JSON free', slug: 'json-formatter' },
          { name: 'SQL Formatter', description: 'Beautify SQL queries online', slug: 'sql-formatter' },
          { name: 'JWT Decoder', description: 'Decode JWT tokens online', slug: 'jwt-decoder' },
          { name: 'Hash Generator', description: 'Generate MD5, SHA-256 hashes', slug: 'hash-generator' },
          { name: 'Regex Tester', description: 'Test regular expressions', slug: 'regex-tester' },
          { name: 'URL Encoder/Decoder', description: 'Encode & decode URLs', slug: 'url-encoder' },
        ]} />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — UUID Generator" subtitle="Everything about UUID generation" faqs={[
          { question: 'What is a UUID?', answer: 'UUID (Universally Unique Identifier) is a 128-bit identifier in 8-4-4-4-12 hex format. Example: 550e8400-e29b-41d4-a716-446655440000. Used as unique keys in databases and APIs.' },
          { question: 'UUID v4 vs v1 — which to use?', answer: 'UUID v4 is random and preferred for most use cases. UUID v1 is time-based and useful for time-ordered records. v4 does not expose timestamp or machine info.' },
          { question: 'Are generated UUIDs truly unique?', answer: 'UUID v4 uses 122 bits of randomness. The chance of collision is 1 in 2^122 — practically zero. Safe to use as unique identifiers without checking for duplicates.' },
          { question: 'What is a GUID vs UUID?', answer: 'GUID is Microsoft\'s name for UUID. Same format, same purpose — just different terminology used in Windows/.NET vs other ecosystems.' },
          { question: 'Can I generate bulk UUIDs?', answer: 'Yes. Set the count up to 100 and click Generate. Copy individual UUIDs or click Copy All to copy everything at once.' },
          { question: 'How to use UUID without dashes?', answer: 'Toggle the No Dashes option. This gives you a 32-character hex string like 550e8400e29b41d4a716446655440000, used in some databases and systems.' },
          { question: 'Is UUID generation secure?', answer: 'Yes. UUID v4 uses the browser crypto.getRandomValues API which is cryptographically secure.' },
          { question: 'Can I use UUID as a database primary key?', answer: 'Yes. UUIDs are widely used as primary keys in distributed systems. PostgreSQL has gen_random_uuid(), MySQL has UUID(), and most ORMs support UUID primary keys.' },
        ]} />
        <CTABanner title="Explore 211+ Free Developer & AI Tools" subtitle="UUID generator, JSON formatter, JWT decoder and 200+ more tools. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
