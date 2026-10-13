import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import QrCodeClient from './QrCodeClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/qr-code-generator`

export const metadata: Metadata = {
  title: 'QR Code Generator â€” Free Online, Download PNG | QuickToolify',
  description: 'Generate QR codes for URLs, text, WiFi, email, and contact info. Download as PNG instantly. Free QR code generator â€” no signup, no watermark.',
  keywords: 'qr code generator, free qr code maker, generate qr code online, qr code creator no signup',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'QR Code Generator â€” Free Online, Download PNG',
    description: 'Generate QR codes for any content. Download PNG instantly. Free, no signup, no watermark.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=QR%20Code%20Generator&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81', width: 1200, height: 630, alt: 'QR Code Generator â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'QR Code Generator â€” Free Online', description: 'Generate QR codes free. Download PNG instantly. No signup.', images: ['https://www.quicktoolify.com/api/og?title=QR%20Code%20Generator&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How do I generate a QR code?', answer: 'Enter your URL, text, or other content in the input field and the QR code is generated instantly. Click Download to save it as a PNG image.' },
  { question: 'What types of content can I encode?', answer: 'You can encode URLs, plain text, email addresses, phone numbers, WiFi credentials, SMS messages, and vCard contact info.' },
  { question: 'Can I customize the QR code color?', answer: 'Yes. You can change both the foreground (QR dot) color and background color to match your brand.' },
  { question: 'What size is the downloaded QR code?', answer: 'You can choose output sizes from 128Ã—128 up to 1024Ã—1024 pixels. Larger sizes are better for print materials.' },
  { question: 'Is there a watermark on generated QR codes?', answer: 'No watermark â€” ever. QuickToolify QR codes are completely clean and ready to use commercially.' },
  { question: 'How long do QR codes last?', answer: 'QR codes for static content (plain text, URLs) last forever. The QR code itself never expires â€” as long as the destination URL exists, it will work.' },
  { question: 'Can I use the QR codes for commercial use?', answer: 'Yes. All QR codes generated with QuickToolify are free for personal and commercial use with no restrictions.' },
  { question: 'What is the best QR code size for printing?', answer: 'For business cards use at least 300Ã—300px. For posters or banners, use 600Ã—600px or larger to ensure reliable scanning from a distance.' },
]

const steps = [
  { number: '01', title: 'Enter Your Content', description: 'Type or paste a URL, text, email, phone number, or any content you want to encode.' },
  { number: '02', title: 'Customize (Optional)', description: 'Adjust colors, size, and error correction level to suit your needs.' },
  { number: '03', title: 'Download PNG', description: 'Click Download to save your QR code as a high-quality PNG image â€” no watermark.' },
]

const features = [
  { title: 'No Watermark', description: 'Clean QR codes, no watermark, free for personal and commercial use.' },
  { title: 'Custom Colors', description: 'Change foreground and background colors to match your brand.' },
  { title: 'Multiple Sizes', description: 'Download at 128px up to 1024px for any use case.' },
  { title: 'All Content Types', description: 'URL, text, email, phone, WiFi, vCard â€” all supported.' },
  { title: 'Instant Generation', description: 'QR code updates in real time as you type.' },
  { title: 'Free Forever', description: 'No signup, no account. Unlimited free QR codes.' },
]

const relatedTools = [
  { name: 'Barcode Generator', slug: 'barcode-generator', description: 'Generate barcodes for products.', category: 'File Tools' },
  { name: 'Favicon Generator', slug: 'favicon-generator', description: 'Create favicons from any image.', category: 'Image Tools' },
  { name: 'File Metadata Extractor', slug: 'file-metadata-extractor', description: 'Extract metadata from files.', category: 'File Tools' },
  { name: 'Random String Generator', slug: 'random-string-generator', description: 'Generate random strings.', category: 'Random Tools' },
  { name: 'Schema Generator', slug: 'schema-generator', description: 'Generate JSON-LD schema markup.', category: 'SEO Tools' },
  { name: 'Image Color Extractor', slug: 'image-color-extractor', description: 'Extract colors from images.', category: 'Image Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'QR Code Generator', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser',
    description: 'Free QR code generator. Create QR codes for URLs, text, WiFi, email, and contacts. Download as PNG with custom colors. No signup, no watermark.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '12400', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Generate a QR Code Free Online', totalTime: 'PT10S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` },
      { '@type': 'ListItem', position: 3, name: 'QR Code Generator', item: TOOL },
    ],
  },
}

export default function QrCodeGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="QR Code Generator â€” Free, No Watermark, Download PNG"
          subtitle="Create QR codes for URLs, text, WiFi, contacts instantly"
          description="Generate custom QR codes with color options. Download high-quality PNG. Free, no signup, no watermark."
          rating={4.9} reviews="12.4K+ Reviews"
          category="File Tools" categorySlug="file-tools"
          slug="qr-code-generator" iconBg="#f0fdf4" iconColor="#16a34a"
        />
        <SimpleAdSlots position="top" />
        <QrCodeClient />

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

        <section className="j2p-seo-section" aria-label="About qr-code-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Qr Code Generator â€” Free Online Tool</h2>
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

                <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose QR Code Generator" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
