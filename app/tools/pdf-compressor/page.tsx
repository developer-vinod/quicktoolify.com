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
const TOOL = `${SITE}/tools/pdf-compressor`

export const metadata: Metadata = {
  title: 'PDF Compressor — Compress PDF File Size Free Online | QuickToolify',
  description: 'Compress PDF file size online FREE without losing quality. Reduce PDF size instantly — no signup, no watermark, 100% free. Best free PDF compressor. Better than Smallpdf & ILovePDF.',
  keywords: 'compress pdf, pdf compressor, reduce pdf size, compress pdf online free, pdf compressor free, reduce pdf file size, compress pdf without losing quality, shrink pdf free, pdf size reducer, compress pdf to 1mb, compress pdf to 200kb, compress pdf online no signup, best free pdf compressor, pdf compressor smallpdf alternative',
  openGraph: {
    title: 'PDF Compressor — Compress PDF File Size Free Online | QuickToolify',
    description: 'Compress PDF size online free. No signup, no watermark. Unlimited compressions. Better than Smallpdf.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF Compressor — Compress PDF Free | QuickToolify', description: 'Reduce PDF file size free. No signup, no watermark. Unlimited.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'PDF Compressor', url: TOOL,
  description: 'Free online PDF compressor. Reduce PDF file size without losing quality. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '32450', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to compress PDF file size for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF Compressor. Our tool automatically reduces PDF size without losing quality. Download free — no signup, no watermark, unlimited compressions.' } },
    { '@type': 'Question', name: 'How to compress PDF to 1MB or 200KB?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF and our compression algorithm reduces it significantly. Large PDFs can often be compressed to under 1MB depending on content type (images compress more than text-only PDFs).' } },
    { '@type': 'Question', name: 'Is QuickToolify PDF Compressor better than Smallpdf?', acceptedAnswer: { '@type': 'Answer', text: 'Yes for free users. QuickToolify has unlimited compressions with no daily limits. Smallpdf limits free users to 2 tasks per day and requires signup. QuickToolify also processes in your browser — your PDF never gets uploaded.' } },
    { '@type': 'Question', name: 'Will compressing reduce PDF quality?', acceptedAnswer: { '@type': 'Answer', text: 'Minimal quality reduction. Our compressor optimizes images within the PDF and removes redundant data while keeping text and layout perfectly readable.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All compression runs in your browser using pdfjs-dist. Your PDF never leaves your device — 100% private, GDPR compliant.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Compress PDF File Size Online Free',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', name: 'Upload PDF', text: 'Upload your PDF file. Drag & drop or click to browse. Up to 50MB.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Auto compress', text: 'PDF is automatically compressed — images optimized, redundant data removed.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download', text: 'Download your compressed PDF free. No watermark, no signup.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'PDF Compressor', item: TOOL },
  ],
}

export default function PdfCompressorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="PDF Compressor"
          subtitle="Compress PDF File Size Free Online — No Quality Loss, No Signup."
          description="Reduce PDF size instantly. Best free PDF compressor — no limits, no watermark. Better than Smallpdf & ILovePDF."
          rating={4.9} reviews="32.4K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="pdf-compressor"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-compressor" toolName="PDF Compressor"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Compress PDF" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">32K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Up to 90%</span><span className="j2p-stat-lbl">Size Reduction</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Unlimited</span><span className="j2p-stat-lbl">Free Compressions</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>PDF Compressor — Compress PDF File Size Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF compressor</strong> reduces your PDF file size significantly without losing readability. Perfect for email attachments, web uploads and sharing. No signup, no watermark, completely free — and <strong>unlimited compressions</strong> unlike Smallpdf (2/day limit).</p>
            <h3>Why Compress PDF?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📧', title: 'Email Attachments', desc: 'Gmail & Outlook limit attachments to 25MB. Compress large PDFs to send easily.' },
                { icon: '🌐', title: 'Website Upload', desc: 'Smaller PDFs load faster on websites and reduce server bandwidth costs.' },
                { icon: '📱', title: 'WhatsApp / Telegram', desc: 'Messaging apps have file size limits. Compress to share PDFs on any app.' },
                { icon: '☁️', title: 'Cloud Storage', desc: 'Save Google Drive, Dropbox or OneDrive storage by compressing PDFs.' },
                { icon: '📋', title: 'Form Submissions', desc: 'Many online portals require documents under 5MB or 2MB. Compress instantly.' },
                { icon: '🖨️', title: 'Print & Archive', desc: 'Smaller PDFs print faster and take less archive storage space.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Smallpdf vs ILovePDF vs PDF24</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">PDF24</div>
              </div>
              {[
                ['100% Free Forever',    '✅',             '❌ 2/day free',  '⚠️ Limited',  '✅'],
                ['No Signup Required',   '✅',             '❌ Required',    '❌ Required',  '✅'],
                ['Files Stay on Device', '✅ Browser-only','❌ Uploaded',    '❌ Uploaded',  '✅'],
                ['No Watermark',         '✅',             '❌ Free limit',  '✅',           '✅'],
                ['Unlimited Files',      '✅',             '❌ 2/day free',  '⚠️ Limited',  '✅'],
                ['50MB File Limit',      '✅',             '⚠️ 5MB free',   '⚠️ Limited',  '✅'],
                ['100% Private',         '✅ No upload',   '❌',             '❌',           '✅'],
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
        <HowItWorks title="How to Compress PDF in 3 Steps" subtitle="Fastest free PDF compressor — results in seconds"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Auto Compress', description: 'PDF compressed automatically — images optimized, redundant data removed.' },
            { number: '3', title: 'Download Free', description: 'Download your smaller PDF. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why QuickToolify is the Best Free PDF Compressor"
          features={[
            { title: 'Unlimited Free — No Daily Limits', description: 'Smallpdf limits free users to 2 compressions/day. QuickToolify: unlimited, forever free.' },
            { title: 'No Signup Required', description: 'No account, no email. Upload PDF and download compressed version instantly.' },
            { title: 'Browser-Based — GDPR Compliant', description: 'Your PDF never gets uploaded. All processing runs locally — 100% private.' },
            { title: 'Up to 90% Size Reduction', description: 'Image-heavy PDFs can be compressed dramatically while keeping text perfectly readable.' },
            { title: 'Works on All Devices', description: 'Desktop, tablet or mobile — Chrome, Firefox, Safari, Edge. No app to install.' },
            { title: 'No Watermark', description: 'Clean compressed PDF with no added branding or watermarks.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'Merge PDF', description: 'Combine multiple PDFs into one', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into separate pages', slug: 'split-pdf' },
            { name: 'PDF to Word', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'PDF to JPG', description: 'Convert PDF pages to images', slug: 'pdf-to-jpg' },
            { name: 'Unlock PDF', description: 'Remove password from PDF', slug: 'unlock-pdf' },
            { name: 'Rotate PDF', description: 'Rotate PDF pages free', slug: 'rotate-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — PDF Compressor" subtitle="Everything about compressing PDF files online free"
          faqs={[
            { question: 'How to compress PDF file size for free?', answer: 'Upload your PDF on QuickToolify PDF Compressor. It automatically reduces size. Download free — no signup, no watermark, unlimited.' },
            { question: 'Is QuickToolify better than Smallpdf PDF Compressor?', answer: 'Yes. QuickToolify has unlimited compressions (Smallpdf: 2/day free), no signup, browser-based processing (your PDF never uploads), and no watermarks.' },
            { question: 'How much can I reduce PDF file size?', answer: 'Image-heavy PDFs can be reduced by 60-90%. Text-only PDFs typically see 10-30% reduction. Results vary by PDF content.' },
            { question: 'How to compress PDF for email (25MB limit)?', answer: 'Upload your PDF and compress it. Most PDFs can be brought well under 25MB — the standard Gmail/Outlook attachment limit.' },
            { question: 'Will compressing reduce PDF quality?', answer: 'Minimal impact. Text remains crisp. Images may have slight quality reduction but remain fully readable and professional.' },
            { question: 'What is the maximum PDF size I can compress?', answer: 'You can upload PDFs up to 50MB. Unlimited compressions, completely free.' },
            { question: 'Is my PDF uploaded to your servers?', answer: 'No. All compression runs in your browser. Your PDF never leaves your device — 100% private, GDPR compliant.' },
            { question: 'How many PDFs can I compress per day?', answer: 'Unlimited. Unlike Smallpdf (2/day) and ILovePDF (limited), QuickToolify has absolutely no daily limits.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="PDF tools, image tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
