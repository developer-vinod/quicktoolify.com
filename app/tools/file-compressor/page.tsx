import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FileCompressorClient from './FileCompressorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/file-compressor`;

export const metadata: Metadata = {
  title: 'File Compressor   -   Compress Files to ZIP Free Online',
  description: 'Compress files to ZIP format online free. Reduce file size instantly. No signup, fast compression, works on all devices.',
  keywords: 'file compressor, zip files, compress files free, file compression online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'File Compressor   -   Free Online | QuickToolify',
    description: 'Compress files to ZIP format instantly. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=File%20Compressor&category=File+Tools&color=%2384cc16&emoji=%F0%9F%93%81`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'File Compressor Free | QuickToolify',
    description: 'Compress files to ZIP format instantly. Free online.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is file compression?', answer: 'Compression reduces file size by removing redundant data. ZIP is the most popular format for storage and sharing.' },
  { question: 'How much can I reduce file size?', answer: 'Typical compression reduces size by 20-80% depending on file type. Text compresses well, images and videos compress little.' },
  { question: 'What is maximum file size?', answer: 'Upload up to 500MB total. For larger files, split first or use multiple uploads.' },
  { question: 'Can I add a password?', answer: 'Yes, optional password protection for encrypted ZIP files.' },
  { question: 'What formats are supported?', answer: 'All file types: documents, images, videos, audio, code, archives, etc.' },
  { question: 'Is compression destructive?', answer: 'No, ZIP is lossless. Unzip to restore original files perfectly.' },
  { question: 'How do I extract ZIP?', answer: 'Most systems support ZIP natively. Right-click ZIP file and select Extract All.' },
  { question: 'Is this free?', answer: 'Yes, 100% free forever. No signup, unlimited compression.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'File Compressor',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Compress files to ZIP format online free. Reduce file size instantly.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '2200', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'File Compressor', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Archive Extractor', slug: 'archive-extractor', description: 'Extract ZIP, RAR, 7Z files.', icon: 'ðŸ“¦', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'File Merger', slug: 'file-merger', description: 'Merge multiple files.', icon: 'ðŸ”—', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'File Splitter', slug: 'file-splitter', description: 'Split large files.', icon: 'âœ‚ï¸', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'PDF Compressor', slug: 'pdf-compressor', description: 'Compress PDF files.', icon: 'ðŸ“„', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Image Compressor', slug: 'image-compressor', description: 'Compress images.', icon: 'ðŸ–¼ï¸', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Video Compressor', slug: 'video-compressor', description: 'Compress videos.', icon: 'ðŸŽ¬', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_file_compressor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use File Compressor Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the File Compressor. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/file-compressor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the File Compressor requires.", url: 'https://www.quicktoolify.com/tools/file-compressor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/file-compressor' }
  ],
};

export default function FileCompressorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          slug="file-compressor"
          category="File Tools"
          categorySlug="file-tools"
          iconBg="#f5f3ff"
          iconColor="#7c3aed"
          title="File Compressor"
          subtitle="Compress Files to ZIP Format   â€“   Free Online"
          description="Compress files to ZIP format instantly. Reduce file size and upload easier. No signup, works with all file types."
          rating={4.6}
          reviews="2.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <FileCompressorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">ZIP</span><span className="j2p-stat-lbl">Format</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Files</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Up</span><span className="j2p-stat-lbl">to 90% Smaller</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About file-compressor">
          <div className="j2p-seo-content">
            <h2 id="about">File Compressor â€” Compress Files to ZIP Free Online</h2>
            <p>Compress multiple files into a ZIP archive instantly. Reduce file sizes by up to 90% for easy sharing and storage.</p>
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
            { number: '1', title: 'Upload Files', description: 'Select one or multiple files to compress.' },
            { number: '2', title: 'Add Password', description: 'Optional: Add password protection.' },
            { number: '3', title: 'Download ZIP', description: 'Get compressed ZIP file instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify File Compressor?"
          features={[
            { title: 'Instant Compression', description: 'Compress files in seconds.' },
            { title: 'Multiple Files', description: 'Combine multiple files into one ZIP.' },
            { title: 'Password Protection', description: 'Secure ZIP with encryption.' },
            { title: '100% Free', description: 'No signup, no limits.' },
            { title: 'Lossless', description: 'Original files restored perfectly.' },
            { title: 'All Devices', description: 'Works on Windows, Mac, Linux.' },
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
