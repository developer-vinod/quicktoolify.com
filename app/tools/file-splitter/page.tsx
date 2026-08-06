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
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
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
  { question: 'What size should each part be?', answer: 'Choose a size that matches your storage or sharing requirements. 10MB  –  100MB is common for email and upload limits.' },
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
  { name: 'File Merger', slug: 'file-merger', description: 'Merge files back together.', icon: '🔗', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Archive Extractor', slug: 'archive-extractor', description: 'Open archive files.', icon: '📦', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'File Compressor', slug: 'file-compressor', description: 'Compress files to ZIP.', icon: '📁', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Duplicate File Finder', slug: 'duplicate-file-finder', description: 'Find duplicate files.', icon: '🧹', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'PDF Compressor', slug: 'pdf-compressor', description: 'Compress PDF documents.', icon: '📄', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Archive Extractor', slug: 'archive-extractor', description: 'Extract ZIP, RAR, 7Z files.', icon: '🗃️', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];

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
          subtitle="Split Large Files Into Smaller Parts   –   Free"
          description="Split large files into smaller chunks for easier sharing and storage. Free online file splitter tool."
          rating={4.6}
          reviews="2.1K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <FileSplitterClient />
        <SimpleAdSlots position="between" />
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
