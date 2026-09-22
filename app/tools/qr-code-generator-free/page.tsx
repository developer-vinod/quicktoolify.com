import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import QRCodeGeneratorClient from './qrcodegeneratorclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/qr-code-generator-free`

export const metadata: Metadata = {
  title: 'QR Code Generator   -   Create Custom QR Codes Free Online | QuickToolify',
  description: 'Free QR code generator. Create QR codes for URLs, WiFi, vCards, SMS online free. Download as PNG instantly. No signup, no watermark   –   100% free.',
  keywords: 'QR code generator, free QR code, QR code maker, create QR code, WiFi QR code, qr code generator free online, generate qr code, qr code for url, qr code scanner',
  openGraph: {
    title: 'QR Code Generator - Create Free QR Codes Online',
    description: 'Generate custom QR codes for URLs, WiFi, vCards, SMS free. Download PNG instantly. No signup.',
    type: 'website',
    url: TOOL,
    siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=QR%20Code%20Generator&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81', width: 1200, height: 630, alt: 'QR Code Generator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'QR Code Generator - Free Online', description: 'Generate custom QR codes free. No signup, no watermark.', images: ['https://www.quicktoolify.com/api/og?title=QR%20Code%20Generator&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  {
    question: 'What can I encode in a QR code?',
    answer: 'URLs, WiFi credentials, contact info (vCard), SMS messages, emails, phone numbers, and plain text.',
  },
  {
    question: 'Can I customize the QR code colors?',
    answer: 'Yes! Change foreground and background colors to match your brand.',
  },
  {
    question: 'Is there a limit on data size?',
    answer: 'QR codes can handle up to 4KB of data, which is plenty for most uses.',
  },
]

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'QR Code Generator',
  description: 'Free online QR code generator. Create custom QR codes for URLs, WiFi, vCards, SMS. Download as PNG instantly. No signup required.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '7850', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What can I encode in a QR code?', acceptedAnswer: { '@type': 'Answer', text: 'URLs, WiFi credentials, contact info (vCard), SMS messages, emails, phone numbers, and plain text.' } },
    { '@type': 'Question', name: 'Can I customize QR code colors?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Change foreground and background colors to match your brand.' } },
    { '@type': 'Question', name: 'Is there a data size limit?', acceptedAnswer: { '@type': 'Answer', text: 'QR codes can handle up to 4KB of data, which is plenty for most uses.' } },
    { '@type': 'Question', name: 'How to use a QR code?', acceptedAnswer: { '@type': 'Answer', text: 'Users scan the QR code with a smartphone camera or QR code reader app. It instantly decodes the embedded URL or data.' } },
    { '@type': 'Question', name: 'Are QR codes secure?', acceptedAnswer: { '@type': 'Answer', text: 'QR codes themselves are not encrypted. Anyone who scans the QR code can see the encoded data. For sensitive information, use secure URLs with authentication.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Generate a QR Code Online Free',
  totalTime: 'PT2S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Enter your data', text: 'Type or paste the URL, WiFi info, or text you want to encode into the input field.' },
    { '@type': 'HowToStep', position: 2, name: 'Customize (optional)', text: 'Change QR code colors or error correction level if desired.' },
    { '@type': 'HowToStep', position: 3, name: 'Download', text: 'Click "Download" to save your QR code as PNG. Share or print instantly.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` },
    { '@type': 'ListItem', position: 3, name: 'QR Code Generator', item: TOOL },
  ],
}

export default function QRCodeGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout>
      <ToolHeader
        title="QR Code Generator"
        subtitle="Create custom QR codes free"
        description="Generate QR codes for URLs, WiFi, vCards, SMS. Download high-quality images instantly."
        rating={4.9}
        reviews="7.9K+ Reviews"
        category="File Tools"
        categorySlug="file-tools"
        slug="qr-code-generator-free"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <QRCodeGeneratorClient />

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

        <section className="j2p-seo-section" aria-label="About qr-code-generator-free">
          <div className="j2p-seo-content">
            <h2 id="about">Qr Code Generator Free — Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

              <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
    </>
  )
}
