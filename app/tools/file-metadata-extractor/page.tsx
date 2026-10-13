import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import FileMetadataClient from './FileMetadataClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/file-metadata-extractor`

export const metadata: Metadata = {
  title: 'File Metadata Extractor â€” View File Info Free Online | QuickToolify',
  description: 'Extract metadata from any file instantly. View file name, size, type, last modified date, and more. Free, no upload to server, 100% private.',
  keywords: 'file metadata extractor, view file metadata online, file info extractor, check file properties free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'File Metadata Extractor â€” View File Info Free Online',
    description: 'Extract metadata from any file instantly. Free, private â€” no upload to server.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=File%20Metadata%20Extractor&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81', width: 1200, height: 630, alt: 'File Metadata Extractor â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'File Metadata Extractor â€” Free Online', description: 'View file metadata instantly. Free, private, no upload.', images: ['https://www.quicktoolify.com/api/og?title=File%20Metadata%20Extractor&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'What metadata can this tool extract?', answer: 'The tool extracts file name, size (in bytes, KB, MB), MIME type, file extension, last modified date, and for images: dimensions, color space, and more.' },
  { question: 'Is my file uploaded to a server?', answer: 'No. Everything is processed 100% in your browser using the File API. Your file never leaves your device.' },
  { question: 'What file types are supported?', answer: 'All file types are supported for basic metadata (name, size, type, date). Images (JPEG, PNG, WebP, GIF) also show dimensions and additional EXIF data.' },
  { question: 'Can I extract EXIF data from photos?', answer: 'Yes. For JPEG photos, the tool reads EXIF metadata including camera model, GPS coordinates (if present), exposure settings, and more.' },
  { question: 'How do I use the file metadata extractor?', answer: 'Simply drag and drop your file onto the tool, or click to browse and select it. Metadata appears instantly â€” no button press needed.' },
  { question: 'Is this tool free?', answer: '100% free â€” no signup, no account, no file size limits. Use it as many times as you want.' },
  { question: 'Can I check multiple files at once?', answer: 'Yes, you can drop multiple files and the tool will display metadata for each file separately.' },
  { question: 'What is MIME type?', answer: 'MIME type identifies the format of a file. For example, "image/jpeg" for JPG files, "application/pdf" for PDFs, "text/plain" for .txt files.' },
]

const steps = [
  { number: '01', title: 'Drop or Select File', description: 'Drag and drop any file onto the tool, or click to browse and select from your device.' },
  { number: '02', title: 'Metadata Extracted Instantly', description: 'File name, size, type, MIME type, last modified date, and image dimensions appear immediately.' },
  { number: '03', title: 'Copy or Export', description: 'Copy individual values or export the full metadata as JSON for use in your projects.' },
]

const features = [
  { title: '100% Private', description: 'Files never leave your browser. Zero server uploads, zero data collection.' },
  { title: 'All File Types', description: 'Works with images, PDFs, videos, audio, documents â€” any file type.' },
  { title: 'EXIF Data Support', description: 'Extracts EXIF metadata from JPEG photos including camera info and GPS.' },
  { title: 'Drag & Drop', description: 'Drop multiple files at once to extract metadata from all of them.' },
  { title: 'JSON Export', description: 'Export all extracted metadata as a JSON file for programmatic use.' },
  { title: 'Free Forever', description: 'No signup, no limits, no cost. Works on any device with a browser.' },
]

const relatedTools = [
  { name: 'QR Code Generator', slug: 'qr-code-generator', description: 'Generate QR codes for any content.', category: 'File Tools' },
  { name: 'Epoch Converter', slug: 'epoch-converter', description: 'Convert Unix timestamps to dates.', category: 'Date & Time Tools' },
  { name: 'Image Color Extractor', slug: 'image-color-extractor', description: 'Extract colors from images.', category: 'Image Tools' },
  { name: 'Favicon Generator', slug: 'favicon-generator', description: 'Generate favicons from images.', category: 'Image Tools' },
  { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON.', category: 'Developer Tools' },
  { name: 'Number Base Converter', slug: 'number-base-converter', description: 'Convert decimal, binary, hex, octal.', category: 'Converter Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'File Metadata Extractor', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser',
    description: 'Free online file metadata extractor. View file name, size, type, MIME type, last modified date, and EXIF data instantly. 100% private â€” no uploads.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '2400', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Extract File Metadata Online Free', totalTime: 'PT5S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` },
      { '@type': 'ListItem', position: 3, name: 'File Metadata Extractor', item: TOOL },
    ],
  },
}

export default function FileMetadataExtractorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="File Metadata Extractor â€” View File Properties Free"
          subtitle="Extract name, size, type, MIME, EXIF data instantly"
          description="Drop any file to instantly view its metadata. 100% private â€” nothing is uploaded to any server."
          rating={4.8} reviews="2.4K+ Reviews"
          category="File Tools" categorySlug="file-tools"
          slug="file-metadata-extractor" iconBg="#fdf4ff" iconColor="#9333ea"
        />
        <SimpleAdSlots position="top" />
        <FileMetadataClient />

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

        <section className="j2p-seo-section" aria-label="About file-metadata-extractor">
          <div className="j2p-seo-content">
            <h2 id="about">File Metadata Extractor â€” Free Online Tool</h2>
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

        <WhyChoose title="Why Choose File Metadata Extractor" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
