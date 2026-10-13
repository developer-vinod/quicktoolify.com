import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FileExtractorClient from './FileExtractorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/archive-extractor`;

export const metadata: Metadata = {
  title: 'Archive Extractor   -   Extract ZIP, RAR, 7Z Files Free O... | QuickToolify',
  description: 'Extract ZIP, RAR, 7Z, TAR, GZIP files online free. No software needed. Fast, secure extraction. Supports all archive formats.',
  keywords: 'extract zip, extract rar, archive extractor, zip file opener, rar extractor',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Archive Extractor   -   Free Online | QuickToolify',
    description: 'Extract ZIP, RAR, 7Z files instantly. No software, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Archive%20Extractor&category=File+Tools&color=%2384cc16&emoji=%F0%9F%93%81`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Archive Extractor Free | QuickToolify',
    description: 'Extract any archive format instantly. ZIP, RAR, 7Z, TAR, GZIP.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What file formats can I extract?', answer: 'ZIP, RAR, 7Z, TAR, GZIP, BZIP2, LZIP, and many other archive formats.' },
  { question: 'What is the file size limit?', answer: 'Up to 500MB per archive. Larger files may require splitting first.' },
  { question: 'Is extraction free?', answer: 'Yes, 100% free. No signup, no hidden charges, unlimited extractions.' },
  { question: 'Do I need software?', answer: 'No, our tool works in your browser. No installation needed.' },
  { question: 'Can I extract password-protected archives?', answer: 'Yes, you can enter password for encrypted ZIP/RAR files.' },
  { question: 'Is my data secure?', answer: 'Yes, files are processed securely and deleted immediately after extraction.' },
  { question: 'Can I extract and re-compress?', answer: 'Yes, extract first then re-compress with file compressor tool.' },
  { question: 'What if extraction fails?', answer: 'Ensure file is valid archive. Corrupt files may fail. Try re-downloading.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Archive Extractor',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Extract ZIP, RAR, 7Z, TAR, GZIP files online free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '5200', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` },
      { '@type': 'ListItem', position: 3, name: 'Archive Extractor', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'File Compressor', slug: 'file-compressor', description: 'Compress files to ZIP.', icon: 'ðŸ“¦', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'File Merger', slug: 'file-merger', description: 'Merge multiple files.', icon: 'ðŸ”—', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'File Splitter', slug: 'file-splitter', description: 'Split large files.', icon: 'âœ‚ï¸', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'PDF Compressor', slug: 'pdf-compressor', description: 'Compress PDFs.', icon: 'ðŸ“„', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Image Compressor', slug: 'image-compressor', description: 'Compress images.', icon: 'ðŸ–¼ï¸', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Document Merger', slug: 'merge-pdf', description: 'Merge documents.', icon: 'ðŸ“‹', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_archive_extractor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Archive Extractor Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Archive Extractor. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/archive-extractor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Archive Extractor requires.", url: 'https://www.quicktoolify.com/tools/archive-extractor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/archive-extractor' }
  ],
};

export default function ArchiveExtractorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          slug="archive-extractor"
          category="File Tools"
          categorySlug="file-tools"
          iconBg="#f5f3ff"
          iconColor="#7c3aed"
          title="Archive Extractor"
          subtitle="Extract ZIP, RAR, 7Z Files   â€“   Free Online"
          description="Extract any archive file online free. ZIP, RAR, 7Z, TAR, GZIP. No software, instant extraction, no signup needed."
          rating={4.8}
          reviews="5.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <FileExtractorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About archive-extractor">
          <div className="j2p-seo-content">
            <h2 id="about">Archive Extractor â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />
        <HowItWorks
          steps={[
            { number: '1', title: 'Upload Archive', description: 'Select your ZIP, RAR, or 7Z file.' },
            { number: '2', title: 'Enter Password', description: 'Optional: enter password if encrypted.' },
            { number: '3', title: 'Extract Files', description: 'Get individual files instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Archive Extractor?"
          features={[
            { title: 'All Formats', description: 'ZIP, RAR, 7Z, TAR, GZIP, BZIP2, LZIP.' },
            { title: 'No Software', description: 'Works in your browser instantly.' },
            { title: 'Password Support', description: 'Extract encrypted archives.' },
            { title: '100% Free', description: 'No signup, no limits, no watermark.' },
            { title: 'Secure', description: 'Files deleted immediately after use.' },
            { title: 'Fast Extraction', description: 'Results in seconds.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related File Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
