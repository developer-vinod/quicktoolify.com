import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import DocumentMergerClient from '@/components/DocumentMergerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/document-merger`

export const metadata: Metadata = {
  title: 'Document Merger — Merge Documents Free Online | Combine Files | QuickToolify',
  description: 'Free Document Merger — Merge PDF, DOCX, and TXT files online instantly. Combine multiple documents into one with drag-and-drop reordering. No signup, no watermark, 100% free.',
  keywords: 'document merger online, merge documents free, combine files online, merge PDF DOCX TXT, combine documents, document combiner free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Document Merger — Merge Documents Free Online',
    description: 'Merge PDF, DOCX and TXT documents online. Drag-and-drop reordering. No uploads to server. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Document%20Merger&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81', width: 1200, height: 630, alt: 'Document Merger — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Document Merger Free Online | QuickToolify', description: 'Merge PDF, DOCX and TXT documents free. Drag-and-drop reordering. No signup required.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Document Merger', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7900', bestRating: '5', worstRating: '1' }, description: 'Free document merger. Combine PDF, DOCX, and TXT files online with drag-and-drop reordering. All processing in browser, no uploads.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What document formats can I merge?', acceptedAnswer: { '@type': 'Answer', text: 'The document merger supports PDF (portable documents), DOCX (Microsoft Word), and TXT (plain text) files. You can merge documents of the same format or combine different file types.' } },
    { '@type': 'Question', name: 'Can I change the order of documents before merging?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — use the drag-and-drop interface to reorder documents before merging. Documents are combined in the order displayed.' } },
    { '@type': 'Question', name: 'Will formatting be preserved after merging?', acceptedAnswer: { '@type': 'Answer', text: 'PDF formatting is fully preserved. DOCX formatting is mostly preserved though complex formatting may simplify. TXT files merge as plain text.' } },
    { '@type': 'Question', name: 'How many documents can I merge at once?', acceptedAnswer: { '@type': 'Answer', text: 'There is no strict limit on document count. Most users merge 2–20 documents without issues. Performance depends on total file size.' } },
    { '@type': 'Question', name: 'Is the document merger free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Merge unlimited documents.' } },
    { '@type': 'Question', name: 'Are my documents uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No — all merging happens entirely in your browser. Your documents are never uploaded to any server and remain completely private and secure.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Merge Documents Online Free', totalTime: 'PT1M', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload Your Documents', text: 'Drag and drop PDF, DOCX, or TXT files into the merger, or click to browse and select files.' }, { '@type': 'HowToStep', position: 2, name: 'Reorder Documents', text: 'Drag to reorder documents in the exact sequence you want them merged.' }, { '@type': 'HowToStep', position: 3, name: 'Merge and Download', text: 'Click merge and download your combined document instantly.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` }, { '@type': 'ListItem', position: 3, name: 'Document Merger', item: TOOL }] },
}

export default function DocumentMergerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="Document Merger"
          subtitle="Merge Documents Free Online — Combine Files Instantly"
          description="Merge PDF, DOCX and TXT files online with drag-and-drop reordering. Combine multiple documents into one. Browser-only, no uploads, no signup."
          rating={4.8} reviews="7.9K+ Reviews"
          category="File Tools" categorySlug="file-tools" slug="document-merger"
          iconBg="#ede9fe" iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <DocumentMergerClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Files</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Merge</span><span className="j2p-stat-lbl">Instantly</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Download</span><span className="j2p-stat-lbl">Result</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About document-merger">
          <div className="j2p-seo-content">
            <h2 id="about">Document Merger - Combine Multiple Documents Free Online</h2>
            <p>Merge multiple text and document files into a single file online. Combine reports, notes and content from multiple sources into one unified document instantly.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Reports', description: 'Combine multiple department reports into a single comprehensive document.' },
                { icon: '⚡', title: 'Research', description: 'Merge notes from multiple files into one organized research document.' },
                { icon: '⚡', title: 'Contracts', description: 'Combine contract sections and addendums into a single final document.' },
                { icon: '⚡', title: 'Academic', description: 'Merge chapter drafts into a complete thesis or dissertation document.' },
                { icon: '⚡', title: 'Content', description: 'Combine multiple content pieces into a single publication or newsletter.' },
                { icon: '⚡', title: 'Organization', description: 'Reduce file count by merging related documents into single files.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
                <HowItWorks
          title="How to Merge Documents in 3 Steps"
          subtitle="Combine documents in under a minute"
          steps={[
            { number: '1', title: 'Upload Your Documents', description: 'Drag and drop PDF, DOCX, or TXT files, or click to select them from your device.' },
            { number: '2', title: 'Reorder if Needed', description: 'Drag files to set the exact order you want them combined in the final document.' },
            { number: '3', title: 'Merge & Download', description: 'Click merge and download your single combined document instantly.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Document Merger?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free File Tools"
          tools={[
            { name: 'Merge PDF', description: 'Merge multiple PDF files into one', slug: 'merge-pdf' },
            { name: 'File Merger', description: 'Combine any file types online', slug: 'file-merger' },
            { name: 'File Compressor', description: 'Compress files to smaller size', slug: 'file-compressor' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size free', slug: 'pdf-compressor' },
            { name: 'Split PDF', description: 'Split PDF into separate pages', slug: 'split-pdf' },
            { name: 'PDF Page Remover', description: 'Remove pages from PDF online', slug: 'pdf-page-remover' },
          ]}
        />
        <FAQ
          title="Document Merger — Frequently Asked Questions"
          faqs={[
            { question: 'What document formats can I merge?', answer: 'PDF, DOCX (Microsoft Word), and TXT (plain text). Merge same or different file types together.' },
            { question: 'Can I change the order of documents before merging?', answer: 'Yes — drag-and-drop to reorder documents before merging. Documents combine in the order displayed.' },
            { question: 'Will formatting be preserved after merging?', answer: 'PDF formatting fully preserved. DOCX mostly preserved. TXT merges as plain text.' },
            { question: 'How many documents can I merge at once?', answer: 'No strict limit. Most users merge 2–20 documents without issues.' },
            { question: 'Is the document merger free?', answer: '100% free forever. No account, no watermark, no limits.' },
            { question: 'Are my documents uploaded to a server?', answer: 'No — all merging happens in your browser. Documents are never uploaded to any server.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free File & Document Tools" subtitle="PDF tools, file mergers, compressors and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
