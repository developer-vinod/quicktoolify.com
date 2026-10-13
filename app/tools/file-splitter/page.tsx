import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FileSplitterClient from './FileSplitterClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/file-splitter`;

export const metadata: Metadata = {
  title: 'File Splitter   -   Split Large Files into Smaller Parts... | QuickToolify',
  description: 'Split large files into smaller parts online free. Create file chunks for easier sharing or storage. No installation required.',
  keywords: 'file splitter, split large file, file chunker online, split file free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'File Splitter   -   Free Online | QuickToolify',
    description: 'Split large files into smaller pieces instantly. Free online file splitter tool.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=File%20Splitter&category=File+Tools&color=%2384cc16&emoji=%F0%9F%93%81`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'File Splitter Free | QuickToolify',
    description: 'Split large files into smaller parts online for free.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is a file splitter?', answer: 'A file splitter divides large files into smaller pieces for easier sharing, storage, or upload.' },
  { question: 'What size should each part be?', answer: 'Choose a size that matches your storage or sharing requirements. 10MB  â€“  100MB is common for email and upload limits.' },
  { question: 'Can I merge the parts later?', answer: 'Yes, use a file merger tool to recombine parts back into the original file.' },
  { question: 'Is this tool free?', answer: 'Yes, the file splitter is free and requires no signup.' },
  { question: 'Can I split any file type?', answer: 'Yes, it works with all file formats including documents, videos, and archives.' },
  { question: 'Is my data secure?', answer: 'Files are processed securely in your browser and removed after the operation.' },
  { question: 'How many parts can I create?', answer: 'You can split files into as many parts as needed based on the selected part size.' },
  { question: 'What if splitting fails?', answer: 'Try a smaller chunk size or re-upload the file and try again.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'File Splitter',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Split large files online into smaller parts for free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '2100', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'File Splitter', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'File Merger', slug: 'file-merger', description: 'Merge files back together.', icon: 'ðŸ”—', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Archive Extractor', slug: 'archive-extractor', description: 'Open archive files.', icon: 'ðŸ“¦', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'File Compressor', slug: 'file-compressor', description: 'Compress files to ZIP.', icon: 'ðŸ“', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Duplicate File Finder', slug: 'duplicate-file-finder', description: 'Find duplicate files.', icon: 'ðŸ§¹', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'PDF Compressor', slug: 'pdf-compressor', description: 'Compress PDF documents.', icon: 'ðŸ“„', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Archive Extractor', slug: 'archive-extractor', description: 'Extract ZIP, RAR, 7Z files.', icon: 'ðŸ—ƒï¸', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_file_splitter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use File Splitter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the File Splitter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/file-splitter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the File Splitter requires.", url: 'https://www.quicktoolify.com/tools/file-splitter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/file-splitter' }
  ],
};

export default function FileSplitterPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          slug="file-splitter"
          category="File Tools"
          categorySlug="file-tools"
          iconBg="#eef2ff"
          iconColor="#1d4ed8"
          title="File Splitter"
          subtitle="Split Large Files Into Smaller Parts   â€“   Free"
          description="Split large files into smaller chunks for easier sharing and storage. Free online file splitter tool."
          rating={4.6}
          reviews="2.1K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <FileSplitterClient />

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

        <section className="j2p-seo-section" aria-label="About file-splitter">
          <div className="j2p-seo-content">
            <h2 id="about">File Splitter â€” Free Online Tool</h2>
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
            { number: '1', title: 'Upload File', description: 'Choose the large file you want to split.' },
            { number: '2', title: 'Pick Part Size', description: 'Set how large each split chunk should be.' },
            { number: '3', title: 'Download Parts', description: 'Get the split file pieces for easy sharing.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify File Splitter?"
          features={[
            { title: 'Easier Uploads', description: 'Split files to fit upload limits.' },
            { title: 'Flexible Sizes', description: 'Choose custom chunk sizes for your needs.' },
            { title: 'Free Online Use', description: 'No installation or signup required.' },
            { title: 'Safe Processing', description: 'Files are removed after splitting.' },
            { title: 'Any File Type', description: 'Works with all file formats.' },
            { title: 'Rejoin Later', description: 'Merge split parts back into the original file.' },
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
