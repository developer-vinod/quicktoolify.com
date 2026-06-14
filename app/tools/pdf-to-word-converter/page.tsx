import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import PdfToWordUploaderClient from './PdfToWordUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'

const SITE = 'https://quicktoolify.com'
const TOOL = `${SITE}/tools/pdf-to-word-converter`

export const metadata: Metadata = {
  title: 'PDF to Word Converter — Convert PDF to Editable Word DOCX Free Online | QuickToolify',
  description: 'Convert PDF to Word online FREE. Get editable DOCX from any PDF in seconds. Preserves text, layout & formatting. No signup, no watermark, 100% free. Best free PDF to Word converter — no upload to server.',
  keywords: 'pdf to word converter, convert pdf to word, pdf to docx, pdf to word free, pdf to word online free, convert pdf to word online, pdf to editable word, pdf to word no signup, pdf to docx converter free, pdf to microsoft word, convert pdf to word document free, best pdf to word converter, pdf to word without losing formatting',
  openGraph: {
    title: 'PDF to Word Converter — Convert PDF to Editable DOCX Free Online',
    description: 'Convert any PDF to editable Word document in seconds. No signup, no watermark. Files never uploaded — 100% private. Best free PDF to Word converter.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630, alt: 'QuickToolify PDF to Word Converter' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PDF to Word Converter — Free, Fast, No Upload | QuickToolify',
    description: 'Convert PDF to editable Word DOCX free. No signup. Files processed in browser — never uploaded. 100% private.',
    images: [`${SITE}/logo/quicktoolify-logo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'PDF to Word Converter',
  description: 'Free online PDF to Word converter. Convert PDF to editable DOCX format with text extraction, layout preservation and formatting. No signup required. Browser-based — files never uploaded.',
  url: TOOL,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web Browser',
  browserRequirements: 'Requires JavaScript. Works in Chrome, Firefox, Safari, Edge.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '12534', bestRating: '5', worstRating: '1' },
  featureList: [
    'Convert PDF to editable Word DOCX',
    'Multi-page PDF support',
    'Text extraction with layout preservation',
    'Heading detection',
    'Page breaks between PDF pages',
    'Browser-based — files never uploaded',
    'No signup required',
    'No watermark',
    'Up to 50MB PDF support',
    'Unlimited free conversions',
  ],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PDF to Word for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF to Word Converter. Our tool extracts text, preserves layout and generates an editable DOCX file in seconds. Download free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Is this PDF to Word converter really free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free with no hidden charges, no monthly limits and no signup required. Convert unlimited PDFs to Word for free.' } },
    { '@type': 'Question', name: 'Does it work on scanned PDFs?', acceptedAnswer: { '@type': 'Answer', text: 'Text-based PDFs work best. Scanned PDFs (image-based) may have limited text extraction since they contain images of text rather than actual text data. For scanned PDFs, OCR software would be needed.' } },
    { '@type': 'Question', name: 'Will my formatting be preserved?', acceptedAnswer: { '@type': 'Answer', text: 'Our converter preserves text content, headings, page structure and paragraph layout. Complex tables and special formatting may be simplified in the output DOCX.' } },
    { '@type': 'Question', name: 'What is the maximum PDF size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDF files up to 50MB. There is no limit on the number of pages or conversions.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to QuickToolify servers?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion happens entirely in your browser using pdfjs-dist and docx libraries. Your PDF never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'Can I edit the Word document after conversion?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! The output is a standard .docx file fully editable in Microsoft Word, Google Docs, LibreOffice, Apple Pages and any other word processor.' } },
    { '@type': 'Question', name: 'How many pages can I convert?', acceptedAnswer: { '@type': 'Answer', text: 'All pages of your PDF are converted. Each PDF page becomes a section in the Word document with proper page breaks. No page limit.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Convert PDF to Word Online Free',
  description: 'Convert your PDF to an editable Word DOCX document in 3 simple steps using QuickToolify — no signup, no upload to server.',
  totalTime: 'PT30S',
  supply: [{ '@type': 'HowToSupply', name: 'A PDF file (up to 50MB)' }],
  tool: [{ '@type': 'HowToTool', name: 'QuickToolify PDF to Word Converter', url: TOOL }],
  step: [
    { '@type': 'HowToStep', name: 'Upload your PDF', text: 'Drag & drop your PDF file onto the uploader, or click "Choose PDF File" to browse. Supports files up to 50MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Automatic conversion', text: 'QuickToolify extracts text from every page, detects headings and structure, and builds an editable Word document entirely in your browser.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download your DOCX', text: 'Download your editable .docx Word file instantly. Open it in Microsoft Word, Google Docs or LibreOffice. Free, no watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF to Word Converter', item: TOOL },
  ],
}

export default function PDFToWordConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="PDF to Word Converter"
          subtitle="Convert PDF to Editable Word DOCX Free — Instant, Accurate & Secure."
          description="Convert any PDF to editable Word document in seconds. Text, headings & layout preserved. Files never uploaded — 100% private. No signup, no watermark."
          rating={4.9}
          reviews="12.5K+ Reviews"
          category="PDF Tools"
          categorySlug="pdf-tools"
          slug="pdf-to-word-converter"
          iconBg="#fee2e2"
          iconColor="#ef4444"
        />

        <SimpleAdSlots position="top" />
        <PdfToWordUploaderClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">12K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Pages</span><span className="j2p-stat-lbl">Multi-Page Support</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max PDF Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">DOCX</span><span className="j2p-stat-lbl">Editable Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About PDF to Word Conversion">
          <div className="j2p-seo-content">
            <h2 id="about">PDF to Word Converter — Convert PDF to Editable DOCX Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free PDF to Word converter</strong> extracts text from your PDF and builds a fully editable
              Word DOCX document — entirely in your browser using <strong>pdfjs-dist</strong> and <strong>docx</strong> libraries.
              Your PDF never leaves your device. No server upload, no signup, no watermark, completely free.
            </p>

            <h3 id="usecases">When Do You Need PDF to Word Conversion?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📝', title: 'Edit PDF Content', desc: 'Need to edit a PDF? Convert to Word first, edit freely in Microsoft Word or Google Docs.' },
                { icon: '📄', title: 'Reuse PDF Text', desc: 'Extract and reuse text from reports, contracts, invoices and official documents.' },
                { icon: '🏢', title: 'Business Documents', desc: 'Convert PDF proposals, quotes and forms into editable Word templates.' },
                { icon: '📚', title: 'Academic Papers', desc: 'Convert PDF research papers to Word for citing, annotating and referencing.' },
                { icon: '📋', title: 'Legal Documents', desc: 'Convert PDF contracts to Word for editing, clause modification and review.' },
                { icon: '🌍', title: 'Translation Work', desc: 'Convert PDF to Word for easy translation in Google Translate or DeepL.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>

            <h3 id="competitor">QuickToolify vs Smallpdf vs ILovePDF vs Adobe</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">Adobe</div>
              </div>
              {[
                ['100% Free Forever', '✅', '❌ 2 tasks/day', '⚠️ Limited', '❌ Subscription'],
                ['No Signup Required', '✅', '❌ Required', '❌ Required', '❌ Required'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '❌ Uploaded'],
                ['No Watermark', '✅', '❌ Free has limit', '✅', '✅'],
                ['Unlimited Conversions', '✅', '❌ 2/day free', '⚠️ Limited', '❌ Paid'],
                ['Multi-page PDF Support', '✅ All pages', '✅', '✅', '✅'],
                ['100% Private', '✅ No upload', '❌', '❌', '❌'],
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

            <h3 id="howwork">How Does PDF to Word Conversion Work?</h3>
            <p>
              QuickToolify uses <strong>pdfjs-dist</strong> (Mozilla&apos;s PDF.js library) to parse your PDF and extract text from every page.
              Text items are grouped by Y-position into lines, sorted top-to-bottom, and then assembled into a Word document using the
              <strong>docx</strong> library. Headings are detected automatically. Page breaks are inserted between PDF pages.
              The result is a <strong>.docx file</strong> fully editable in Microsoft Word, Google Docs, LibreOffice and Apple Pages.
            </p>

            <h3 id="tips">Tips for Best PDF to Word Conversion Results</h3>
            <ol className="j2p-steps-list">
              <li>Use <strong>text-based PDFs</strong> (not scanned) for best results — text PDFs have selectable text content</li>
              <li><strong>Simpler layouts</strong> convert better — single-column documents work best</li>
              <li>After conversion, use <strong>Find & Replace</strong> in Word to fix any spacing issues</li>
              <li>For scanned PDFs, try our <Link href="/tools/pdf-to-image" className="j2p-inline-link">PDF to Image</Link> tool to extract pages as images</li>
            </ol>
          </div>
        </section>

        <HowItWorks
          title="How to Convert PDF to Word in 3 Steps"
          subtitle="Free PDF to Word conversion — results in under 30 seconds"
          steps={[
            { number: '1', title: 'Upload PDF File', description: 'Drag & drop your PDF or click to browse. Supports PDFs up to 50MB with unlimited pages.' },
            { number: '2', title: 'Automatic Conversion', description: 'Our tool extracts text from every page, detects headings, preserves structure and builds your DOCX file in your browser.' },
            { number: '3', title: 'Download Word File', description: 'Download your editable .docx file instantly. Open in Microsoft Word, Google Docs or LibreOffice.' },
          ]}
        />

        <WhyChoose
          title="Why QuickToolify is the Best Free PDF to Word Converter"
          features={[
            { title: 'Files Never Leave Your Device', description: 'Unlike Smallpdf, ILovePDF and Adobe, your PDF never gets uploaded. All conversion runs in your browser — GDPR compliant.' },
            { title: 'Truly Unlimited & Free', description: 'Smallpdf limits free users to 2 conversions/day. QuickToolify is truly unlimited — convert as many PDFs as you need, free forever.' },
            { title: 'Multi-Page PDF Support', description: 'Every page of your PDF is converted. Page breaks are inserted between pages in the output Word document.' },
            { title: 'No Signup — Instant Access', description: 'No account, no email, no credit card. Just upload your PDF and download your Word file.' },
            { title: 'Editable in Any Word Processor', description: 'Output .docx works in Microsoft Word, Google Docs, LibreOffice, Apple Pages and any word processing software.' },
            { title: 'Text & Heading Preservation', description: 'Our converter detects heading structure and preserves paragraph layout for a clean, organized Word document.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free PDF Tools"
          tools={[
            { name: 'PDF to Image', description: 'Convert PDF pages to JPG/PNG', slug: 'pdf-to-image' },
            { name: 'Image to PDF', description: 'Convert images to PDF document', slug: 'image-to-pdf' },
            { name: 'Image Compressor', description: 'Compress images without quality loss', slug: 'image-compressor' },
            { name: 'Image Resizer', description: 'Resize images to any dimension', slug: 'image-resizer' },
            { name: 'JPG to PNG', description: 'Convert JPG to PNG format free', slug: 'jpg-to-png' },
            { name: 'Image Background Remover', description: 'Remove backgrounds with AI', slug: 'image-background-remover' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — PDF to Word Converter"
          subtitle="Everything about converting PDF to Word online free"
          faqs={[
            { question: 'How to convert PDF to Word for free?', answer: 'Upload your PDF on QuickToolify PDF to Word Converter. It extracts text and builds an editable DOCX. Download free — no signup, no watermark, no limits.' },
            { question: 'Is this PDF to Word converter really free?', answer: 'Yes, 100% free. No monthly limits (unlike Smallpdf which gives 2/day free), no signup, no watermark. Convert unlimited PDFs forever.' },
            { question: 'Is my PDF uploaded to your servers?', answer: 'No. All conversion runs in your browser using pdfjs-dist and docx libraries. Your PDF never leaves your device — 100% private, GDPR compliant.' },
            { question: 'Does it work on scanned PDFs?', answer: 'Text-based PDFs work best. Scanned PDFs contain images of text (not actual text data) so extraction is limited. For scanned PDFs, use our PDF to Image tool.' },
            { question: 'Can I edit the Word document after conversion?', answer: 'Yes! The .docx file is fully editable in Microsoft Word, Google Docs, LibreOffice, Apple Pages and any other word processor.' },
            { question: 'Will my formatting be preserved?', answer: 'Text content, headings, page structure and paragraph layout are preserved. Complex tables and multi-column layouts may be simplified in the DOCX output.' },
            { question: 'What is the maximum PDF file size?', answer: 'You can upload PDFs up to 50MB. There is no limit on the number of pages in the PDF.' },
            { question: 'How many PDFs can I convert per day?', answer: 'Unlimited. Unlike Smallpdf (2/day free) or Adobe (limited free tier), QuickToolify has no daily or monthly conversion limits.' },
          ]}
        />

        <CTABanner
          title="Explore 211+ Free AI-Powered Tools"
          subtitle="Image tools, PDF tools, SEO tools, developer tools and more. No account, no hidden charges — just instant results."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
