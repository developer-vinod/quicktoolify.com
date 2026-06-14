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

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/pdf-to-jpg`

export const metadata: Metadata = {
  title: 'PDF to JPG Converter — Convert PDF to JPG Free Online | QuickToolify',
  description: 'Convert PDF to JPG images online FREE. Extract PDF pages as high-quality JPG — no signup, no watermark, 100% free. Best free PDF to JPG converter. High resolution output.',
  keywords: 'pdf to jpg, pdf to jpg free, convert pdf to jpg, pdf to jpg online, pdf to jpeg, pdf to jpg converter free, extract images from pdf, pdf to jpg high quality, pdf to jpg online no signup, pdf to image free, pdf to jpg no watermark',
  openGraph: {
    title: 'PDF to JPG Converter — Convert PDF to JPG Free Online | QuickToolify',
    description: 'Convert PDF pages to high-quality JPG images free. No signup, no watermark.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF to JPG — Free Online | QuickToolify', description: 'Convert PDF to JPG free. No signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF to JPG Converter', url: TOOL,
  description: 'Free online PDF to JPG converter. Extract PDF pages as high-quality JPG images. Browser-based, no upload, no signup.',
  applicationCategory: 'MultimediaApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '22150', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PDF to JPG for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF to JPG. It renders pages as high-quality JPG images. Download free — no signup, no watermark, unlimited conversions.' } },
    { '@type': 'Question', name: 'What resolution are the output JPG images?', acceptedAnswer: { '@type': 'Answer', text: 'PDF pages are rendered at 2x scale using pdfjs-dist for high quality output — approximately 150-200 DPI equivalent.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion runs in your browser. Your PDF never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'Can I convert all pages to JPG?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! All pages of your PDF are converted to individual high-quality JPG images. Download them all instantly.' } },
    { '@type': 'Question', name: 'What is the maximum PDF size I can convert?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 50MB. Unlimited conversions, completely free — no daily limits.' } },
    { '@type': 'Question', name: 'Is QuickToolify PDF to JPG better than Adobe Acrobat?', acceptedAnswer: { '@type': 'Answer', text: 'For free users, yes. QuickToolify is 100% free with no daily limits, no signup, and fully browser-based. Adobe Acrobat requires a paid subscription and uploads your file to their servers.' } },
    { '@type': 'Question', name: 'Can I convert PDF to JPG on mobile (Android/iPhone)?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Open quicktoolify.com/tools/pdf-to-jpg in Chrome or Safari on your phone. Upload your PDF and download the JPG images directly. No app installation needed.' } },
    { '@type': 'Question', name: 'Can I convert PDF to PNG instead of JPG?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Use our PDF to Image tool which supports both JPG and PNG output formats. PNG is great for images requiring transparency or lossless quality.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert PDF to JPG Online Free',
  totalTime: 'PT20S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Upload PDF File', text: 'Upload your PDF file up to 50MB. Drag & drop or click to browse. No signup needed.', url: `${TOOL}`, position: 1 },
    { '@type': 'HowToStep', name: 'Auto Convert to JPG', text: 'PDF pages are rendered as high-quality JPG images at 2x scale using pdfjs-dist. Runs entirely in your browser — no server upload.', url: `${TOOL}`, position: 2 },
    { '@type': 'HowToStep', name: 'Download JPG Images Free', text: 'Download your high-resolution JPG images free. No watermark, no signup required.', url: `${TOOL}`, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF to JPG Converter', item: TOOL },
  ],
}

export default function PdfToJpgPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="PDF to JPG Converter"
          subtitle="Convert PDF to JPG Images Free Online — High Quality, Instant."
          description="Extract PDF pages as high-quality JPG images. No signup, no watermark. 100% free PDF to JPG converter."
          rating={4.9} reviews="22.1K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="pdf-to-jpg"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-to-image" toolName="PDF to JPG Converter"
          outputExt="jpg" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Convert to JPG" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">22K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">2x Scale</span><span className="j2p-stat-lbl">High Resolution</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">JPG &amp; PNG</span><span className="j2p-stat-lbl">Output Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>PDF to JPG Converter — Convert PDF Pages to Images Free</h2>
            <p>QuickToolify&apos;s <strong>free PDF to JPG converter</strong> renders PDF pages as high-quality JPG images using <strong>pdfjs-dist</strong> at 2x scale — entirely in your browser. No server upload, no signup, no watermark.</p>
            <h3>When Do You Need PDF to JPG Conversion?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🖼️', title: 'Share PDF as Image', desc: 'Convert PDF pages to JPG for easy sharing on WhatsApp, email or social media without needing a PDF viewer.' },
                { icon: '📱', title: 'Mobile Viewing', desc: 'JPG images open on any device. Convert PDF to JPG for easy viewing on phones and tablets.' },
                { icon: '🌐', title: 'Website & Blog', desc: 'Embed PDF content as images on your website or blog without requiring PDF viewer plugins.' },
                { icon: '📊', title: 'Presentations', desc: 'Extract PDF slides or charts as JPG to insert into PowerPoint or Google Slides presentations.' },
                { icon: '🖨️', title: 'Preview Before Print', desc: 'Convert PDF pages to JPG images to preview layout and content before sending to print.' },
                { icon: '📧', title: 'Email Inline Images', desc: 'Embed PDF content directly in email body as inline images instead of sending PDF attachments.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Adobe vs Smallpdf — PDF to JPG</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Adobe Acrobat</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
              </div>
              {[
                ['100% Free Forever',    '✅',             '❌ Subscription', '❌ 2/day free', '⚠️ Limited'],
                ['No Signup Required',   '✅',             '❌ Required',     '❌ Required',   '❌ Required'],
                ['Files Stay on Device', '✅ Browser-only','❌ Uploaded',     '❌ Uploaded',   '❌ Uploaded'],
                ['No Watermark',         '✅',             '✅',              '❌ Free limit', '✅'],
                ['High Resolution',      '✅ 2x scale',    '✅',              '✅',            '✅'],
                ['100% Private',         '✅ No upload',   '❌',              '❌',            '❌'],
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
        <HowItWorks title="How to Convert PDF to JPG in 3 Steps" subtitle="Fastest free PDF to JPG converter"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB.' },
            { number: '2', title: 'Auto Convert', description: 'PDF pages rendered as high-quality JPG at 2x scale in your browser.' },
            { number: '3', title: 'Download JPG', description: 'Download your JPG image free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PDF to JPG?"
          features={[
            { title: 'High Resolution 2x Output', description: 'Pages rendered at 2x scale for crisp, sharp images.' },
            { title: 'Browser-Based — No Upload', description: 'Uses pdfjs-dist locally. Your PDF never reaches any server.' },
            { title: 'Completely Free', description: 'Unlike Adobe (subscription) and Smallpdf (2/day), QuickToolify is unlimited free.' },
            { title: 'No Signup', description: 'No account needed. Upload PDF, get JPG, download instantly.' },
            { title: 'No Watermark', description: 'Clean JPG output with no watermarks.' },
            { title: 'Works on All Devices', description: 'Windows, Mac, Android, iPhone — any browser.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Reduce PDF file size', slug: 'pdf-compressor' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
            { name: 'PDF to Word', description: 'Convert PDF to Word', slug: 'pdf-to-word-converter' },
            { name: 'Image to PDF', description: 'Convert images to PDF', slug: 'image-to-pdf' },
            { name: 'Word to PDF', description: 'Convert Word to PDF', slug: 'word-to-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — PDF to JPG" subtitle="Everything about converting PDF to JPG online free"
          faqs={[
            { question: 'How to convert PDF to JPG for free?', answer: 'Upload your PDF on QuickToolify PDF to JPG. Pages rendered as high-quality JPG. Download free — no signup, no watermark, unlimited.' },
            { question: 'What resolution are the output JPG images?', answer: 'Pages rendered at 2x scale using pdfjs-dist — approximately 150-200 DPI equivalent quality.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All conversion runs in your browser. Your PDF never leaves your device — 100% private, GDPR compliant.' },
            { question: 'Can I convert multiple PDF pages to JPG?', answer: 'Yes! All pages of your PDF are converted to individual high-quality JPG images. Download them all instantly.' },
            { question: 'What is the maximum PDF size?', answer: 'You can upload PDFs up to 50MB. Unlimited conversions, completely free — no daily limits.' },
            { question: 'Is QuickToolify better than Adobe for PDF to JPG?', answer: 'For free users, yes. QuickToolify is 100% free, unlimited, no signup, browser-based. Adobe requires a paid subscription and uploads your file to their servers.' },
            { question: 'Can I convert PDF to JPG on my phone?', answer: 'Yes! Open quicktoolify.com/tools/pdf-to-jpg in Chrome or Safari on Android or iPhone. Upload PDF and download JPG images. No app needed.' },
            { question: 'Can I get PNG output instead of JPG?', answer: 'Yes! Use our PDF to Image tool which supports both JPG and PNG output. PNG is ideal for images needing transparency or lossless quality.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
