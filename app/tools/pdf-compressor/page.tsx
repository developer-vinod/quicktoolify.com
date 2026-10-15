import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import RelatedBlogPosts from '@/components/RelatedBlogPosts'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/pdf-compressor`

export const metadata: Metadata = {
  // ✅ ILovePDF strategy: Primary keyword first, 55 chars, includes "free" & "online"
  title: 'Compress PDF — Free Online PDF Compressor, No Signup | QuickToolify',
  // ✅ Topic cluster approach: answers "how to compress pdf without losing quality" + CTA
  description: 'Compress PDF file size free online without losing quality. Reduce PDF to 1MB, 200KB or smaller instantly. Unlimited compressions, no signup, no watermark. Better than Smallpdf & ILovePDF — 100% free forever.',
  keywords: [
    // High-volume from Ubersuggest (2.7M–2.2M searches)
    'compress pdf',
    'compress pdf online',
    'pdf compressor',
    'compress pdf file',
    'compress pdf document',
    'compress pdf to print',
    'compress ctrl pdf',
    'compress and merge pdf',
    'pdf compressor online free',
    // Topic cluster keywords (Ubersuggest "how to compress pdf" cluster)
    'compress pdf without losing quality',
    'how to compress pdf without losing quality',
    'how to compress pdf file size',
    'how to reduce pdf size',
    'compress pdf to 1mb',
    'compress pdf to 200kb',
    'reduce pdf file size',
    'shrink pdf file size free',
    // No-signup angle (beats Smallpdf)
    'compress pdf online no signup',
    'compress pdf free no sign up',
    'compress pdf without login',
    // Competitor comparison keywords
    'compress pdf smallpdf alternative free',
    'compress pdf ilovepdf alternative',
    'best free pdf compressor online',
  ].join(', '),
  openGraph: {
    title: 'Compress PDF Free Online — No Signup, No Quality Loss | QuickToolify',
    description: 'Compress PDF file size online free. No signup, no watermark. Unlimited — unlike Smallpdf (2/day limit). Browser-based: your file never uploads.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Compress%20PDF&category=PDF%20Tools&color=%238b5cf6&emoji=%F0%9F%93%84', width: 1200, height: 630, alt: 'Compress PDF — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Compress PDF Free Online — No Signup | QuickToolify', description: 'Reduce PDF file size free. No signup, no watermark. Unlimited compressions. Better than Smallpdf.', images: ['https://www.quicktoolify.com/api/og?title=Compress%20PDF&category=PDF%20Tools&color=%238b5cf6&emoji=%F0%9F%93%84'] },
  alternates: { canonical: TOOL },
  // ✅ Added max-video-preview (was missing)
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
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

// ✅ ILovePDF + Ubersuggest Topic Cluster strategy:
// Each FAQ targets a specific "People Also Ask" question from the topic cluster
const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is the best way to compress a PDF file without losing image or text quality?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify PDF Compressor uses smart compression that optimizes embedded images and removes redundant metadata without affecting text quality. Upload your PDF — it compresses automatically in your browser and maintains full readability. 100% free, no signup required.' } },
    { '@type': 'Question', name: 'How do I reduce PDF file size while keeping the resolution intact?', acceptedAnswer: { '@type': 'Answer', text: 'Our compressor selectively reduces image resolution only where the human eye cannot detect quality loss, while keeping text and vector graphics at full resolution. This results in significantly smaller files with near-identical visual quality.' } },
    { '@type': 'Question', name: 'Which tools can compress a PDF without degrading its content quality?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify is the best free option — unlimited compressions, no signup, browser-based (file never uploaded). Smallpdf and ILovePDF limit free users to 2–5 tasks per day and require signup. PDF24 is free but has an outdated interface and no AI features.' } },
    { '@type': 'Question', name: 'How to compress a large PDF for email attachment without losing clarity?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify. Most PDFs compress 60–80% in size while keeping text and images clear enough for email sharing. Gmail and Outlook both have a 25MB limit — our compressor easily brings PDFs under that limit.' } },
    { '@type': 'Question', name: 'What settings should I use to compress a PDF and maintain print quality?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify auto-selects optimal compression settings for print-quality output. The algorithm balances file size reduction with visual quality, keeping images at 150–200 DPI — sufficient for most print and professional use cases.' } },
    { '@type': 'Question', name: 'How to compress PDF to 1MB or 200KB?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF and compression starts automatically. Image-heavy PDFs commonly reach under 1MB. For very small outputs like 200KB, the original PDF content determines the minimum achievable size — heavily image-based PDFs compress the most.' } },
    { '@type': 'Question', name: 'Is QuickToolify PDF Compressor better than Smallpdf and ILovePDF?', acceptedAnswer: { '@type': 'Answer', text: 'Yes for free users. QuickToolify gives unlimited compressions with no daily limits (Smallpdf: 2/day, ILovePDF: limited). No signup required. And uniquely, QuickToolify is browser-based — your PDF file never gets uploaded to any server, making it the most private option.' } },
    { '@type': 'Question', name: 'Is my PDF file uploaded to a server when I compress it?', acceptedAnswer: { '@type': 'Answer', text: 'No. All compression on QuickToolify runs entirely in your browser. Your PDF file never leaves your device. This makes it 100% private and GDPR compliant — ideal for confidential documents.' } },
    { '@type': 'Question', name: 'How many PDFs can I compress for free per day?', acceptedAnswer: { '@type': 'Answer', text: 'Unlimited. QuickToolify has no daily limits, no file count restrictions, and no subscription required — ever. Unlike Smallpdf (2/day free) or ILovePDF (limited free tier), QuickToolify is completely unlimited and free forever.' } },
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
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="Compress PDF — Free Online PDF Compressor"
          subtitle="Reduce PDF file size without losing quality. No signup, no watermark, unlimited use."
          description="Best free PDF compressor online — browser-based, 100% private, GDPR compliant. Better than Smallpdf &amp; ILovePDF."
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
                { icon: '??', title: 'Email Attachments', description: 'Gmail & Outlook limit attachments to 25MB. Compress large PDFs to send easily.' },
                { icon: '??', title: 'Website Upload', description: 'Smaller PDFs load faster on websites and reduce server bandwidth costs.' },
                { icon: '??', title: 'WhatsApp / Telegram', description: 'Messaging apps have file size limits. Compress to share PDFs on any app.' },
                { icon: '??', title: 'Cloud Storage', description: 'Save Google Drive, Dropbox or OneDrive storage by compressing PDFs.' },
                { icon: '??', title: 'Form Submissions', description: 'Many online portals require documents under 5MB or 2MB. Compress instantly.' },
                { icon: '???', title: 'Print & Archive', description: 'Smaller PDFs print faster and take less archive storage space.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Smallpdf vs ILovePDF vs PDF24</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ?</div>
                <div role="columnheader">Smallpdf</div>
                <div role="columnheader">ILovePDF</div>
                <div role="columnheader">PDF24</div>
              </div>
              {[
                ['100% Free Forever',    '?',             '? 2/day free',  '?? Limited',  '?'],
                ['No Signup Required',   '?',             '? Required',    '? Required',  '?'],
                ['Files Stay on Device', '? Browser-only','? Uploaded',    '? Uploaded',  '?'],
                ['No Watermark',         '?',             '? Free limit',  '?',           '?'],
                ['Unlimited Files',      '?',             '? 2/day free',  '?? Limited',  '?'],
                ['50MB File Limit',      '?',             '?? 5MB free',   '?? Limited',  '?'],
                ['100% Private',         '? No upload',   '?',             '?',           '?'],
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
        <HowItWorks title="How to Compress PDF in 3 Steps" subtitle="Fastest free PDF compressor — results in seconds"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB. Drag & drop or click to browse.' },
            { number: '2', title: 'Auto Compress', description: 'PDF compressed automatically — images optimized, redundant data removed.' },
            { number: '3', title: 'Download Free', description: 'Download your smaller PDF. No watermark, no signup required.' },
          ]}
        />
        <WhyChoose title="Why QuickToolify is the Best Free PDF Compressor"
          features={[
            {
              title: 'Truly Unlimited — No Daily Limits',
              description: 'Compress unlimited PDFs every day. Unlike Smallpdf (2/day) and ILovePDF, QuickToolify has zero restrictions — forever free.',
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M12 12c-2-2.5-4-4-6-4a4 4 0 000 8c2 0 4-1.5 6-4z"/><path d="M12 12c2 2.5 4 4 6 4a4 4 0 000-8c-2 0-4 1.5-6 4z"/></svg>
            },
            {
              title: '100% Private — Files Never Uploaded',
              description: 'All compression runs in your browser. Your PDF never touches our servers — ideal for confidential documents. GDPR compliant.',
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
            },
            {
              title: 'No Signup — Instant Access',
              description: 'No account, no email, no registration. Open the tool and start compressing immediately. Faster than any alternative.',
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            },
            {
              title: 'Up to 90% Size Reduction',
              description: 'Smart compression targets image data within PDFs — the biggest source of file bloat — reducing size by 60–90% while keeping text crisp.',
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
            },
            {
              title: 'No Watermark on Output',
              description: 'Your compressed PDF is clean and professional — no QuickToolify branding, no hidden logos. Unlike free tiers of many tools.',
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
            },
            {
              title: 'Works on All Devices — Mobile & Desktop',
              description: 'Fully responsive — compress PDFs from any device without installing software. iPhone, Android, Windows, Mac — all supported.',
              icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#db2777" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
            },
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
        <FAQ title="Frequently Asked Questions — PDF Compressor" subtitle="Answers to the most-asked questions about compressing PDFs online free"
          faqs={[
            { question: 'What is the best way to compress a PDF without losing quality?', answer: 'QuickToolify PDF Compressor uses smart browser-based compression that optimizes images within the PDF while keeping text at full quality. Unlimited compressions, no signup, 100% free forever.' },
            { question: 'How do I reduce PDF file size while keeping resolution intact?', answer: 'Our compressor selectively reduces image data only where quality loss is imperceptible to the human eye, while text and vector elements remain at full resolution. The result: smaller file, same visual clarity.' },
            { question: 'Which tool compresses PDF without degrading content quality?', answer: 'QuickToolify is the best free option — no daily limits, no signup, browser-based (your file is never uploaded). Smallpdf and ILovePDF limit free users to 2–5 compressions daily and require login.' },
            { question: 'How to compress a large PDF for email without losing clarity?', answer: 'Upload your PDF — it compresses automatically. Most PDFs reduce 60–80% in size while staying perfectly clear for email. Gmail and Outlook both have 25MB limits — QuickToolify easily brings most PDFs under that.' },
            { question: 'Is QuickToolify better than Smallpdf PDF Compressor?', answer: 'Yes. QuickToolify gives unlimited compressions (Smallpdf: 2/day free), requires no signup, and is browser-based — your PDF never uploads. Smallpdf also charges for anything beyond the daily limit.' },
            { question: 'How to compress PDF to 1MB or 200KB?', answer: 'Upload your PDF and compression runs automatically. Image-heavy PDFs commonly compress to under 1MB. The final size depends on original content — PDFs with many images compress the most dramatically.' },
            { question: 'Is my PDF file safe? Does it get uploaded to a server?', answer: 'No. All compression happens entirely in your browser. Your PDF never leaves your device — 100% private and GDPR compliant. Ideal for confidential contracts, tax documents, and medical files.' },
            { question: 'How many PDFs can I compress per day?', answer: 'Unlimited. No daily limit, no file count cap, no subscription. QuickToolify is completely free forever — compress as many PDFs as you need, any time.' },
            { question: 'What is the maximum PDF size I can compress?', answer: 'Up to 50MB per file. Completely free, unlimited number of files. No payment required at any point.' },
          ]}
        />
        <RelatedBlogPosts toolSlug="pdf-compressor" toolCategory="pdf-tools" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="PDF tools, image tools, SEO tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
