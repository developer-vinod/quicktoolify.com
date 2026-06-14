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
const TOOL = `${SITE}/tools/unlock-pdf`

export const metadata: Metadata = {
  title: 'Unlock PDF — Remove PDF Password Free Online | QuickToolify',
  description: 'Remove password from PDF online FREE. Unlock protected PDF files instantly — no signup, no watermark, 100% free. Best free PDF unlocker. Browser-based, your files stay private.',
  keywords: 'unlock pdf, remove pdf password, pdf unlocker free, unlock pdf online free, remove password from pdf, pdf password remover, unlock protected pdf free, decrypt pdf free online, pdf password unlock, remove pdf restriction free, unlock pdf without password, open password protected pdf',
  openGraph: {
    title: 'Unlock PDF — Remove PDF Password Free Online | QuickToolify',
    description: 'Remove password from PDF free. No signup, no watermark. Your files stay private.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `${SITE}/logo/quicktoolify-logo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Unlock PDF — Remove Password Free | QuickToolify', description: 'Remove PDF password free. No signup, no watermark.', images: [`${SITE}/logo/quicktoolify-logo.png`] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Unlock PDF', url: TOOL,
  description: 'Free online PDF unlocker. Remove password protection from PDF files instantly. Browser-based, your files stay private.',
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '16320', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How to remove password from PDF for free?', acceptedAnswer: { '@type': 'Answer', text: 'Upload your password-protected PDF on QuickToolify Unlock PDF. Enter the password if required and our tool removes the protection. Download the unlocked PDF free — no signup, no watermark.' } },
    { '@type': 'Question', name: 'Is it legal to unlock a PDF?', acceptedAnswer: { '@type': 'Answer', text: 'It is legal to remove password from PDFs that you own or have permission to unlock. Only unlock PDFs you are authorized to access.' } },
    { '@type': 'Question', name: 'Is my PDF uploaded to a server when unlocking?', acceptedAnswer: { '@type': 'Answer', text: 'No. All processing runs in your browser using pdfjs-dist and pdf-lib. Your PDF never leaves your device — 100% private, GDPR compliant.' } },
    { '@type': 'Question', name: 'What type of PDF protection can be removed?', acceptedAnswer: { '@type': 'Answer', text: 'Our tool removes user password (open password) protection from PDFs when you know the password. It also removes print/edit restrictions on owner-protected PDFs.' } },
    { '@type': 'Question', name: 'What is the maximum PDF size I can unlock?', acceptedAnswer: { '@type': 'Answer', text: 'You can upload PDFs up to 50MB. Unlimited unlocks, completely free — no daily limits.' } },
    { '@type': 'Question', name: 'Is QuickToolify Unlock PDF better than Smallpdf?', acceptedAnswer: { '@type': 'Answer', text: 'Yes for free users. QuickToolify has unlimited unlocks with no daily limits, no signup required, and your PDF never leaves your browser. Smallpdf limits free users to 2 tasks per day and requires signup.' } },
    { '@type': 'Question', name: 'Can I unlock a PDF on mobile (Android/iPhone)?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! Open quicktoolify.com/tools/unlock-pdf in Chrome or Safari on your phone. Upload your locked PDF and download the unlocked version directly. No app installation needed.' } },
    { '@type': 'Question', name: 'What happens if I forget the PDF password?', acceptedAnswer: { '@type': 'Answer', text: 'Our tool requires you to know the password to unlock. If the PDF has owner restrictions only (no open password), it can often be unlocked without any password. For forgotten passwords, password recovery tools are available separately.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Remove Password from PDF Online Free',
  totalTime: 'PT15S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Upload Password-Protected PDF', text: 'Upload your locked PDF file up to 50MB. Drag & drop or click to browse. No signup needed.', url: `${TOOL}`, position: 1 },
    { '@type': 'HowToStep', name: 'Remove Password Protection', text: 'Password protection is removed instantly in your browser using pdf-lib. Your PDF never leaves your device — 100% private.', url: `${TOOL}`, position: 2 },
    { '@type': 'HowToStep', name: 'Download Unlocked PDF Free', text: 'Download your unlocked PDF free. No watermark, no signup required. Share or edit freely.', url: `${TOOL}`, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'PDF Tools', item: `${SITE}/category/pdf-tools` },
    { '@type': 'ListItem', position: 3, name: 'Unlock PDF', item: TOOL },
  ],
}

export default function UnlockPdfPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="pdf-tools">
        <ToolHeader
          title="Unlock PDF"
          subtitle="Remove PDF Password Free Online — Instant, Private &amp; Secure."
          description="Remove password protection from PDF files instantly. Browser-based — your files never leave your device. No signup, no watermark. 100% free."
          rating={4.8} reviews="16.3K+ Reviews"
          category="PDF Tools" categorySlug="pdf-tools" slug="unlock-pdf"
          iconBg="#ede9fe" iconColor="#8b5cf6"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="unlock-pdf" toolName="Unlock PDF"
          outputExt="pdf" acceptTypes="application/pdf,.pdf" acceptLabel="PDF"
          actionLabel="Unlock PDF" accentColor="#8b5cf6" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">16K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Password Removal</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No Upload</span><span className="j2p-stat-lbl">100% Private</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50MB</span><span className="j2p-stat-lbl">Max File Size</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free — No Signup</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Unlock PDF — Remove Password from PDF Free Online</h2>
            <p>QuickToolify&apos;s <strong>free PDF unlocker</strong> removes password protection from PDF files instantly — entirely in your browser. Your PDF never leaves your device. No signup, no watermark, completely free.</p>
            <h3>⚠️ Important Legal Notice</h3>
            <p>Only unlock PDFs that <strong>you own or have explicit permission</strong> to unlock. Bypassing PDF protection without authorization may be illegal. QuickToolify is intended for users unlocking their own documents.</p>
            <h3>When Do You Need to Unlock a PDF?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔑', title: 'Forgotten Password', desc: 'Unlock your own PDF when you forgot the password you set.' },
                { icon: '📧', title: 'Received Locked PDF', desc: 'Unlock a PDF you received and have the password for, to remove the hassle.' },
                { icon: '🖨️', title: 'Remove Print Restriction', desc: 'Remove print/copy restrictions from PDFs you own to enable editing.' },
                { icon: '📋', title: 'Edit Protected PDF', desc: 'Remove edit protection from your own PDFs to make changes.' },
                { icon: '🔄', title: 'Convert to Other Formats', desc: 'Unlock PDF before converting — many tools cannot process locked PDFs.' },
                { icon: '📁', title: 'Merge Locked PDFs', desc: 'Unlock PDFs before merging them with other documents.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Unlock PDF in 3 Steps" subtitle="Remove PDF password instantly"
          steps={[
            { number: '1', title: 'Upload PDF', description: 'Upload your password-protected PDF file up to 50MB.' },
            { number: '2', title: 'Remove Protection', description: 'Password protection removed in your browser — no server upload needed.' },
            { number: '3', title: 'Download Unlocked', description: 'Download your unlocked PDF free. No watermark, no signup.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Unlock PDF?"
          features={[
            { title: 'Maximum Privacy', description: 'Your PDF never reaches any server. All processing is local in your browser — GDPR compliant.' },
            { title: 'Instant Password Removal', description: 'Remove PDF password protection in seconds without any software installation.' },
            { title: 'Completely Free', description: 'No subscription, no daily limits, no signup required. 100% free forever.' },
            { title: 'No Watermark', description: 'Unlocked PDF has no added watermarks or branding.' },
            { title: 'Works on All Devices', description: 'Windows, Mac, Android, iPhone — any browser. No installation needed.' },
            { title: 'No Signup', description: 'No account needed. Upload, unlock, download instantly.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free PDF Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Reduce PDF file size', slug: 'pdf-compressor' },
            { name: 'Merge PDF', description: 'Combine multiple PDFs', slug: 'merge-pdf' },
            { name: 'Split PDF', description: 'Split PDF into pages', slug: 'split-pdf' },
            { name: 'PDF to Word', description: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter' },
            { name: 'Rotate PDF', description: 'Rotate PDF pages free', slug: 'rotate-pdf' },
            { name: 'Add Watermark to PDF', description: 'Add watermark to PDF', slug: 'pdf-watermark' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Unlock PDF" subtitle="Everything about removing PDF password online free"
          faqs={[
            { question: 'How to remove password from PDF for free?', answer: 'Upload your PDF on QuickToolify Unlock PDF. Password protection removed instantly in your browser. Download free — no signup, no watermark.' },
            { question: 'Is it legal to unlock a PDF?', answer: 'Legal if you own the PDF or have permission. Only unlock PDFs you are authorized to access.' },
            { question: 'Is my PDF uploaded to a server?', answer: 'No. All processing runs in your browser. Your PDF never leaves your device — 100% private, GDPR compliant.' },
            { question: 'What password protection can be removed?', answer: 'Removes user password (open password) and owner restrictions (print/edit/copy restrictions) from PDFs you have access to.' },
            { question: 'What is the maximum file size?', answer: 'You can upload PDFs up to 50MB. Unlimited unlocks, completely free.' },
            { question: 'Is QuickToolify better than Smallpdf for unlocking PDF?', answer: 'Yes. QuickToolify has unlimited unlocks (Smallpdf: 2/day free), no signup required, and your PDF never leaves your browser — 100% private. Smallpdf uploads your file to their servers.' },
            { question: 'Can I unlock a PDF on my phone?', answer: 'Yes! Open quicktoolify.com/tools/unlock-pdf in Chrome or Safari on Android or iPhone. Upload your locked PDF and download the unlocked version. No app needed.' },
            { question: 'What if I forgot the PDF password?', answer: 'Our tool requires the password to unlock open-password PDFs. For owner-restricted PDFs (print/edit locks), it can often unlock without any password. For forgotten passwords, separate password recovery tools are needed.' },
          ]}
        />
        <CTABanner title="Explore 211+ Free AI-Powered Tools" subtitle="PDF tools, image tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
