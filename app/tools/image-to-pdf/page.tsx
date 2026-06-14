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
const TOOL = `${SITE}/tools/image-to-pdf`

export const metadata: Metadata = {
  title: 'Image to PDF Converter — JPG to PDF Free Online | QuickToolify',
  description: 'Convert JPG to PDF, PNG to PDF, WebP to PDF online FREE in seconds. High quality image to PDF — no signup, no watermark, 100% free. Full resolution PDF output. Works on mobile, tablet & desktop.',
  keywords: 'image to pdf, jpg to pdf, png to pdf, convert image to pdf, jpg to pdf converter, jpg to pdf free, image to pdf free online, convert jpg to pdf online free, png to pdf converter, photo to pdf, picture to pdf, jpeg to pdf, jpg to pdf no signup, jpg to pdf no watermark, convert photo to pdf free, image to pdf high quality',
  openGraph: {
    title: 'Image to PDF Converter — JPG to PDF Free Online | QuickToolify',
    description: 'Convert JPG, PNG, WebP images to PDF instantly. Full resolution, no signup, no watermark. 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify Image to PDF' }],
  },
  twitter: { card: 'summary_large_image', title: 'Image to PDF — JPG to PDF Free | QuickToolify', description: 'Convert JPG, PNG to PDF free. No signup, no watermark. Full resolution.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Image to PDF Converter',
  description: 'Free online image to PDF converter. Convert JPG, PNG, WebP images to PDF documents instantly. Browser-based, no upload, no signup.',
  url: TOOL, applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '24612', bestRating: '5', worstRating: '1' },
  featureList: ['JPG to PDF conversion', 'PNG to PDF conversion', 'WebP to PDF conversion', 'Full resolution output', 'Browser-based — no upload', 'No signup', 'No watermark'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert JPG to PDF for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your JPG on QuickToolify Image to PDF. It instantly converts to a PDF document. Download free — no signup, no watermark, no limits.' } },
    { '@type': 'Question', name: 'Can I convert PNG to PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! PNG, JPG and WebP are all supported. PNG transparency is replaced with white background in the PDF output.' } },
    { '@type': 'Question', name: 'Will image quality be maintained in the PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The PDF output preserves your original image at full resolution. No quality loss or downscaling.' } },
    { '@type': 'Question', name: 'How to convert photo to PDF on mobile?', acceptedAnswer: { '@type': 'Answer', text: 'Open quicktoolify.com/tools/image-to-pdf in your phone browser. Upload your photo and download the PDF directly. Works on all Android and iPhone browsers.' } },
    { '@type': 'Question', name: 'Is my image uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion happens in your browser using pdf-lib. Your image never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What is the maximum file size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload images up to 20MB. There is no limit on how many PDFs you can create.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert Image to PDF Online Free',
  description: 'Convert your JPG, PNG or WebP image to a PDF document in 3 steps.',
  totalTime: 'PT10S',
  step: [
    { '@type': 'HowToStep', name: 'Upload image', text: 'Upload your JPG, PNG or WebP image file.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Auto convert', text: 'Image is instantly converted to PDF in your browser.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download PDF', text: 'Download your PDF free. No watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Image Tools', item: `${SITE}/category/image-tools` },
    { '@type': 'ListItem', position: 3, name: 'Image to PDF Converter', item: TOOL },
  ],
}

export default function ImageToPdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="image-tools">
        <ToolHeader
          title="Image to PDF Converter"
          subtitle="Convert JPG, PNG & WebP to PDF Online Free — High Quality, Instant."
          description="JPG to PDF, PNG to PDF in seconds. Full resolution output. No signup, no watermark. 100% free image to PDF converter."
          rating={4.9} reviews="24.6K+ Reviews"
          category="Image Tools" categorySlug="image-tools" slug="image-to-pdf"
          iconBg="#fee2e2" iconColor="#ef4444"
        />

        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="image-to-pdf" toolName="Image to PDF Converter"
          outputExt="pdf" actionLabel="Convert to PDF" accentColor="#ef4444"
        />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">24K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JPG/PNG/WebP</span><span className="j2p-stat-lbl">Formats Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Full Res</span><span className="j2p-stat-lbl">No Quality Loss</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">&lt;3s</span><span className="j2p-stat-lbl">Conversion Time</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About Image to PDF Conversion">
          <div className="j2p-seo-content">
            <h2 id="about">Image to PDF Converter — Convert JPG, PNG to PDF Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free image to PDF converter</strong> converts your JPG, PNG and WebP images into professional
              PDF documents instantly — entirely in your browser using <strong>pdf-lib</strong>. No server upload, no signup, no watermark.
            </p>

            <h3 id="usecases">When Do You Need Image to PDF?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📋', title: 'Official Documents', desc: 'Many government forms require documents as PDF. Convert your JPG scan to PDF instantly.' },
                { icon: '🖨️', title: 'Print Ready', desc: 'PDF is the standard format for printing. Convert photos to PDF for professional print quality.' },
                { icon: '📧', title: 'Email Sharing', desc: 'PDF attachments are universally accepted and look professional on any device.' },
                { icon: '🛍️', title: 'E-commerce', desc: 'Create product catalogs by converting product images to PDF documents.' },
                { icon: '📚', title: 'Portfolio', desc: 'Convert design screenshots or artwork to PDF for professional portfolio sharing.' },
                { icon: '🏢', title: 'Business Reports', desc: 'Embed images into PDF reports for presentations and client deliverables.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">Best Free Image to PDF Converter — Comparison</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">ILoveIMG</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">Adobe Express</div>
              </div>
              {[
                ['100% Free Forever',    '✅',              '⚠️ Limited',   '❌ 2/day free', '⚠️ Limited'],
                ['No Signup Required',   '✅',              '✅',            '❌ Required',   '❌ Required'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded',   '❌ Uploaded',   '❌ Uploaded'],
                ['No Watermark',         '✅',              '✅',            '❌ Free limit', '⚠️ Limited'],
                ['Full Resolution PDF',  '✅',              '✅',            '✅',            '✅'],
                ['Unlimited Converts',   '✅',              '⚠️ Limited',   '❌ 2/day free', '⚠️ Limited'],
                ['100% Private',         '✅ No upload',    '❌',            '❌',            '❌'],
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

            <h3 id="formats">JPG to PDF, PNG to PDF, WebP to PDF</h3>
            <p>
              <strong>JPG to PDF</strong> — convert JPEG photos to PDF for official submissions, printing and email.
              <strong>PNG to PDF</strong> — transparent areas are automatically filled with white background in the PDF.
              <strong>WebP to PDF</strong> — convert modern web images to universally compatible PDF format.
              After converting, use our <Link href="/tools/pdf-to-word-converter" className="j2p-inline-link">PDF to Word</Link> tool
              to make the document editable.
            </p>
          </div>
        </section>

        <HowItWorks
          title="How to Convert Image to PDF in 3 Steps"
          subtitle="Fastest free image to PDF converter — under 3 seconds"
          steps={[
            { number: '1', title: 'Upload Image', description: 'Upload JPG, PNG or WebP image. Drag & drop or click to browse. Up to 20MB.' },
            { number: '2', title: 'Auto Convert', description: 'Image instantly converted to full-resolution PDF in your browser — no upload.' },
            { number: '3', title: 'Download PDF', description: 'Download your PDF free. No watermark, no signup, no limits.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Image to PDF Converter?"
          features={[
            { title: 'Full Resolution PDF', description: 'PDF output preserves your original image at full resolution — no downscaling, no compression.' },
            { title: 'JPG, PNG & WebP → PDF', description: 'All major image formats supported. PNG transparency becomes white background in PDF.' },
            { title: 'Browser-Based — Zero Upload', description: 'Uses pdf-lib locally. Your image never leaves your device — GDPR compliant.' },
            { title: 'Works on Mobile', description: 'Convert photos to PDF directly on iPhone or Android browser — no app needed.' },
            { title: 'Truly Unlimited Free', description: 'Unlike Smallpdf (2/day), QuickToolify is unlimited. No monthly limits, no signup.' },
            { title: 'No Watermark', description: 'Clean, professional PDF output with absolutely no watermarks added.' },
          ]}
        />

        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free PDF & Image Tools"
          tools={[
            { name: 'PDF to Image Converter', description: 'Convert PDF pages to JPG/PNG', slug: 'pdf-to-image' },
            { name: 'PDF to Word Converter', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'JPG to PNG Converter', description: 'Convert JPG to PNG format', slug: 'jpg-to-png' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ
          title="Frequently Asked Questions — Image to PDF Converter"
          subtitle="Everything about converting images to PDF online free"
          faqs={[
            { question: 'How to convert JPG to PDF for free?', answer: 'Upload your JPG on QuickToolify Image to PDF Converter. It instantly converts to PDF. Download free — no signup, no watermark, no limits.' },
            { question: 'Can I convert PNG to PDF?', answer: 'Yes! PNG, JPG and WebP are all supported. PNG transparency becomes white background in the PDF.' },
            { question: 'Will image quality be maintained in PDF?', answer: 'Yes. The PDF preserves your original image at full resolution. No quality loss.' },
            { question: 'How to convert photo to PDF on mobile?', answer: 'Open QuickToolify in your phone browser, upload your photo and download PDF directly. Works on all Android and iPhone browsers.' },
            { question: 'Is my image uploaded to a server?', answer: 'No. All conversion uses pdf-lib in your browser. Your image never leaves your device — 100% private.' },
            { question: 'What is the maximum file size?', answer: 'You can upload images up to 20MB. Unlimited conversions, completely free.' },
            { question: 'Can I convert multiple images to one PDF?', answer: 'Currently one image per PDF. Each creates a single-page PDF. Batch multi-image PDF is coming soon.' },
            { question: 'Is it really free?', answer: 'Yes. 100% free, unlimited, no signup, no watermark. Unlike Smallpdf (2/day free), QuickToolify has no daily limits.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="Image tools, PDF tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
