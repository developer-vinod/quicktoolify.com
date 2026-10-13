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
const TOOL = `${SITE}/tools/pdf-page-remover`

export const metadata: Metadata = {
  title: 'PDF Page Remover â€” Delete Pages from PDF Free Online | QuickToolify',
  description: 'Delete specific pages from PDF online FREE. Remove unwanted pages from PDF instantly â€” no signup, no watermark, 100% free. Best free PDF page remover tool.',
  keywords: 'delete pages from pdf, pdf page remover, remove pages from pdf free, delete pdf pages online, remove page from pdf free, pdf page deleter free, delete specific pages pdf, remove unwanted pages pdf, pdf page editor free online, delete blank pages pdf free',
  openGraph: {
    title: 'PDF Page Remover â€” Delete Pages from PDF Free | QuickToolify',
    description: 'Remove specific pages from PDF free. No signup, no watermark. Instant results.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF Page Remover â€” Free | QuickToolify', description: 'Delete pages from PDF free. No signup.', images: ['https://www.quicktoolify.com/api/og?title=PDF%20Page%20Remover&category=PDF%20Tools&color=%238b5cf6&emoji=%F0%9F%93%84'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF Page Remover', url: TOOL,
  description: 'Free online PDF page remover. Delete specific pages from PDF documents. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7640', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to delete pages from PDF for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF Page Remover. Select the pages to delete and download the cleaned PDF free â€” no signup, no watermark.' } },
    { '@type': 'Question', name: 'Can I delete multiple pages at once?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Select multiple page numbers to remove all at once. The remaining pages are preserved in their original order.' } },
    { '@type': 'Question', name: 'Will removing pages affect the remaining content?', acceptedAnswer: { '@type': 'Answer', text: 'No. All remaining pages keep their original content, formatting, images and text exactly as they were.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All processing runs in your browser using pdf-lib and pdfjs-dist. Your PDF never leaves your device â€” 100% private.' } },
    { '@type': 'Question', name: 'What is the maximum file size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 50MB. Unlimited page removals, completely free.' } },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF Page Remover', item: TOOL },
  ],
}


const _howToSchema_pdf_page_remover = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use PDF Page Remover â€” Delete Pages from PDF Free Online Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the PDF Page Remover â€” Delete Pages from PDF Free Online. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/pdf-page-remover' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the PDF Page Remover â€” Delete Pages from PDF Free Online requires.", url: 'https://www.quicktoolify.com/tools/pdf-page-remover' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/pdf-page-remover' }
  ],
};

export default function PdfPageRemoverPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="PDF Page Remover"
          subtitle="Delete Pages from PDF Free Online â€” Select &amp; Remove Instantly."
          description="Remove specific, blank or unwanted pages from PDF. No signup, no watermark. 100% free PDF page remover."
          rating={4.8} reviews="7.6K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="pdf-page-remover"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-page-remover" toolName="PDF Page Remover"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Remove Pages" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">7.6K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multi-Page</span><span className="j2p-stat-lbl">Delete at Once</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">0%</span><span className="j2p-stat-lbl">Quality Loss</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private â€” No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>PDF Page Remover â€” Delete Pages from PDF Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF page remover</strong> lets you delete specific pages from PDF documents instantly â€” in your browser using <strong>pdf-lib</strong>. Remove blank pages, confidential pages or unwanted sections. No signup, no watermark, completely free.</p>
            <h3>When Do You Need to Remove PDF Pages?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '???', title: 'Remove Blank Pages', description: 'Delete blank or empty pages from scanned PDFs that clutter the document.' },
                { icon: '??', title: 'Remove Confidential Pages', description: 'Delete sensitive pages before sharing a PDF with clients or colleagues.' },
                { icon: '??', title: 'Extract Relevant Section', description: 'Remove intro/outro pages to share only the relevant content of a document.' },
                { icon: '???', title: 'Clean for Printing', description: 'Remove unwanted pages before printing to save paper and costs.' },
                { icon: '??', title: 'Remove Cover Page', description: 'Delete title or cover pages from reports before re-sharing.' },
                { icon: '??', title: 'Remove Duplicate Pages', description: 'Delete accidentally duplicated pages in merged PDF documents.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Smallpdf vs ILovePDF â€” Page Remover</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ?</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">PDF24</div>
              </div>
              {[
                ['100% Free Forever',    '?',             '? 2/day free', '?? Limited', '?'],
                ['No Signup Required',   '?',             '? Required',   '? Required', '?'],
                ['Files Stay on Device', '? Browser-only','? Uploaded',   '? Uploaded', '?'],
                ['No Watermark',         '?',             '? Free limit', '?',          '?'],
                ['Unlimited Removals',   '?',             '? 2/day free', '?? Limited', '?'],
                ['100% Private',         '? No upload',   '?',            '?',          '?'],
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
        <HowItWorks title="How to Delete PDF Pages in 3 Steps" subtitle="Remove unwanted PDF pages instantly"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Select Pages', description: 'Choose which pages to delete. Multiple pages can be selected at once.' },
            { number: '3', title: 'Download', description: 'Download your cleaned PDF free. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PDF Page Remover?"
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'Split PDF', description: 'Split PDF into separate pages', slug: 'split-pdf' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size', slug: 'pdf-compressor' },
            { name: 'Rotate PDF', description: 'Rotate PDF pages free', slug: 'rotate-pdf' },
            { name: 'PDF to Word', description: 'Convert PDF to Word', slug: 'pdf-to-word-converter' },
            { name: 'Add Watermark to PDF', description: 'Watermark PDF documents', slug: 'pdf-watermark' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions â€” PDF Page Remover" subtitle="Everything about deleting PDF pages online free"
          faqs={[
            { question: 'How to delete pages from PDF for free?', answer: 'Upload your PDF on QuickToolify PDF Page Remover. Select pages to delete and download cleaned PDF free â€” no signup, no watermark.' },
            { question: 'Can I delete multiple pages at once?', answer: 'Yes! Select multiple page numbers to remove all at once. Remaining pages preserved in original order.' },
            { question: 'Will removing pages affect remaining content?', answer: 'No. All remaining pages keep original content, formatting, images and text.' },
            { question: 'How do I remove blank pages from PDF?', answer: 'Upload your PDF, identify blank page numbers, select them for removal and download the cleaned PDF.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All processing runs in your browser. Your PDF never leaves your device â€” 100% private.' },
            { question: 'What is the maximum file size?', answer: 'You can upload PDFs up to 50MB. Unlimited page removals, completely free.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
