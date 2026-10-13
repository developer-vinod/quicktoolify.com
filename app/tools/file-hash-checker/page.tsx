import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import FileHashCheckerClient from '@/components/FileHashCheckerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/file-hash-checker`

export const metadata: Metadata = {
  title: 'File Hash Checker â€” Verify MD5, SHA256, SHA512 Checksums Free Online | QuickToolify',
  description: 'Free File Hash Checker â€” Calculate and verify MD5, SHA-1, SHA-256, SHA-512 checksums for any file. Verify file integrity, detect tampering. Browser-based. No signup, 100% free.',
  keywords: 'file hash checker, md5 hash checker, sha256 checksum verifier, file integrity checker, file hash generator, checksum calculator, verify file hash',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'File Hash Checker â€” Verify MD5 SHA256 Checksums Free Online',
    description: 'Calculate MD5, SHA-1, SHA-256, SHA-512 file hashes. Verify integrity and authenticity. Browser-based. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'File Hash Checker â€” QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'File Hash Checker Free | QuickToolify', description: 'Calculate MD5, SHA256, SHA512 checksums. Verify file integrity. Browser-based. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'File Hash Checker', url: TOOL, applicationCategory: 'SecurityApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '9200', bestRating: '5', worstRating: '1' }, description: 'Free online file hash checker. Calculate and verify MD5, SHA-1, SHA-256 and SHA-512 checksums. All processing in browser â€” files never uploaded.' }

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I check a file\'s MD5 hash online?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your file, select MD5 as the hash algorithm and click Calculate. The MD5 hash is displayed instantly. Compare it with the expected hash to verify the file.' } },
    { '@type': 'Question', name: 'What is a file checksum and why verify it?', acceptedAnswer: { '@type': 'Answer', text: 'A checksum (hash) is a unique fingerprint of a file. Verifying checksums confirms a file was not corrupted during download or tampered with. Essential for software downloads, backups and security.' } },
    { '@type': 'Question', name: 'What hash algorithms are supported?', acceptedAnswer: { '@type': 'Answer', text: 'MD5, SHA-1, SHA-256 and SHA-512 are all supported. SHA-256 is the most widely used for security verification. MD5 is fast but less secure.' } },
    { '@type': 'Question', name: 'Is my file uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No â€” all hashing runs entirely in your browser using the Web Crypto API. Your file never leaves your device. 100% private.' } },
    { '@type': 'Question', name: 'Why is SHA-256 better than MD5?', acceptedAnswer: { '@type': 'Answer', text: 'SHA-256 produces a 256-bit hash and is cryptographically secure. MD5 (128-bit) has known collision vulnerabilities. Use SHA-256 for security-critical verification.' } },
    { '@type': 'Question', name: 'Is this file hash checker free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free forever. No account, no file size limits, no watermark. Works on any file type.' } },
  ],
}

const howToSchema = { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Check File Hash / Checksum Online Free', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload Your File', text: 'Drag & drop or click to select any file. Works with any file type and size.' }, { '@type': 'HowToStep', position: 2, name: 'Select Hash Algorithm', text: 'Choose MD5, SHA-1, SHA-256 or SHA-512 based on your verification requirement.' }, { '@type': 'HowToStep', position: 3, name: 'Verify Hash', text: 'Compare the calculated hash with the expected checksum to verify integrity.' }] }

const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` }, { '@type': 'ListItem', position: 3, name: 'File Hash Checker', item: TOOL }] }

export default function FileHashCheckerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="File Hash Checker"
          subtitle="Verify MD5, SHA-1, SHA-256, SHA-512 Checksums Free Online"
          description="Calculate and verify file checksums instantly. Confirm file integrity after downloads or before deployments. 100% browser-based â€” your file never leaves your device. No signup, free."
          rating={4.9} reviews="9.2K+ Reviews"
          category="File Tools" categorySlug="file-tools" slug="file-hash-checker"
          iconBg="#ede9fe" iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <FileHashCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About file-hash-checker">
          <div className="j2p-seo-content">
            <h2 id="about">File Hash Checker â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

                <HowItWorks
          title="How to Verify File Checksums in 3 Steps"
          subtitle="Instant â€” browser-based, 100% private"
          steps={[
            { number: '1', title: 'Upload Your File', description: 'Drag & drop or click to select any file. Works with software, archives, images, any file type.' },
            { number: '2', title: 'Choose Algorithm', description: 'Select MD5, SHA-1, SHA-256 or SHA-512. SHA-256 is recommended for security verification.' },
            { number: '3', title: 'Compare & Verify', description: 'Compare the calculated hash with the expected checksum from the source to confirm integrity.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify File Hash Checker?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free File & Security Tools"
          tools={[
            { name: 'Hash Generator', description: 'Generate MD5, SHA1, SHA256 from text', slug: 'hash-generator' },
            { name: 'File Compressor', description: 'Compress files to ZIP format', slug: 'file-compressor' },
            { name: 'Duplicate File Finder', description: 'Find duplicate files by hash', slug: 'duplicate-file-finder' },
            { name: 'File Metadata Extractor', description: 'Extract metadata from any file', slug: 'file-metadata-extractor' },
            { name: 'Base64 File Encoder', description: 'Encode files to Base64', slug: 'base64-file-encoder' },
            { name: 'Password Generator', description: 'Generate strong secure passwords', slug: 'password-generator' },
          ]}
        />
        <FAQ
          title="File Hash Checker â€” Frequently Asked Questions"
          faqs={[
            { question: 'How do I check a file\'s MD5 hash?', answer: 'Upload the file, select MD5, click Calculate. Instantly compare with the expected hash to verify.' },
            { question: 'What is a file checksum?', answer: 'A unique fingerprint of a file. Verifying checksums confirms the file was not corrupted or tampered with.' },
            { question: 'What hash algorithms are supported?', answer: 'MD5, SHA-1, SHA-256 and SHA-512. SHA-256 is recommended for security-critical verification.' },
            { question: 'Is my file uploaded to a server?', answer: 'No â€” all hashing runs in your browser using Web Crypto API. File never leaves your device.' },
            { question: 'Why is SHA-256 better than MD5?', answer: 'SHA-256 is cryptographically secure. MD5 has known collision vulnerabilities and should not be used for security.' },
            { question: 'Is it free?', answer: '100% free. No account, no file size limits.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="File tools, security tools, developer tools and more â€” 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
