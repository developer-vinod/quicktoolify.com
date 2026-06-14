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
const TOOL = `${SITE}/tools/word-to-pdf`

export const metadata: Metadata = {
  title: 'Word to PDF Converter — Convert DOCX to PDF Free Online | QuickToolify',
  description: 'Convert Word to PDF online FREE. Convert DOCX to PDF instantly — no signup, no watermark, 100% free. Best free Word to PDF converter. Preserves formatting.',
  keywords: 'word to pdf, convert word to pdf, docx to pdf, word to pdf free, word to pdf online, convert docx to pdf free, word to pdf converter free, doc to pdf online free, word to pdf no signup, word to pdf without watermark, microsoft word to pdf free online',
  openGraph: {
    title: 'Word to PDF Converter — Convert DOCX to PDF Free Online | QuickToolify',
    description: 'Convert Word DOCX to PDF free. No signup, no watermark. Formatting preserved.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Word to PDF — Convert DOCX Free | QuickToolify', description: 'Convert Word to PDF free. No signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Word to PDF Converter', url: TOOL,
  description: 'Free online Word to PDF converter. Convert DOCX files to PDF with formatting preserved. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '25680', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to convert Word to PDF for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your DOCX file on QuickToolify Word to PDF Converter. It instantly converts to PDF with formatting preserved. Download free — no signup, no watermark, unlimited conversions.' } },
    { '@type': 'Question', name: 'Will my Word formatting be preserved in PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Our converter preserves text, fonts, tables, images and document structure in the output PDF.' } },
    { '@type': 'Question', name: 'Can I convert .doc files as well?', acceptedAnswer: { '@type': 'Answer', text: 'Our tool supports .docx (Word 2007+) format. For older .doc files, save them as .docx in Microsoft Word first, then convert.' } },
    { '@type': 'Question', name: 'Is my Word document uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All conversion runs in your browser. Your document never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What is the maximum file size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload Word files up to 50MB. Unlimited conversions, completely free.' } },
    { '@type': 'Question', name: 'Is QuickToolify Word to PDF better than Adobe Acrobat?', acceptedAnswer: { '@type': 'Answer', text: 'For free users, yes. QuickToolify is 100% free with no daily limits and no signup. Adobe Acrobat requires a paid subscription. QuickToolify also processes files in your browser — your document never uploads.' } },
    { '@type': 'Question', name: 'Can I convert Word to PDF on mobile (Android/iPhone)?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Open quicktoolify.com/tools/word-to-pdf in Chrome or Safari on your phone. Upload your .docx file and download the PDF directly. No app installation needed.' } },
    { '@type': 'Question', name: 'How many Word files can I convert per day?', acceptedAnswer: { '@type': 'Answer', text: 'Unlimited. Unlike Smallpdf (2 conversions/day free) and Adobe (paid only), QuickToolify has absolutely no daily limits. Convert as many files as you need, completely free.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Convert Word to PDF Online Free',
  totalTime: 'PT20S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Upload Word File', text: 'Upload your .docx or .doc Word file up to 50MB. Drag & drop or click to browse. No signup needed.', url: `${TOOL}`, position: 1 },
    { '@type': 'HowToStep', name: 'Auto Convert to PDF', text: 'Word document is converted to PDF with formatting preserved — text, fonts, tables and images intact. Runs entirely in your browser.', url: `${TOOL}`, position: 2 },
    { '@type': 'HowToStep', name: 'Download PDF Free', text: 'Download your PDF file instantly. No watermark, no signup required. Clean, professional output.', url: `${TOOL}`, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'Word to PDF Converter', item: TOOL },
  ],
}

export default function WordToPdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="Word to PDF Converter"
          subtitle="Convert Word DOCX to PDF Free Online — Formatting Preserved, Instant."
          description="Convert Word documents to PDF instantly. Text, tables, images preserved. No signup, no watermark. 100% free Word to PDF converter."
          rating={4.9} reviews="25.6K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="word-to-pdf"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="word-to-pdf" toolName="Word to PDF Converter"
          outputExt="pdf"
          acceptTypes="application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,.docx,.doc"
          acceptLabel="DOCX, DOC" actionLabel="Convert to PDF" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">25K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">DOCX → PDF</span><span className="j2p-stat-lbl">Full Conversion</span></div>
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
            <h2>Word to PDF Converter — Convert DOCX to PDF Free Online</h2>
            <p>QuickToolify&apos;s <strong>free Word to PDF converter</strong> converts your DOCX documents to PDF with formatting preserved — entirely in your browser. No signup, no watermark, completely free.</p>
            <h3>Why Convert Word to PDF?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📧', title: 'Professional Sharing', desc: 'PDF looks the same on every device. Send resumes, proposals and reports as PDF.' },
                { icon: '🔒', title: 'Prevent Editing', desc: 'PDF cannot be easily modified. Protect your documents from unauthorized changes.' },
                { icon: '🖨️', title: 'Print Ready', desc: 'PDF is the standard format for printing. Preserves exact layout and fonts.' },
                { icon: '📱', title: 'Universal Viewing', desc: 'PDF opens on any device without needing Microsoft Word installed.' },
                { icon: '🏛️', title: 'Official Submissions', desc: 'Government portals, job applications, and official forms require PDF format.' },
                { icon: '📋', title: 'Archive Documents', desc: 'PDF is an archival format — your document looks the same in 10 years.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Adobe vs Smallpdf — Word to PDF</h3>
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
                ['Unlimited Converts',   '✅',             '❌ Paid',         '❌ 2/day free', '⚠️ Limited'],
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
        <HowItWorks title="How to Convert Word to PDF in 3 Steps" subtitle="Fastest free Word to PDF converter"
          steps={[
            { number: '1', title: 'Upload DOCX', description: 'Upload your Word .docx file up to 50MB.' },
            { number: '2', title: 'Auto Convert', description: 'DOCX converted to PDF with formatting preserved in your browser.' },
            { number: '3', title: 'Download PDF', description: 'Download your PDF free. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Word to PDF Converter?"
          features={[
            { title: 'Formatting Preserved', description: 'Text, fonts, tables, images and document structure preserved in PDF output.' },
            { title: 'Unlimited Free', description: 'Unlike Adobe (subscription) and Smallpdf (2/day), QuickToolify is unlimited free.' },
            { title: 'Browser-Based — No Upload', description: 'Your Word document never leaves your device — GDPR compliant.' },
            { title: 'No Signup Required', description: 'No account, no email. Upload DOCX, download PDF instantly.' },
            { title: 'No Watermark', description: 'Clean professional PDF output with no watermarks.' },
            { title: 'Works Everywhere', description: 'Windows, Mac, Android, iPhone — any browser, no installation.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'PDF to Word Converter', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size free', slug: 'pdf-compressor' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
            { name: 'Unlock PDF', description: 'Remove password from PDF', slug: 'unlock-pdf' },
            { name: 'Rotate PDF', description: 'Rotate PDF pages free', slug: 'rotate-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Word to PDF" subtitle="Everything about converting Word to PDF online free"
          faqs={[
            { question: 'How to convert Word to PDF for free?', answer: 'Upload your DOCX on QuickToolify Word to PDF. It converts instantly with formatting preserved. Download free — no signup, no watermark, unlimited.' },
            { question: 'Will formatting be preserved in the PDF?', answer: 'Yes. Text, fonts, tables, images and document structure are preserved in the output PDF.' },
            { question: 'Can I convert .doc files?', answer: 'Our tool supports .docx format. For older .doc files, open in Microsoft Word and save as .docx first.' },
            { question: 'Is my Word document uploaded to a server?', answer: 'No. All conversion runs in your browser. Your file never leaves your device — 100% private, GDPR compliant.' },
            { question: 'Is there a file size limit?', answer: 'You can upload Word files up to 50MB. Unlimited conversions, completely free.' },
            { question: 'How is QuickToolify different from Adobe?', answer: 'QuickToolify is 100% free, unlimited, no signup, and browser-based. Adobe requires a paid subscription and uploads your file to their servers.' },
            { question: 'Can I convert Word to PDF on mobile?', answer: 'Yes! Open quicktoolify.com/tools/word-to-pdf in Chrome or Safari on your phone. Upload your .docx and download the PDF directly. No app needed.' },
            { question: 'How many files can I convert per day?', answer: 'Unlimited. Unlike Smallpdf (2/day) and Adobe (paid only), QuickToolify has no daily limits. Convert as many Word files to PDF as you need, completely free.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
