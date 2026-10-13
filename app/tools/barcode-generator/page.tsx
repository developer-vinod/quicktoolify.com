import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import BarcodeGeneratorClient from '@/components/BarcodeGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/barcode-generator`

export const metadata: Metadata = {
  title: 'Barcode Generator Free Online â€” Code128, EAN-13, UPC, QR Codes | QuickToolify',
  description: 'Free Barcode Generator Online â€” Generate Code128, EAN-13, EAN-8, UPC-A, Code39 barcodes. Download PNG or SVG. No signup, no watermark, unlimited use, 100% free.',
  keywords: 'barcode generator free, barcode maker online, code128 generator, ean13 generator, upc barcode generator, barcode creator, generate barcode online free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Barcode Generator Free Online â€” Code128, EAN-13, UPC',
    description: 'Generate professional barcodes online free. Code128, EAN-13, UPC, Code39. Download PNG/SVG. No signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Barcode%20Generator%20Free%20Online&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81', width: 1200, height: 630, alt: 'Barcode Generator Free Online â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Free Barcode Generator Online | QuickToolify', description: 'Generate Code128, EAN-13, UPC barcodes free. Download PNG/SVG. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Barcode Generator Online', url: TOOL, applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '11200', bestRating: '5', worstRating: '1' }, description: 'Free online barcode generator. Create Code128, EAN-13, EAN-8, UPC-A and Code39 barcodes. Download as PNG or SVG.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I generate a barcode online for free?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your data, select barcode type (Code128, EAN-13, UPC, Code39), adjust size and download as PNG or SVG. 100% free, no signup required.' } },
    { '@type': 'Question', name: 'What barcode formats are supported?', acceptedAnswer: { '@type': 'Answer', text: 'Code128 (universal alphanumeric), EAN-13 and EAN-8 (European retail), UPC-A (North American retail), and Code39 (alphanumeric for logistics).' } },
    { '@type': 'Question', name: 'Can I use these barcodes in retail?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. EAN-13 and UPC-A are standard for retail products. Code128 is used in logistics and shipping. Generated barcodes include proper check digits and are scannable.' } },
    { '@type': 'Question', name: 'What file formats can I download?', acceptedAnswer: { '@type': 'Answer', text: 'Download as PNG (raster, for printing and digital use) or SVG (vector, for scalable print without quality loss).' } },
    { '@type': 'Question', name: 'Are the generated barcodes scannable?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. All barcodes generated include proper check digits and comply with their respective standards. They can be scanned by any standard barcode scanner.' } },
    { '@type': 'Question', name: 'What is the difference between Code128 and EAN-13?', acceptedAnswer: { '@type': 'Answer', text: 'Code128 stores alphanumeric data and is used for shipping/logistics. EAN-13 stores 13-digit numbers and is the global retail standard for product identification.' } },
    { '@type': 'Question', name: 'Is this barcode generator really free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free forever. No account required, no watermark, no daily limits, no hidden fees.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Generate a Barcode Online Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter Data', text: 'Type the text or number you want to encode in the barcode.' }, { '@type': 'HowToStep', position: 2, name: 'Choose Barcode Type', text: 'Select format â€” Code128, EAN-13, UPC-A, or Code39 depending on your use case.' }, { '@type': 'HowToStep', position: 3, name: 'Download PNG or SVG', text: 'Preview your barcode and download as PNG or SVG. Print-ready, scanner-compatible.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` }, { '@type': 'ListItem', position: 3, name: 'Barcode Generator', item: TOOL }] },
}

export default function BarcodeGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="Barcode Generator Online"
          subtitle="Free Barcode Maker â€” Code128, EAN-13, UPC, Code39"
          description="Generate professional barcodes online free. Supports Code128, EAN-13, EAN-8, UPC-A, Code39. Download PNG or SVG. No signup, no watermark, unlimited use."
          rating={4.8} reviews="11.2K+ Reviews"
          category="File Tools" categorySlug="file-tools" slug="barcode-generator"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <BarcodeGeneratorClient />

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

        <section className="j2p-seo-section" aria-label="About barcode-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Barcode Generator â€” Free Online Tool</h2>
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
          title="How to Generate Barcodes in 3 Steps"
          subtitle="30 seconds â€” scanner-ready output"
          steps={[
            { number: '1', title: 'Enter Your Data', description: 'Type the text or number to encode. For EAN-13 use 13 digits, for UPC use 12 digits, for Code128 use any alphanumeric.' },
            { number: '2', title: 'Select Barcode Format', description: 'Choose Code128 (universal), EAN-13/8 (retail Europe), UPC-A (retail USA), or Code39 (logistics).' },
            { number: '3', title: 'Download PNG or SVG', description: 'Preview the barcode and download as PNG for printing or SVG for scalable vector use.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Barcode Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free File & Utility Tools"
          tools={[
            { name: 'QR Code Generator', description: 'Generate QR codes for URLs, WiFi, vCards', slug: 'qr-code-generator-free' },
            { name: 'QR Code Reader', description: 'Scan and decode QR codes online', slug: 'qr-code-reader' },
            { name: 'File Compressor', description: 'Compress files to ZIP format free', slug: 'file-compressor' },
            { name: 'File Hash Checker', description: 'Calculate MD5, SHA1, SHA256 hashes', slug: 'file-hash-checker' },
            { name: 'Image Compressor', description: 'Compress JPG, PNG images up to 90%', slug: 'image-compressor' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size free online', slug: 'pdf-compressor' },
          ]}
        />
        <FAQ
          title="Barcode Generator â€” Frequently Asked Questions"
          faqs={[
            { question: 'How do I generate a barcode online for free?', answer: 'Enter your data, select barcode type, adjust size and download PNG or SVG. 100% free, no signup.' },
            { question: 'What barcode formats are supported?', answer: 'Code128 (universal), EAN-13, EAN-8 (European retail), UPC-A (North American retail), Code39 (logistics).' },
            { question: 'Can I use these barcodes in retail?', answer: 'Yes. EAN-13 and UPC-A are retail standards. Generated barcodes include proper check digits and are scanner-compatible.' },
            { question: 'What file formats can I download?', answer: 'PNG (for digital/print use) or SVG (scalable vector, best for large-format printing without quality loss).' },
            { question: 'Are the generated barcodes valid and scannable?', answer: 'Yes. All barcodes include proper check digits per their respective standards and can be scanned by any barcode scanner.' },
            { question: 'What is Code128 used for?', answer: 'Code128 is the most versatile barcode format â€” stores alphanumeric data of any length. Used in shipping, logistics, inventory.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="File tools, image tools, PDF tools, developer tools and more â€” 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
