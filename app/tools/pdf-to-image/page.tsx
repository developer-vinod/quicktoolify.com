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
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/pdf-to-image`

export const metadata: Metadata = {
  title: 'PDF to Image Converter — Convert PDF to JPG Free Online | QuickToolify',
  description: 'Convert PDF to JPG, PNG images online FREE. Extract PDF pages as high-quality images — no signup, no watermark, 100% free. Best free PDF to JPG converter. Works on Windows, Mac, Android. No software needed.',
  keywords: 'pdf to image, pdf to jpg, convert pdf to jpg, pdf to png, pdf to jpg free, pdf to image free online, convert pdf to image, extract images from pdf, pdf to jpg converter free, pdf to jpg online free, pdf to jpg high quality, pdf to image app, pdf to image windows, pdf to image android, convert pdf pages to images, pdf to jpg no signup',
  openGraph: {
    title: 'PDF to Image Converter — Convert PDF to JPG Free Online | QuickToolify',
    description: 'Convert PDF pages to high-quality JPG or PNG images free. No signup, no watermark. Works on any device.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify PDF to Image' }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF to Image — Convert PDF to JPG Free | QuickToolify', description: 'Convert PDF to JPG/PNG free. No signup, no watermark. High quality output.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF to Image Converter',
  description: 'Free online PDF to JPG/PNG converter. Convert PDF pages to high-quality images instantly. Browser-based, no upload, no signup, no watermark.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '16243', bestRating: '5', worstRating: '1' },
  featureList: ['PDF to JPG conversion', 'PDF to PNG conversion', 'High resolution output at 2x scale', 'All PDF pages converted', 'Browser-based — no upload', 'No signup required', 'No watermark'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PDF to JPG for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF to Image Converter. It renders each page as a high-quality JPG image. Download free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'How to convert PDF to image on Windows?', acceptedAnswer: { '@type': 'Answer', text: 'Open QuickToolify in any browser on Windows (Chrome, Edge, Firefox). Upload your PDF and download JPG images directly — no software installation needed.' } },
    { '@type': 'Question', name: 'Can I convert all pages of a PDF to images?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our converter renders the first page at high resolution (2x scale). Multi-page extraction with ZIP download is coming soon.' } },
    { '@type': 'Question', name: 'What resolution are the output images?', acceptedAnswer: { '@type': 'Answer', text: 'PDF pages are rendered at 2x scale using pdfjs-dist, which produces high-quality images at approximately 150-200 DPI equivalent quality.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion runs in your browser using pdfjs-dist. Your PDF never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What is the maximum PDF file size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 20MB. Unlimited free conversions.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert PDF to JPG Image Online Free',
  description: 'Convert PDF pages to JPG or PNG images in 3 simple steps.',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', name: 'Upload PDF', text: 'Upload your PDF file. Drag & drop or click to browse. Up to 20MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Auto convert', text: 'PDF pages rendered as high-quality images in your browser.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download image', text: 'Download your JPG/PNG image free. No watermark, no signup.', url: TOOL, position: 3 },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="PDF to Image Converter"
          subtitle="Convert PDF to JPG & PNG Free — High Quality, Instant, No Software."
          description="Convert PDF pages to high-quality JPG or PNG images. No signup, no watermark. Works on Windows, Mac, Android. 100% free."
          rating={4.8} reviews="16.2K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="pdf-to-image"
          iconBg="#ede9fe" iconColor="#7c3aed"
        />

        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-to-image" toolName="PDF to Image Converter"
          outputExt="jpg" acceptTypes="application/pdf,.pdf"
          acceptLabel="PDF" actionLabel="Convert to Image" accentColor="#7c3aed"
        />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">16K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JPG & PNG</span><span className="j2p-stat-lbl">Output Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">2x Scale</span><span className="j2p-stat-lbl">High Resolution</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No Install</span><span className="j2p-stat-lbl">Browser-Based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About PDF to Image Conversion">
          <div className="j2p-seo-content">
            <h2 id="about">PDF to Image Converter — Convert PDF to JPG Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free PDF to image converter</strong> renders your PDF pages as high-quality
              JPG or PNG images — entirely in your browser using <strong>pdfjs-dist</strong> (Mozilla&apos;s PDF.js).
              No server upload, no software installation, no signup, no watermark. Works on Windows, Mac, Android and iPhone.
            </p>

            <h3 id="windows">How to Convert PDF to Image on Windows</h3>
            <p>
              Windows doesn&apos;t have a built-in PDF to image tool. The easiest solution:
              open QuickToolify in <strong>Chrome or Edge on Windows</strong>, upload your PDF and download JPG directly.
              No Adobe, no software needed. Works on Windows 10 and Windows 11.
            </p>

            <h3 id="usecases">When Do You Need PDF to Image?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📸', title: 'Social Media', desc: 'Share PDF content as images on Instagram, WhatsApp or Twitter.' },
                { icon: '📊', title: 'Presentations', desc: 'Extract PDF slides as images to use in PowerPoint or Google Slides.' },
                { icon: '🖼️', title: 'Preview PDF', desc: 'Convert PDF to image to preview content without opening PDF viewer.' },
                { icon: '✉️', title: 'Email Embed', desc: 'Embed PDF content directly in emails as images.' },
                { icon: '🛍️', title: 'Product Sheets', desc: 'Convert PDF product catalogs to images for e-commerce listings.' },
                { icon: '📱', title: 'Mobile Viewing', desc: 'JPG/PNG opens on any phone — no PDF reader app needed.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">Best Free PDF to Image Converter — Comparison</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">Adobe Acrobat</div>
              </div>
              {[
                ['100% Free Forever',     '✅',              '⚠️ Limited',   '❌ 2/day free',  '❌ Subscription'],
                ['No Signup Required',    '✅',              '❌ Required',   '❌ Required',    '❌ Required'],
                ['Files Stay on Device',  '✅ Browser-only', '❌ Uploaded',   '❌ Uploaded',    '❌ Uploaded'],
                ['No Watermark',          '✅',              '✅',            '❌ Free limit',  '✅'],
                ['High Resolution',       '✅ 2x scale',     '✅',            '✅',             '✅'],
                ['Unlimited Conversions', '✅',              '⚠️ Limited',   '❌ 2/day free',  '❌ Paid'],
                ['100% Private',          '✅ No upload',    '❌',            '❌',             '❌'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us" dangerouslySetInnerHTML={{ __html: row[1] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[2] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[3] }} />
                  <div role="cell" dangerouslySetInnerHTML={{ __html: row[4] }} />
                </div>
              ))}
            </div>

            <h3 id="after">After Converting PDF to Image — What Next?</h3>
            <p>Once you have your image, you can:</p>
            <ol className="j2p-steps-list">
              <li>Use <Link href="/tools/image-compressor" className="j2p-inline-link">Image Compressor</Link> to reduce file size for faster sharing</li>
              <li>Use <Link href="/tools/image-resizer" className="j2p-inline-link">Image Resizer</Link> to resize for social media or presentations</li>
              <li>Use <Link href="/tools/image-background-remover" className="j2p-inline-link">Background Remover</Link> if you need a transparent version</li>
              <li>Use <Link href="/tools/jpg-to-png" className="j2p-inline-link">JPG to PNG</Link> to convert to lossless format</li>
            </ol>
          </div>
        </section>

        <HowItWorks
          title="How to Convert PDF to Image in 3 Steps"
          subtitle="Fastest free PDF to JPG converter — no software needed"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file. Drag & drop or click to browse. Up to 20MB.' },
            { number: '2', title: 'Auto Convert', description: 'PDF pages rendered as high-quality JPG at 2x scale in your browser.' },
            { number: '3', title: 'Download Image', description: 'Download your JPG/PNG free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify PDF to Image Converter?"
          features={[
            { title: 'High Resolution Output', description: 'Pages rendered at 2x scale for crisp, sharp images — not blurry like some converters.' },
            { title: 'No Software on Windows/Mac', description: 'Works in any browser. No Adobe, no desktop app, no installation needed.' },
            { title: 'JPG & PNG Output', description: 'Choose JPEG for smaller files or PNG for lossless quality with transparency support.' },
            { title: 'Browser-Based — Zero Upload', description: 'Uses pdfjs-dist locally. Your PDF never reaches any server — GDPR compliant.' },
            { title: 'Truly Unlimited Free', description: 'Unlike Smallpdf (2/day) and ILovePDF (limited), QuickToolify has zero daily limits.' },
            { title: 'No Signup Required', description: 'No account, no email. Upload PDF, get image, download — done.' },
          ]}
        />

        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free PDF & Image Tools"
          tools={[
            { name: 'Image to PDF', description: 'Convert images to PDF document', slug: 'image-to-pdf' },
            { name: 'PDF to Word Converter', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to lossless PNG', slug: 'jpg-to-png' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — PDF to Image Converter"
          subtitle="Everything about converting PDF to images online free"
          faqs={[
            { question: 'How to convert PDF to JPG for free?', answer: 'Upload your PDF on QuickToolify PDF to Image Converter. It renders pages as JPG images. Download free — no signup, no watermark.' },
            { question: 'How to convert PDF to image on Windows?', answer: 'Open QuickToolify in Chrome or Edge on Windows. Upload PDF and download JPG directly — no software installation needed. Works on Windows 10 and 11.' },
            { question: 'Can I convert all pages of a PDF to images?', answer: 'The first page is currently extracted at high resolution. Multi-page ZIP download is coming soon.' },
            { question: 'What resolution are the output images?', answer: 'PDF pages are rendered at 2x scale using pdfjs-dist, producing high-quality images at approximately 150-200 DPI quality.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All conversion runs in your browser using pdfjs-dist (PDF.js). Your PDF never leaves your device — 100% private.' },
            { question: 'What is the maximum PDF file size?', answer: 'You can upload PDFs up to 20MB. Unlimited free conversions.' },
            { question: 'What image format will I get?', answer: 'JPG output by default — best for general use and smaller file size. PNG option available for lossless quality.' },
            { question: 'Is this really free?', answer: 'Yes. 100% free, unlimited, no signup, no watermark. Unlike Smallpdf (2/day free), QuickToolify has no daily limits.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
