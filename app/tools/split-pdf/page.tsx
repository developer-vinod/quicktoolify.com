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
const TOOL = `${SITE}/tools/split-pdf`

export const metadata: Metadata = {
  title: 'Split PDF — Split PDF Pages Online Free | QuickToolify',
  description: 'Split PDF into separate pages online FREE. Extract specific pages from PDF instantly — no signup, no watermark, 100% free. Best free PDF splitter. Unlimited splits.',
  keywords: 'split pdf, split pdf online free, pdf splitter free, split pdf pages, extract pages from pdf free, split pdf into individual pages, divide pdf online free, separate pdf pages free, pdf page extractor, split pdf no signup, split pdf without watermark',
  openGraph: {
    title: 'Split PDF — Split PDF Pages Online Free | QuickToolify',
    description: 'Split PDF into separate pages free. No signup, no watermark. Unlimited splits.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Split PDF — Free Online | QuickToolify', description: 'Split PDF pages free. No signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Split PDF', url: TOOL,
  description: 'Free online PDF splitter. Split PDF into separate pages or extract specific pages. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '19870', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to split a PDF into separate pages for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify Split PDF. Our tool extracts pages and makes each available as a separate PDF. Download free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Can I extract specific pages from a PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Our tool splits your PDF so you can extract any specific page or range of pages as separate PDF files.' } },
    { '@type': 'Question', name: 'Will splitting a PDF reduce quality?', acceptedAnswer: { '@type': 'Answer', text: 'No. Splitting preserves all content, formatting, images and text exactly as in the original PDF.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All processing runs in your browser using pdfjs-dist and pdf-lib. Your PDF never leaves your device — 100% private.' } },
    { '@type': 'Question', name: 'What is the maximum PDF size for splitting?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 50MB. Unlimited splits, completely free.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Split PDF Pages Online Free',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', name: 'Upload PDF', text: 'Upload your PDF file up to 50MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Split pages', text: 'PDF is split into separate pages in your browser instantly.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download', text: 'Download your split PDF pages free. No watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'Split PDF', item: TOOL },
  ],
}

export default function SplitPdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="Split PDF"
          subtitle="Split PDF Pages Online Free — Extract Any Page Instantly."
          description="Split PDF into separate pages or extract specific pages. Unlimited splits. No signup, no watermark. 100% free PDF splitter."
          rating={4.8} reviews="19.8K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="split-pdf"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="split-pdf" toolName="Split PDF"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Split PDF" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">19K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Pages</span><span className="j2p-stat-lbl">Extracted Separately</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">0%</span><span className="j2p-stat-lbl">Quality Loss</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Split PDF — Extract Pages from PDF Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF splitter</strong> extracts pages from your PDF instantly — in your browser, no server upload, no signup, no watermark.</p>
            <h3>When Do You Need to Split a PDF?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📄', title: 'Extract One Page', desc: 'Extract a single page from a multi-page PDF to share separately.' },
                { icon: '📋', title: 'Remove Extra Pages', desc: 'Remove blank pages, cover pages or unwanted sections from a PDF.' },
                { icon: '🏛️', title: 'Legal Documents', desc: 'Extract specific exhibits or clauses from legal PDFs for reference.' },
                { icon: '📚', title: 'Study Materials', desc: 'Extract specific chapters from textbook PDFs for targeted study.' },
                { icon: '🖼️', title: 'Separate Invoices', desc: 'Split a batch PDF of invoices into individual invoice files.' },
                { icon: '✉️', title: 'Email Specific Pages', desc: 'Extract and send only the relevant pages without the full document.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Smallpdf vs ILovePDF — Split PDF</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">PDF24</div>
              </div>
              {[
                ['100% Free Forever',    '✅',             '❌ 2/day free', '⚠️ Limited', '✅'],
                ['No Signup Required',   '✅',             '❌ Required',   '❌ Required', '✅'],
                ['Files Stay on Device', '✅ Browser-only','❌ Uploaded',   '❌ Uploaded', '✅'],
                ['No Watermark',         '✅',             '❌ Free limit', '✅',          '✅'],
                ['Unlimited Splits',     '✅',             '❌ 2/day free', '⚠️ Limited', '✅'],
                ['100% Private',         '✅ No upload',   '❌',            '❌',          '✅'],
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
          </div>
        </section>
        <HowItWorks title="How to Split PDF in 3 Steps" subtitle="Fastest free PDF splitter — instant results"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Auto Split', description: 'PDF pages extracted into separate files in your browser — no server upload.' },
            { number: '3', title: 'Download Free', description: 'Download your split PDF pages. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Split PDF?"
          features={[
            { title: 'Unlimited Splits — Free Forever', description: 'No daily limits. Split as many PDFs as you need, completely free.' },
            { title: 'Zero Quality Loss', description: 'All content, formatting, images preserved perfectly in each extracted page.' },
            { title: 'Browser-Based — No Upload', description: 'Uses pdfjs-dist and pdf-lib locally. Your PDF never leaves your device.' },
            { title: 'No Signup Required', description: 'No account needed. Upload PDF, split, download instantly.' },
            { title: 'No Watermark', description: 'Clean split pages with no added branding or watermarks.' },
            { title: 'Works on All Devices', description: 'Desktop, tablet, mobile — any browser. No installation needed.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'Merge PDF', description: 'Combine multiple PDFs into one', slug: 'merge-pdf' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size free', slug: 'pdf-compressor' },
            { name: 'PDF to Word', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'Rotate PDF', description: 'Rotate PDF pages free', slug: 'rotate-pdf' },
            { name: 'PDF Page Remover', description: 'Delete pages from PDF', slug: 'pdf-page-remover' },
            { name: 'PDF to JPG', description: 'Convert PDF to images', slug: 'pdf-to-jpg' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Split PDF" subtitle="Everything about splitting PDF files online free"
          faqs={[
            { question: 'How to split a PDF into separate pages for free?', answer: 'Upload your PDF on QuickToolify Split PDF. Pages are extracted separately. Download free — no signup, no watermark, unlimited.' },
            { question: 'Can I extract specific pages from a PDF?', answer: 'Yes! Our tool splits your PDF so you can extract any specific page as a separate PDF file.' },
            { question: 'Will splitting reduce PDF quality?', answer: 'No. Splitting preserves all content, formatting, images and text exactly as in the original.' },
            { question: 'How many pages can I split?', answer: 'No page limit. Split PDFs with any number of pages, completely free and unlimited.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All processing runs in your browser. Your PDF never leaves your device — 100% private.' },
            { question: 'What is the maximum PDF size?', answer: 'You can upload PDFs up to 50MB. Unlimited splits, completely free.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="PDF tools, image tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
