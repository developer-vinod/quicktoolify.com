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
const TOOL = `${SITE}/tools/pdf-watermark`

export const metadata: Metadata = {
  title: 'Add Watermark to PDF   -   PDF Watermark Tool Free Online | QuickToolify',
  description: 'Add text or image watermark to PDF online FREE. Protect your PDF documents with custom watermarks   â€“   no signup, no watermark on output (from us!), 10...',
  keywords: 'add watermark to pdf, pdf watermark, watermark pdf free, add watermark pdf online, pdf watermark tool free, text watermark pdf, image watermark pdf, protect pdf with watermark, watermark pdf online no signup, stamp pdf free online',
  openGraph: {
    title: 'Add Watermark to PDF   -   Free Online | QuickToolify',
    description: 'Add custom text or image watermark to PDF free. No signup, instant download.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'PDF Watermark Tool   -   Free | QuickToolify', description: 'Add watermark to PDF free. No signup.', images: ['https://www.quicktoolify.com/api/og?title=Add%20Watermark%20to%20PDF&category=PDF%20Tools&color=%238b5cf6&emoji=%F0%9F%93%84'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Add Watermark to PDF', url: TOOL,
  description: 'Free online PDF watermark tool. Add text or image watermarks to PDF documents. Browser-based, no upload, no signup.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '8920', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to add watermark to PDF for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your PDF on QuickToolify PDF Watermark Tool. Add your custom text watermark and download the watermarked PDF free   â€“   no signup, no extra watermarks added by us.' } },
    { '@type': 'Question', name: 'What types of watermarks can I add?', acceptedAnswer: { '@type': 'Answer', text: 'You can add text watermarks with custom text, size, color, opacity and position. Image watermarks are coming soon.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No. All processing runs in your browser using pdf-lib. Your PDF never leaves your device   â€“   100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What is the maximum file size?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 50MB. Unlimited watermarks, completely free.' } },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'Add Watermark to PDF', item: TOOL },
  ],
}


const _howToSchema_pdf_watermark = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Add Watermark to PDF Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Add Watermark to PDF. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/pdf-watermark' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Add Watermark to PDF requires.", url: 'https://www.quicktoolify.com/tools/pdf-watermark' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/pdf-watermark' }
  ],
};

export default function PdfWatermarkPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="Add Watermark to PDF"
          subtitle="Add Text Watermark to PDF Free Online   â€“   Custom, Instant, No Signup."
          description="Protect your PDF with custom text watermarks. Adjust opacity, size, color and position. No signup, 100% free."
          rating={4.8} reviews="8.9K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="pdf-watermark"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="pdf-watermark" toolName="Add Watermark to PDF"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Add Watermark" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">8.9K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom Text</span><span className="j2p-stat-lbl">Watermark Options</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Pages</span><span className="j2p-stat-lbl">Stamped Instantly</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private   â€“   No Upload</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Add Watermark to PDF   â€“   Protect Your Documents Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF watermark tool</strong> adds custom text watermarks to all pages of your PDF   â€“   entirely in your browser using <strong>pdf-lib</strong>. No server upload, no signup, no watermarks from us on your output.</p>
            <h3>Why Add Watermarks to PDFs?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'ðŸ”’', title: 'Copyright Protection', description: 'Mark PDFs with your name or company to prevent unauthorized distribution.' },
                { icon: 'ðŸ“‹', title: 'Draft Documents', description: 'Add "DRAFT" or "CONFIDENTIAL" watermarks to work-in-progress documents.' },
                { icon: 'ðŸ¢', title: 'Branding', description: 'Add company name or logo watermark to all business documents.' },
                { icon: 'ðŸ”', title: 'Confidential Files', description: 'Mark sensitive documents as "CONFIDENTIAL" before sharing.' },
                { icon: 'ðŸ“„', title: 'Sample Documents', description: 'Add "SAMPLE" watermark to preview documents sent to clients.' },
                { icon: 'ðŸ“‘', title: 'Version Control', description: 'Mark PDFs with version numbers like "v1.0" or "FINAL" for clarity.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Add Watermark to PDF in 3 Steps" subtitle="Stamp PDF with custom watermark instantly"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your PDF file up to 50MB.' },
            { number: '2', title: 'Add Watermark', description: 'Custom watermark applied to all pages in your browser   â€“   no server upload.' },
            { number: '3', title: 'Download', description: 'Download your watermarked PDF free. No signup required.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PDF Watermark Tool?"
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Reduce PDF file size', slug: 'pdf-compressor' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
            { name: 'Unlock PDF', description: 'Remove PDF password', slug: 'unlock-pdf' },
            { name: 'Rotate PDF', description: 'Rotate PDF pages free', slug: 'rotate-pdf' },
            { name: 'PDF to Word', description: 'Convert PDF to Word', slug: 'pdf-to-word-converter' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions   â€“   PDF Watermark" subtitle="Everything about adding watermarks to PDFs free"
          faqs={[
            { question: 'How to add watermark to PDF for free?', answer: 'Upload your PDF on QuickToolify PDF Watermark Tool. Add custom text and download watermarked PDF free   â€“   no signup.' },
            { question: 'What types of watermarks can I add?', answer: 'Text watermarks with custom text, opacity, size and position. Image watermarks coming soon.' },
            { question: 'Will the watermark appear on every page?', answer: 'Yes. The watermark is automatically applied to all pages of your PDF document.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All processing runs in your browser. Your PDF never leaves your device   â€“   100% private.' },
            { question: 'What is the maximum file size?', answer: 'You can upload PDFs up to 50MB. Unlimited watermarks, completely free.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
