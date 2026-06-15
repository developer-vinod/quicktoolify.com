import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import HashGeneratorClient from './HashGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/hash-generator`

export const metadata: Metadata = {
  title: 'Hash Generator — MD5, SHA-1, SHA-256, SHA-512 Free Online | QuickToolify',
  description: 'Generate MD5, SHA-1, SHA-256 and SHA-512 hashes online free. Hash any text string instantly. Real-time results, 100% browser-based. No signup, no watermark.',
  keywords: 'hash generator, md5 generator, sha256 generator, sha1 hash online, sha512 generator, generate md5 hash free, hash text online, checksum generator, crypto hash online free',
  openGraph: {
    title: 'Hash Generator — MD5, SHA-1, SHA-256, SHA-512 Free Online',
    description: 'Generate MD5, SHA-1, SHA-256 and SHA-512 hashes instantly. 100% browser-based, no signup, completely free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Hash Generator' }],
  },
  twitter: { card: 'summary_large_image', title: 'Hash Generator — MD5, SHA-256 Free | QuickToolify', description: 'Generate MD5, SHA-1, SHA-256, SHA-512 hashes free. Real-time results.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Hash Generator', description: 'Free online hash generator. Generate MD5, SHA-1, SHA-256 and SHA-512 hashes from any text string.', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '6780', bestRating: '5', worstRating: '1' }, creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What is a hash?', acceptedAnswer: { '@type': 'Answer', text: 'A hash is a fixed-length string generated from input data using a mathematical algorithm. The same input always produces the same hash, but even a tiny change produces a completely different hash.' } },
    { '@type': 'Question', name: 'What is MD5 used for?', acceptedAnswer: { '@type': 'Answer', text: 'MD5 is used for checksums, file integrity verification and non-security data fingerprinting. It is not recommended for password hashing or security due to known vulnerabilities.' } },
    { '@type': 'Question', name: 'What is SHA-256?', acceptedAnswer: { '@type': 'Answer', text: 'SHA-256 is part of the SHA-2 family, producing a 256-bit hash. It is widely used in TLS, Bitcoin, digital signatures and secure password hashing. Much stronger than MD5 and SHA-1.' } },
    { '@type': 'Question', name: 'Can I reverse a hash?', acceptedAnswer: { '@type': 'Answer', text: 'No. Hash functions are one-way — you cannot reverse a hash to get the original input. This is by design for security. However, weak passwords can be cracked using rainbow tables.' } },
    { '@type': 'Question', name: 'Is my text data secure?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. All hashing runs in your browser using the Web Crypto API. Your text never leaves your device.' } },
    { '@type': 'Question', name: 'Which hash algorithm should I use?', acceptedAnswer: { '@type': 'Answer', text: 'For security: use SHA-256 or SHA-512. For checksums/fingerprints: MD5 is fine. Avoid SHA-1 and MD5 for password storage — use bcrypt or Argon2 instead.' } },
    { '@type': 'Question', name: 'What is SHA-512?', acceptedAnswer: { '@type': 'Answer', text: 'SHA-512 produces a 512-bit hash, stronger than SHA-256. Used when maximum security is needed. Common in digital signatures, certificate validation and high-security applications.' } },
    { '@type': 'Question', name: 'How to verify file integrity with MD5?', acceptedAnswer: { '@type': 'Answer', text: 'Hash the file content, then compare with the published MD5 checksum. If they match, the file is unmodified. If different, the file may be corrupted or tampered.' } },
  ] },
  { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Generate a Hash Online Free', totalTime: 'PT3S', step: [
    { '@type': 'HowToStep', position: 1, name: 'Enter your text', text: 'Type or paste the text string you want to hash into the input field.' },
    { '@type': 'HowToStep', position: 2, name: 'View all hashes', text: 'MD5, SHA-1, SHA-256 and SHA-512 hashes are generated instantly in real-time.' },
    { '@type': 'HowToStep', position: 3, name: 'Copy your hash', text: 'Click Copy next to any hash to copy it to clipboard.' },
  ] },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` },
    { '@type': 'ListItem', position: 3, name: 'Hash Generator', item: TOOL },
  ] },
]

export default function HashGeneratorPage() {
  return (
    <>
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader title="Hash Generator" subtitle="Generate MD5, SHA-1, SHA-256 & SHA-512 Hashes Online Free" description="Hash any text instantly. All 4 algorithms at once. Real-time results, 100% browser-based, no signup." rating={4.9} reviews="6.8K+ Reviews" category="Developer Tools" categorySlug="developer-tools" slug="hash-generator" iconBg="#e0e7ff" iconColor="#4f46e5" />
        <SimpleAdSlots position="top" />
        <HashGeneratorClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">6.8K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MD5+SHA1+256+512</span><span className="j2p-stat-lbl">All Algorithms</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Real-time</span><span className="j2p-stat-lbl">Updates as you type</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Browser-Based</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Hash Generator — MD5, SHA-1, SHA-256, SHA-512 Online Free</h2>
            <p>QuickToolify&apos;s <strong>free hash generator</strong> computes MD5, SHA-1, SHA-256 and SHA-512 hashes from any text string in real-time. All 4 algorithms at once, completely in your browser — no server upload, no signup, completely free.</p>
            <h3>When Do You Need a Hash Generator?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '✅', title: 'File Integrity Check', desc: 'Verify downloaded files are not corrupted or tampered by comparing MD5/SHA-256 checksums.' },
                { icon: '🔐', title: 'Password Hashing', desc: 'Generate test hashes for development. Use SHA-256+ for understanding hash-based auth.' },
                { icon: '🔍', title: 'Data Fingerprinting', desc: 'Create unique fingerprints for data deduplication and change detection.' },
                { icon: '📜', title: 'Digital Signatures', desc: 'SHA-256 and SHA-512 are used in digital certificate signing and verification.' },
                { icon: '₿', title: 'Blockchain / Crypto', desc: 'Bitcoin uses SHA-256 for proof-of-work. Learn how blockchain hashing works.' },
                { icon: '🛡️', title: 'Security Testing', desc: 'Test your security implementations by comparing expected vs actual hash outputs.' },
              ].map((uc, i) => <div key={i} className="j2p-usecase-card"><span className="j2p-uc-icon">{uc.icon}</span><div><strong>{uc.title}</strong><p>{uc.desc}</p></div></div>)}
            </div>
            <h3>MD5 vs SHA-1 vs SHA-256 vs SHA-512 — Which to Use?</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Algorithm</div>
                <div role="columnheader" className="j2p-us-col">Output Length</div>
                <div role="columnheader">Speed</div>
                <div role="columnheader">Security</div>
                <div role="columnheader">Use Case</div>
              </div>
              {[
                ['MD5', '32 hex chars (128-bit)', '⚡ Fastest', '❌ Broken', 'Checksums only'],
                ['SHA-1', '40 hex chars (160-bit)', '⚡ Fast', '⚠️ Weak', 'Legacy systems'],
                ['SHA-256', '64 hex chars (256-bit)', '✅ Fast', '✅ Strong', 'TLS, Bitcoin, Auth'],
                ['SHA-512', '128 hex chars (512-bit)', '✅ Good', '✅ Strongest', 'High-security apps'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature" style={{ color: '#4f46e5', fontWeight: 700 }}>{row[0]}</div>
                  <div role="cell" className="j2p-us-col">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Generate a Hash in 3 Steps" subtitle="Free hash generator — all 4 algorithms in real-time" steps={[
          { number: '1', title: 'Enter Your Text', description: 'Type or paste the text string you want to hash into the input.' },
          { number: '2', title: 'View All Hashes', description: 'MD5, SHA-1, SHA-256 and SHA-512 hashes appear instantly as you type.' },
          { number: '3', title: 'Copy & Use', description: 'Click Copy next to any hash. Use it for checksums, security testing or verification.' },
        ]} />
        <WhyChoose title="Why Use QuickToolify Hash Generator?" features={[
          { title: 'All 4 Algorithms at Once', description: 'MD5, SHA-1, SHA-256 and SHA-512 are all computed simultaneously — no need to switch tools.' },
          { title: 'Real-time Hashing', description: 'Hashes update instantly as you type. No need to click a compute button.' },
          { title: 'Uses Web Crypto API', description: 'SHA-1, SHA-256 and SHA-512 use the browser\'s native crypto.subtle API for maximum accuracy.' },
          { title: '100% Private', description: 'All hashing runs in your browser. Your text never leaves your device.' },
          { title: 'Copy Any Hash', description: 'Click Copy next to MD5, SHA-1, SHA-256 or SHA-512 to copy that specific hash.' },
          { title: 'No Signup Required', description: 'Open and use instantly — no account, no email, completely free with no limits.' },
        ]} />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools" tools={[
          { name: 'JSON Formatter', description: 'Format & validate JSON free', slug: 'json-formatter' },
          { name: 'JWT Decoder', description: 'Decode JWT tokens online', slug: 'jwt-decoder' },
          { name: 'UUID Generator', description: 'Generate unique UUIDs', slug: 'uuid-generator' },
          { name: 'URL Encoder/Decoder', description: 'Encode & decode URLs', slug: 'url-encoder' },
          { name: 'Base64 Encoder/Decoder', description: 'Encode & decode Base64', slug: 'base64-encoder' },
          { name: 'Regex Tester', description: 'Test regular expressions', slug: 'regex-tester' },
        ]} />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Hash Generator" subtitle="Everything about hashing algorithms" faqs={[
          { question: 'What is a hash?', answer: 'A hash is a fixed-length string generated from input data. Same input always gives same hash. Even a single character change produces a completely different hash.' },
          { question: 'What is MD5 used for?', answer: 'MD5 is used for file checksums and data fingerprinting. Not recommended for passwords due to vulnerabilities. For security use SHA-256 or SHA-512.' },
          { question: 'What is SHA-256?', answer: 'SHA-256 produces a 256-bit hash. Used in TLS, Bitcoin, digital signatures and secure applications. Much stronger than MD5 and SHA-1.' },
          { question: 'Can I reverse a hash?', answer: 'No. Hash functions are one-way — mathematically impossible to reverse. Weak/common passwords can be cracked with rainbow tables, but strong random inputs cannot be reversed.' },
          { question: 'Is my data secure?', answer: 'Yes. All hashing runs in your browser using the Web Crypto API. Your text never leaves your device.' },
          { question: 'Which hash algorithm should I use?', answer: 'For security: SHA-256 or SHA-512. For checksums: MD5 is fine. Never use MD5 or SHA-1 for password storage — use bcrypt or Argon2 for that.' },
          { question: 'Why does SHA-512 have 128 characters?', answer: 'SHA-512 produces a 512-bit (64-byte) hash. When encoded as hexadecimal (2 chars per byte), it is 128 characters long.' },
          { question: 'How to verify file integrity?', answer: 'Hash the file content and compare with the publisher\'s checksum. If MD5/SHA-256 matches, the file is intact. If different, it may be corrupted or tampered.' },
        ]} />
        <CTABanner title="Explore 211+ Free Developer & AI Tools" subtitle="Hash generator, JSON formatter, JWT decoder and 200+ more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
