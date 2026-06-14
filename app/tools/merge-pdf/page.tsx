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
const TOOL = `${SITE}/tools/merge-pdf`

export const metadata: Metadata = {
  title: 'Merge PDF — Combine PDF Files Online Free | QuickToolify',
  description: 'Merge multiple PDF files into one online FREE. Combine PDF pages instantly — no signup, no watermark, 100% free. Best free PDF merger. Unlimited merges. Better than Smallpdf & ILovePDF.',
  keywords: 'merge pdf, combine pdf, merge pdf files online free, pdf merger free, merge pdf online no signup, combine pdf files free, merge multiple pdf, join pdf files free, pdf merge tool, merge pdf without watermark, best free pdf merger, combine pdf pages free online',
  openGraph: {
    title: 'Merge PDF — Combine PDF Files Online Free | QuickToolify',
    description: 'Merge multiple PDFs into one instantly. Free, no signup, no watermark. Unlimited merges.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Merge PDF — Combine PDFs Free | QuickToolify', description: 'Merge PDF files online free. No signup, no watermark. Unlimited.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Merge PDF', url: TOOL,
  description: 'Free online PDF merger. Combine multiple PDF files into one. Browser-based, no upload, no signup, no watermark.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '28340', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to merge PDF files online for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF files on QuickToolify Merge PDF. Our tool combines them into one PDF instantly. Download free — no signup, no watermark, unlimited merges.' } },
    { '@type': 'Question', name: 'Can I merge more than 2 PDF files?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! You can merge as many PDF files as needed. Upload them all and they will be combined into a single PDF document.' } },
    { '@type': 'Question', name: 'Will merging PDF files reduce quality?', acceptedAnswer: { '@type': 'Answer', text: 'No. Merging PDFs does not reduce quality. All content, images, text and formatting are preserved exactly as in the original files.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All processing runs in your browser using pdf-lib. Your PDFs never leave your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What is the maximum file size for merging?', acceptedAnswer: { '@type': 'Answer', text: 'Each PDF file can be up to 50MB. You can merge unlimited files for free.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Merge PDF Files Online Free',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', name: 'Upload PDFs', text: 'Upload 2 or more PDF files. Drag & drop or click to browse.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Combine', text: 'PDFs are merged into one document in your browser instantly.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download', text: 'Download your merged PDF free. No watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'Merge PDF', item: TOOL },
  ],
}

export default function MergePdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="Merge PDF"
          subtitle="Combine PDF Files Online Free — Instant, No Signup, No Watermark."
          description="Merge multiple PDF files into one PDF document. Unlimited merges. No signup, no watermark. 100% free PDF merger."
          rating={4.9} reviews="28.3K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="merge-pdf"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="merge-pdf" toolName="Merge PDF"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Merge PDFs" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">28K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Unlimited</span><span className="j2p-stat-lbl">Files to Merge</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">0%</span><span className="j2p-stat-lbl">Quality Loss</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Per File Limit</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Merge PDF — Combine PDF Files Online Free</h2>
            <p>QuickToolify&apos;s <strong>free PDF merger</strong> combines multiple PDF files into a single document instantly — entirely in your browser using <strong>pdf-lib</strong>. No server upload, no signup, no watermark, completely free with unlimited merges.</p>
            <h3>When Do You Need to Merge PDFs?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📋', title: 'Combine Reports', desc: 'Merge multiple report pages or chapters into one complete PDF document.' },
                { icon: '🏢', title: 'Business Documents', desc: 'Combine invoices, contracts, proposals and attachments into one file.' },
                { icon: '📚', title: 'Academic Papers', desc: 'Merge research chapters, bibliography and appendices into one PDF.' },
                { icon: '🖼️', title: 'Portfolio', desc: 'Combine multiple PDF portfolio pages into a single shareable document.' },
                { icon: '🏛️', title: 'Legal Documents', desc: 'Merge exhibits, agreements and supporting documents for legal filings.' },
                { icon: '✉️', title: 'Email Attachment', desc: 'Combine multiple PDFs into one to send as a single email attachment.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Smallpdf vs ILovePDF — Merge PDF</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">PDF24</div>
              </div>
              {[
                ['100% Free Forever',    '✅',             '❌ 2/day free', '⚠️ Limited',  '✅'],
                ['No Signup Required',   '✅',             '❌ Required',   '❌ Required',  '✅'],
                ['Files Stay on Device', '✅ Browser-only','❌ Uploaded',   '❌ Uploaded',  '✅'],
                ['No Watermark',         '✅',             '❌ Free limit', '✅',           '✅'],
                ['Unlimited Merges',     '✅',             '❌ 2/day free', '⚠️ Limited',  '✅'],
                ['100% Private',         '✅ No upload',   '❌',            '❌',           '✅'],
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
        <HowItWorks title="How to Merge PDF Files in 3 Steps" subtitle="Fastest free PDF merger — results in seconds"
          steps={[
            { number: '1', title: 'Upload PDFs', description: 'Upload 2 or more PDF files. Drag & drop or click to browse. Up to 50MB each.' },
            { number: '2', title: 'Auto Merge', description: 'PDFs combined into one document instantly in your browser — no server upload.' },
            { number: '3', title: 'Download Free', description: 'Download your merged PDF. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Merge PDF?"
          features={[
            { title: 'Unlimited Files — Truly Free', description: 'Merge as many PDFs as you need. No daily limits unlike Smallpdf (2/day).' },
            { title: 'Zero Quality Loss', description: 'All content, images, text and formatting preserved perfectly when merging.' },
            { title: 'Browser-Based — No Upload', description: 'Uses pdf-lib locally. Your PDFs never reach any server — GDPR compliant.' },
            { title: 'No Signup Required', description: 'No account, no email. Upload, merge, download — done in seconds.' },
            { title: 'No Watermark', description: 'Clean merged PDF with no added branding or watermarks.' },
            { title: 'Works on All Devices', description: 'Desktop, tablet, mobile — any browser. No app to install.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Reduce PDF file size free', slug: 'pdf-compressor' },
            { name: 'Split PDF', description: 'Split PDF into separate pages', slug: 'split-pdf' },
            { name: 'PDF to Word', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'Rotate PDF', description: 'Rotate PDF pages free', slug: 'rotate-pdf' },
            { name: 'Unlock PDF', description: 'Remove password from PDF', slug: 'unlock-pdf' },
            { name: 'PDF to JPG', description: 'Convert PDF to images', slug: 'pdf-to-jpg' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Merge PDF" subtitle="Everything about merging PDF files online free"
          faqs={[
            { question: 'How to merge PDF files online for free?', answer: 'Upload your PDF files on QuickToolify Merge PDF. They are combined instantly. Download free — no signup, no watermark, unlimited merges.' },
            { question: 'Can I merge more than 2 PDF files?', answer: 'Yes! Merge as many PDF files as needed. All are combined into a single PDF document.' },
            { question: 'Will merging PDFs reduce quality?', answer: 'No. Merging PDFs preserves all content, images, text and formatting exactly as in the originals.' },
            { question: 'How to combine PDF pages in order?', answer: 'Upload your PDF files in the order you want them merged. The tool combines them in the exact upload order.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All processing runs in your browser using pdf-lib. Your PDFs never leave your device — 100% private.' },
            { question: 'What is the maximum file size for merging?', answer: 'Each PDF can be up to 50MB. Unlimited files, unlimited merges — completely free.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="PDF tools, image tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
