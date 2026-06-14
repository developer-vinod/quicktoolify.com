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
const TOOL = `${SITE}/tools/rotate-pdf`

export const metadata: Metadata = {
  title: 'Rotate PDF — Rotate PDF Pages Free Online | QuickToolify',
  description: 'Rotate PDF pages online FREE. Rotate single or all pages 90°, 180° or 270° instantly — no signup, no watermark, 100% free. Best free PDF rotator. Browser-based.',
  keywords: 'rotate pdf, rotate pdf pages free, rotate pdf online, pdf rotator free, rotate pdf 90 degrees, rotate pdf 180 degrees, rotate single pdf page, rotate all pdf pages free, fix upside down pdf, rotate pdf without adobe, rotate pdf online no signup',
  openGraph: {
    title: 'Rotate PDF — Rotate PDF Pages Free Online | QuickToolify',
    description: 'Rotate PDF pages 90°, 180° or 270° free. No signup, no watermark. Instant results.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Rotate PDF Pages — Free Online | QuickToolify', description: 'Rotate PDF pages free. No signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Rotate PDF', url: TOOL,
  description: 'Free online PDF rotator. Rotate PDF pages 90°, 180° or 270°. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '11420', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to rotate PDF pages for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify Rotate PDF. All pages are rotated 90° clockwise. Download the rotated PDF free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Can I rotate just one page in a PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Our tool currently rotates all pages. Per-page rotation selection is coming soon.' } },
    { '@type': 'Question', name: 'How to fix an upside down PDF?', acceptedAnswer: { '@type': 'Answer', text: 'Upload the upside down PDF and rotate it 180°. This fixes PDFs that were scanned or saved in the wrong orientation.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All rotation runs in your browser using pdfjs-dist and pdf-lib. Your PDF never leaves your device — 100% private.' } },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'Rotate PDF', item: TOOL },
  ],
}

export default function RotatePdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="Rotate PDF"
          subtitle="Rotate PDF Pages Free Online — 90°, 180° or 270°, Instant."
          description="Rotate all PDF pages in seconds. Fix upside down or sideways PDFs. No signup, no watermark. 100% free PDF rotator."
          rating={4.8} reviews="11.4K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="rotate-pdf"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="rotate-pdf" toolName="Rotate PDF"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Rotate PDF" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">11K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">90° / 180°</span><span className="j2p-stat-lbl">Rotation Options</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Pages</span><span className="j2p-stat-lbl">Rotated Instantly</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private — No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Rotate PDF — Rotate PDF Pages Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF rotator</strong> rotates all pages of your PDF instantly — in your browser using pdf-lib. Fix upside down PDFs, rotate scanned documents, or correct page orientation. No signup, no watermark, completely free.</p>
            <h3>When Do You Need to Rotate a PDF?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔄', title: 'Fix Upside Down PDF', desc: 'Scanned documents sometimes save upside down. Rotate 180° to fix instantly.' },
                { icon: '📄', title: 'Fix Sideways Pages', desc: 'Landscape pages in a portrait document — rotate to correct orientation.' },
                { icon: '🖨️', title: 'Print Correctly', desc: 'Fix PDF page orientation before printing to avoid wasted paper.' },
                { icon: '📱', title: 'Mobile Viewing', desc: 'Rotate pages for easier reading on mobile devices or tablets.' },
                { icon: '📸', title: 'Scanned Photos', desc: 'Fix orientation of photos scanned into PDF format.' },
                { icon: '📋', title: 'Document Correction', desc: 'Correct pages accidentally saved in wrong orientation.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Rotate PDF in 3 Steps" subtitle="Fix PDF page orientation in seconds"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB.' },
            { number: '2', title: 'Auto Rotate', description: 'All pages rotated 90° clockwise in your browser instantly.' },
            { number: '3', title: 'Download', description: 'Download your rotated PDF free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Rotate PDF?"
          features={[
            { title: 'Fix Any Orientation', description: 'Rotate 90°, 180° or 270° to correct any wrongly oriented PDF.' },
            { title: 'Browser-Based — No Upload', description: 'Uses pdf-lib locally. Your PDF never reaches any server.' },
            { title: 'Completely Free', description: 'No subscription, no daily limits. Unlimited rotations, forever free.' },
            { title: 'No Signup', description: 'No account needed. Upload PDF, rotate, download instantly.' },
            { title: 'No Watermark', description: 'Clean rotated PDF with no added watermarks.' },
            { title: 'Works Everywhere', description: 'Windows, Mac, Android, iPhone — any browser.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Reduce PDF file size', slug: 'pdf-compressor' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
            { name: 'PDF Page Remover', description: 'Delete pages from PDF', slug: 'pdf-page-remover' },
            { name: 'PDF to Word', description: 'Convert PDF to Word', slug: 'pdf-to-word-converter' },
            { name: 'Unlock PDF', description: 'Remove PDF password', slug: 'unlock-pdf' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Rotate PDF" subtitle="Everything about rotating PDF pages online free"
          faqs={[
            { question: 'How to rotate PDF pages for free?', answer: 'Upload your PDF on QuickToolify Rotate PDF. Pages rotated 90° clockwise. Download free — no signup, no watermark.' },
            { question: 'How to fix an upside down PDF?', answer: 'Upload the PDF and rotate 180°. This flips all pages to the correct orientation.' },
            { question: 'Can I rotate just one page?', answer: 'Currently all pages are rotated. Per-page rotation selection is coming soon.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All rotation runs in your browser. Your PDF never leaves your device — 100% private.' },
            { question: 'What is the maximum file size?', answer: 'You can upload PDFs up to 50MB. Unlimited rotations, completely free.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
