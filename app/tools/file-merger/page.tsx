import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FileMergerClient from './FileMergerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/file-merger`;

export const metadata: Metadata = {
  title: 'File Merger   -   Merge Multiple Files Free Online',
  description: 'Merge multiple files into a single document online free. Combine PDFs, images, and text files fast. No signup required.',
  keywords: 'file merger, merge files online, combine files free, merge pdf',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'File Merger   -   Free Online | QuickToolify',
    description: 'Combine multiple files into one document instantly. Free file merger tool.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=File%20Merger&category=File+Tools&color=%2384cc16&emoji=%F0%9F%93%81`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'File Merger Free | QuickToolify',
    description: 'Merge files online free. Combine documents without installing software.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What file types can I merge?', answer: 'You can merge documents, images, and supported files in one combined output.' },
  { question: 'Can I reorder files before merging?', answer: 'Yes, the tool lets you reorder files before creating the final merged document.' },
  { question: 'Is the merged file downloadable?', answer: 'Yes, you can download the merged file right after processing.' },
  { question: 'Do I need software?', answer: 'No, the tool works entirely in your browser with no downloads required.' },
  { question: 'Is it free?', answer: 'Yes, file merging is completely free and unlimited.' },
  { question: 'Can I merge PDFs?', answer: 'Yes, PDF merging is fully supported along with other supported file types.' },
  { question: 'Is my data secure?', answer: 'Files are processed securely and removed after use to protect your privacy.' },
  { question: 'What if a file fails?', answer: 'Try re-uploading the file or use a supported format and try again.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'File Merger',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Merge multiple files into one document online for free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '2700', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` },
      { '@type': 'ListItem', position: 3, name: 'File Merger', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'File Splitter', slug: 'file-splitter', description: 'Split large files into parts.', icon: 'âœ‚ï¸', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Archive Extractor', slug: 'archive-extractor', description: 'Extract archive files.', icon: 'ðŸ“¦', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'File Compressor', slug: 'file-compressor', description: 'Compress files to ZIP.', icon: 'ðŸ“', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Document Merger', slug: 'merge-pdf', description: 'Merge PDF files.', icon: 'ðŸ“„', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Duplicate File Finder', slug: 'duplicate-file-finder', description: 'Find duplicate files.', icon: 'ðŸ§¹', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'PDF Compressor', slug: 'pdf-compressor', description: 'Compress PDF files.', icon: 'ðŸ”§', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_file_merger = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use File Merger Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the File Merger. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/file-merger' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the File Merger requires.", url: 'https://www.quicktoolify.com/tools/file-merger' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/file-merger' }
  ],
};

export default function FileMergerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          slug="file-merger"
          category="File Tools"
          categorySlug="file-tools"
          iconBg="#f8fafc"
          iconColor="#2563eb"
          title="File Merger"
          subtitle="Merge Multiple Files Into One Document   â€“   Free"
          description="Combine multiple files into a single merged document online. Fast, secure, and free file merger tool."
          rating={4.6}
          reviews="2.7K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <FileMergerClient />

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

        <section className="j2p-seo-section" aria-label="About file-merger">
          <div className="j2p-seo-content">
            <h2 id="about">File Merger â€” Free Online Tool</h2>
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
            { number: '1', title: 'Upload Files', description: 'Select the files you want to merge together.' },
            { number: '2', title: 'Arrange Order', description: 'Drag files into the desired merge order.' },
            { number: '3', title: 'Download Output', description: 'Get the merged document instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify File Merger?"
          features={[
            { title: 'Fast Merging', description: 'Combine files quickly with no software.' },
            { title: 'Reorder Files', description: 'Set the merge order before processing.' },
            { title: 'Free Access', description: 'Use the tool without signup.' },
            { title: 'Secure', description: 'Files are removed after processing.' },
            { title: 'Multiple Types', description: 'Merge PDFs, images, and supported documents.' },
            { title: 'One Download', description: 'Get a single merged output file.' },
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
