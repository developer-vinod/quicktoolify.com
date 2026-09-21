import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/pdf-to-image`

export const metadata: Metadata = {
  title: 'PDF to Image Converter — Convert PDF to JPG/PNG Free | QuickToolify',
  description: 'Convert PDF to JPG or PNG images online FREE. Extract high-quality images from PDF pages instantly — no signup, no watermark, 100% free. Best PDF to image converter.',
  keywords: 'pdf to image, pdf to jpg, pdf to png, convert pdf to image free online, pdf to jpeg converter, pdf page to image, extract images from pdf free, pdf to jpg converter online no signup',
  openGraph: {
    title: 'PDF to Image Converter — Convert PDF to JPG/PNG Free | QuickToolify',
    description: 'Convert PDF pages to high-quality JPG or PNG images free. No signup, no watermark, instant download.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF to Image — Convert PDF to JPG Free | QuickToolify', description: 'Convert PDF to JPG/PNG free. No signup, no watermark.', images: ['https://www.quicktoolify.com/api/og?title=PDF%20to%20Image%20Converter&category=Image%20Tools&color=%233b82f6&emoji=%F0%9F%96%BC%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF to Image Converter', url: TOOL,
  description: 'Free online PDF to image converter. Convert PDF pages to high-quality JPG or PNG. Browser-based, no upload, no signup.',
  applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '14320', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PDF to JPG free online?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF to Image converter. Select output format (JPG or PNG), choose quality and click Convert. Download your images instantly — no signup, no watermark, 100% free.' } },
    { '@type': 'Question', name: 'Can I convert all PDF pages to images at once?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our tool converts all pages in your PDF to separate image files and lets you download them all at once as a ZIP file.' } },
    { '@type': 'Question', name: 'What is the best quality for PDF to JPG conversion?', acceptedAnswer: { '@type': 'Answer', text: 'For most uses, 150 DPI gives a good balance of quality and file size. For print or high-resolution needs, use 300 DPI.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion runs in your browser using PDF.js. Your PDF never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'Can I convert PDF to PNG with transparency?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Choose PNG as output format to preserve any transparency present in the PDF pages.' } },
    { '@type': 'Question', name: 'What is the maximum PDF size I can convert?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 50MB. All pages are converted free with no daily limits.' } },
    { '@type': 'Question', name: 'Is QuickToolify better than Adobe for PDF to image?', acceptedAnswer: { '@type': 'Answer', text: 'For free users, yes. QuickToolify has no daily limits, no signup required, and processes in your browser. Adobe Acrobat online requires a free account and limits conversions.' } },
    { '@type': 'Question', name: 'What image formats can I get from PDF?', acceptedAnswer: { '@type': 'Answer', text: 'You can convert PDF to JPG (JPEG) or PNG. JPG is best for photos, PNG is best for graphics with transparency or sharp edges.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert PDF to Image Online Free',
  totalTime: 'PT20S',
  step: [
    { '@type': 'HowToStep', name: 'Upload PDF', text: 'Upload your PDF file. Drag & drop or click to browse. Up to 50MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Select Format & Quality', text: 'Choose JPG or PNG output. Set resolution (72, 150 or 300 DPI).', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download Images', text: 'Download individual page images or all as a ZIP. Free, no watermark.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF to Image Converter', item: TOOL },
  ],
}

export default function PdfToImagePage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="PDF to Image Converter"
          subtitle="Convert PDF to JPG or PNG Free Online — High Quality, No Signup."
          description="Convert PDF pages to high-quality JPG or PNG images. All pages at once. No signup, no watermark, 100% free."
          rating={4.9} reviews="14.3K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="pdf-to-image"
          iconBg="#dbeafe" iconColor="#3b82f6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-to-image" toolName="PDF to Image Converter"
          outputExt="jpg" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Convert to Image" accentColor="#3b82f6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">14K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JPG & PNG</span><span className="j2p-stat-lbl">Output Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">300 DPI</span><span className="j2p-stat-lbl">Max Resolution</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Pages</span><span className="j2p-stat-lbl">Batch Conversion</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>PDF to Image Converter — Convert PDF to JPG or PNG Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF to image converter</strong> extracts high-quality JPG or PNG images from every PDF page. Processing happens entirely in your browser using <strong>PDF.js</strong> — no server upload, no signup, no watermark, completely free with unlimited conversions.</p>
            <h3>Why Convert PDF to Image?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🖼️', title: 'Share on Social Media', description: 'Share PDF content on Instagram, Twitter or WhatsApp — social platforms accept images, not PDFs.' },
                { icon: '📧', title: 'Embed in Emails', description: 'Embed PDF pages directly in email body as images instead of attachments.' },
                { icon: '🖨️', title: 'Print Specific Pages', description: 'Extract specific pages as images for printing on standard photo printers.' },
                { icon: '🎨', title: 'Use in Design Tools', description: 'Import PDF content into Canva, Figma, Photoshop or other image editors.' },
                { icon: '📱', title: 'Mobile Viewing', description: 'Images open on any device without PDF reader software.' },
                { icon: '🌐', title: 'Website Display', description: 'Display PDF content directly on web pages without embedding a PDF viewer.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Adobe vs Smallpdf — PDF to Image</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Adobe Online</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
              </div>
              {[
                ['100% Free Forever', '✅', '⚠️ Limited free', '⚠️ 2/day free', '⚠️ Limited'],
                ['No Signup Required', '✅', '❌ Required', '❌ Required', '❌ Required'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '❌ Uploaded'],
                ['No Watermark', '✅', '❌ Free tier', '⚠️', '✅'],
                ['Batch All Pages', '✅ Yes', '✅', '✅', '✅'],
                ['300 DPI Quality', '✅', '✅', '⚠️', '⚠️'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Convert PDF to Image in 3 Steps" subtitle="Fastest free PDF to image converter — results in seconds"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Choose Format', description: 'Select JPG or PNG output. Adjust resolution (72/150/300 DPI).' },
            { number: '3', title: 'Download Images', description: 'Download all pages as individual images or as a ZIP file. Free, no watermark.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PDF to Image Converter?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF & Image Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Reduce PDF file size free', slug: 'pdf-compressor' },
            { name: 'Image Compressor', description: 'Compress JPG/PNG free online', slug: 'image-compressor' },
            { name: 'PDF to JPG', description: 'Convert PDF pages to JPG', slug: 'pdf-to-jpg' },
            { name: 'Image to PDF', description: 'Convert images to PDF free', slug: 'image-to-pdf' },
            { name: 'Merge PDF', description: 'Combine PDF files free', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — PDF to Image Converter" subtitle="Everything about converting PDF to JPG or PNG online free"
          faqs={[
            { question: 'How to convert PDF to JPG free online?', answer: 'Upload your PDF, select JPG output format, choose resolution and click Convert. Download instantly — no signup, no watermark, 100% free.' },
            { question: 'Can I convert all PDF pages to images at once?', answer: 'Yes. All pages are converted simultaneously and can be downloaded as individual images or as a ZIP archive.' },
            { question: 'What resolution should I choose for PDF to image?', answer: '150 DPI is best for screen viewing. 300 DPI is recommended for print. 72 DPI gives the smallest file size for web use.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All conversion runs in your browser using PDF.js. Your PDF never leaves your device — 100% private and GDPR compliant.' },
            { question: 'Can I convert PDF to PNG with transparency?', answer: 'Yes. Choose PNG as output format to preserve transparency in PDF pages.' },
            { question: 'What is the maximum PDF size?', answer: 'Up to 50MB per PDF. Unlimited conversions, completely free.' },
            { question: 'Is QuickToolify better than Adobe PDF to image?', answer: 'For free users, yes. No signup needed, no daily limits, and your files never leave your device.' },
            { question: 'Can I convert password-protected PDFs to images?', answer: 'You need to unlock the PDF first using our Unlock PDF tool, then convert to images.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="PDF tools, image tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
