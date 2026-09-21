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
const TOOL = `${SITE}/tools/pdf-to-word-converter`

export const metadata: Metadata = {
  title: 'PDF to Word Converter - Convert PDF to DOCX Free Online | QuickToolify',
  description: '✅ PDF to Word Free Online: Convert PDF to editable DOCX with formatting preserved. No signup, no watermark, 100% free forever. Best free PDF to Word converter.',
  keywords: [
    'pdf to word',
    'convert pdf to word',
    'pdf to docx',
    'pdf to word free',
    'pdf to word online',
    'convert pdf to docx free',
    'pdf to word converter free',
    'pdf to doc online free',
    'pdf to word no signup',
    'pdf to word without watermark',
    'pdf to editable word free',
    'quicktoolify pdf to word'
  ].join(', '),
  openGraph: {
    title: 'PDF to Word Converter - Convert PDF to DOCX Free Online | QuickToolify',
    description: '✅ Convert PDF to editable Word DOCX free. No signup, no watermark. Formatting preserved.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=PDF%20to%20Word%20Converter&category=PDF%20Tools&color=%238b5cf6&emoji=%F0%9F%93%84', width: 1200, height: 630, alt: 'PDF to Word Converter — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF to Word - Convert PDF to DOCX Free | QuickToolify', description: '✅ Convert PDF to Word free. No signup, no watermark.', images: ['https://www.quicktoolify.com/api/og?title=PDF%20to%20Word%20Converter&category=PDF%20Tools&color=%238b5cf6&emoji=%F0%9F%93%84'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF to Word Converter', url: TOOL,
  description: 'Free online PDF to Word converter. Convert PDF files to editable DOCX with formatting preserved. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '41200', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert PDF to Word for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF to Word Converter. It instantly converts to editable DOCX with formatting preserved. Download free — no signup, no watermark, unlimited conversions.' } },
    { '@type': 'Question', name: 'Will my PDF formatting be preserved in Word?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our converter preserves text, paragraphs, tables, and document structure in the output DOCX file.' } },
    { '@type': 'Question', name: 'Can I edit the Word document after conversion?', acceptedAnswer: { '@type': 'Answer', text: 'Absolutely. The output is a fully editable .docx file that you can open in Microsoft Word, Google Docs, LibreOffice, or any Word processor.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion runs in your browser. Your PDF never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What is the maximum file size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 50MB. Unlimited conversions, completely free.' } },
    { '@type': 'Question', name: 'Is QuickToolify PDF to Word better than Adobe Acrobat?', acceptedAnswer: { '@type': 'Answer', text: 'For free users, yes. QuickToolify is 100% free with no daily limits and no signup. Adobe Acrobat requires a paid subscription. QuickToolify also processes files in your browser — your PDF never uploads.' } },
    { '@type': 'Question', name: 'Can I convert PDF to Word on mobile (Android/iPhone)?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Open quicktoolify.com/tools/pdf-to-word-converter in Chrome or Safari on your phone. Upload your PDF and download the DOCX directly. No app installation needed.' } },
    { '@type': 'Question', name: 'How many PDFs can I convert per day?', acceptedAnswer: { '@type': 'Answer', text: 'Unlimited. Unlike Smallpdf (2 conversions/day free) and Adobe (paid only), QuickToolify has absolutely no daily limits. Convert as many PDFs as you need, completely free.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert PDF to Word Online Free',
  totalTime: 'PT20S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Upload PDF', text: 'Upload your PDF file up to 50MB. Drag & drop or click to browse. No signup needed.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Auto Convert to Word', text: 'PDF is converted to editable DOCX with formatting preserved — text, paragraphs and tables intact. Runs entirely in your browser.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download DOCX Free', text: 'Download your editable Word document instantly. No watermark, no signup required.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF to Word Converter', item: TOOL },
  ],
}

export default function PdfToWordPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="PDF to Word Converter"
          subtitle="Convert PDF to Editable Word DOCX Free — Formatting Preserved, Instant."
          description="Convert PDF to editable Word documents instantly. Text, tables and structure preserved. No signup, no watermark. 100% free PDF to Word converter."
          rating={4.9} reviews="41.2K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="pdf-to-word-converter"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-to-word-converter" toolName="PDF to Word Converter"
          outputExt="docx" acceptTypes="application/pdf,.pdf"
          acceptLabel="PDF" actionLabel="Convert to Word" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">41K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">PDF → DOCX</span><span className="j2p-stat-lbl">Full Conversion</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Formatting</span><span className="j2p-stat-lbl">Preserved</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>PDF to Word Converter — Convert PDF to DOCX Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF to Word converter</strong> converts your PDF files to editable DOCX documents with formatting preserved — entirely in your browser. No signup, no watermark, completely free and unlimited.</p>
            <h3>Why Convert PDF to Word?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '✏️', title: 'Edit PDF Content', description: 'PDFs cannot be edited directly. Convert to Word to make changes to text, tables and images.' },
                { icon: '📋', title: 'Copy Text Easily', description: 'Extract and reuse text from scanned or protected PDFs by converting to editable Word.' },
                { icon: '📊', title: 'Update Tables', description: 'Edit data tables inside PDFs — convert to Word and update rows, columns and values.' },
                { icon: '🔄', title: 'Reformat Documents', description: 'Change layout, fonts, and styles of PDF content by editing the converted Word file.' },
                { icon: '📝', title: 'Add Content', description: 'Add new paragraphs, images or sections to existing PDF documents via Word editing.' },
                { icon: '🌐', title: 'Collaborate Online', description: 'Upload converted DOCX to Google Docs for real-time collaboration with your team.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Adobe vs Smallpdf vs ILovePDF — PDF to Word</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Adobe Acrobat</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
              </div>
              {[
                ['100% Free Forever',    '✅', '❌ Subscription', '⚠️ 2/day free', '⚠️ Limited'],
                ['No Signup Required',   '✅', '❌ Required',     '❌ Required',   '❌ Required'],
                ['Files Stay on Device', '✅ Browser-only', '❌ Uploaded', '❌ Uploaded', '❌ Uploaded'],
                ['No Watermark',         '✅', '✅',              '⚠️ Free limit', '✅'],
                ['Unlimited Converts',   '✅', '❌ Paid',         '⚠️ 2/day free', '⚠️ Limited'],
                ['100% Private',         '✅ No upload',   '❌', '❌', '❌'],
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
        <HowItWorks title="How to Convert PDF to Word in 3 Steps" subtitle="Fastest free PDF to Word converter — results in seconds"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Auto Convert', description: 'PDF converted to editable DOCX with formatting preserved in your browser.' },
            { number: '3', title: 'Download DOCX', description: 'Download your Word document free. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PDF to Word Converter?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'Word to PDF Converter', description: 'Convert Word DOCX to PDF free', slug: 'word-to-pdf' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size free', slug: 'pdf-compressor' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
            { name: 'PDF to JPG', description: 'Convert PDF pages to images', slug: 'pdf-to-jpg' },
            { name: 'Unlock PDF', description: 'Remove password from PDF', slug: 'unlock-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — PDF to Word" subtitle="Everything about converting PDF to Word online free"
          faqs={[
            { question: 'How to convert PDF to Word for free?', answer: 'Upload your PDF on QuickToolify PDF to Word Converter. It converts instantly with formatting preserved. Download free — no signup, no watermark, unlimited.' },
            { question: 'Will formatting be preserved in the Word document?', answer: 'Yes. Text, paragraphs, tables, and document structure are preserved in the output DOCX file.' },
            { question: 'Can I edit the converted Word document?', answer: 'Absolutely. The output is a fully editable .docx file that opens in Microsoft Word, Google Docs, LibreOffice, or any Word processor.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All conversion runs in your browser. Your file never leaves your device — 100% private, GDPR compliant.' },
            { question: 'Is there a file size limit?', answer: 'You can upload PDFs up to 50MB. Unlimited conversions, completely free.' },
            { question: 'How is QuickToolify different from Adobe Acrobat?', answer: 'QuickToolify is 100% free, unlimited, no signup, and browser-based. Adobe requires a paid subscription and uploads your file to their servers.' },
            { question: 'Can I convert PDF to Word on mobile?', answer: 'Yes! Open quicktoolify.com/tools/pdf-to-word-converter in Chrome or Safari on your phone. Upload your PDF and download the DOCX directly. No app needed.' },
            { question: 'How many PDFs can I convert per day?', answer: 'Unlimited. Unlike Smallpdf (2/day) and Adobe (paid only), QuickToolify has no daily limits. Convert as many PDFs to Word as you need, completely free.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
