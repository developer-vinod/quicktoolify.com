import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import VideoCompressorClient from './VideoCompressorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/video-compressor`;

export const metadata: Metadata = {
  title: 'Video Compressor   -   Reduce Video Size Free Online',
  description: 'Compress video files online free. Reduce video size up to 90% without losing quality. No signup, instant results. MP4, WebM, MOV supported.',
  keywords: 'compress video, video compressor, reduce video size, video compression free online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Video Compressor   -   Free Online | QuickToolify',
    description: 'Compress video files and reduce size instantly. Fast, free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Video%20Compressor&category=Video+Tools&color=%23ef4444&emoji=%F0%9F%8E%AC`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Compressor Free | QuickToolify',
    description: 'Reduce video file size instantly. Free, no signup.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is video compression?', answer: 'Video compression reduces file size by encoding video with lower bitrate while maintaining acceptable quality. Compression algorithms remove redundant data.' },
  { question: 'How much can I compress a video?', answer: 'Typical compression ranges from 30-90% depending on original quality, resolution, and target bitrate. Higher compression = lower quality.' },
  { question: 'What formats are supported?', answer: 'We support MP4, WebM, MOV, AVI, MKV, FLV, and more. Output is optimized MP4 for best compatibility.' },
  { question: 'Will compression affect quality?', answer: 'Yes, lower compression has minimal quality loss. Higher compression reduces visual quality. You control the quality slider.' },
  { question: 'How long does compression take?', answer: 'Time depends on video duration and compression level. Most videos compress in seconds to minutes.' },
  { question: 'What is the file size limit?', answer: 'Up to 500MB per file. For larger videos, split them first or use advanced compression settings.' },
  { question: 'Is compression free forever?', answer: 'Yes, 100% free. No hidden charges, no signup, unlimited compression.' },
  { question: 'Can I compress multiple videos?', answer: 'Yes, one at a time. Process each video individually. No batch limits.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Video Compressor',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Compress video files online free. Reduce video size up to 90% without losing quality.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '3200', bestRating: '5' },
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
      { '@type': 'ListItem', position: 2, name: 'Video Tools', item: `${SITE}/category/video-tools` },
      { '@type': 'ListItem', position: 3, name: 'Video Compressor', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Video Trimmer', slug: 'video-trimmer', description: 'Trim and cut video clips instantly.', icon: '✂️', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Video to GIF', slug: 'video-to-gif', description: 'Convert videos to animated GIFs.', icon: '🎬', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'MP4 Converter', slug: 'mp4-converter', description: 'Convert videos to MP4 format.', icon: '📹', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Video Watermark Remover', slug: 'video-watermark-remover', description: 'Remove watermarks from videos.', icon: '🎞️', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'YouTube Downloader', slug: 'youtube-downloader', description: 'Download YouTube videos in HD.', icon: '📥', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Video Watermark Adder', slug: 'add-watermark-video', description: 'Add text or logo to videos.', icon: '🏷️', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_video_compressor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video Compressor Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video Compressor. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-compressor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video Compressor requires.", url: 'https://www.quicktoolify.com/tools/video-compressor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-compressor' }
  ],
};

export default function VideoCompressorPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          slug="video-compressor"
          category="Video Tools"
          categorySlug="video-tools"
          iconBg="#cffafe"
          iconColor="#06b6d4"
          title="Video Compressor"
          subtitle="Reduce Video Size Up to 90%   –   Free Online"
          description="Compress video files online free. Reduce video size without losing quality. Support MP4, WebM, MOV. Fast, easy, no signup needed."
          rating={4.7}
          reviews="3.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <VideoCompressorClient />
        <SimpleAdSlots position="between" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Upload Video', description: 'Click to upload or drag your video file.' },
            { number: '2', title: 'Adjust Quality', description: 'Choose compression level (low, medium, high).' },
            { number: '3', title: 'Download', description: 'Get your compressed video in seconds.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Video Compressor?"
          features={[
            { title: 'Reduce Size 90%', description: 'Massive file size reduction while preserving quality.' },
            { title: 'No Quality Loss', description: 'Intelligent compression keeps video looking great.' },
            { title: 'Fast Processing', description: 'Most videos compress in seconds.' },
            { title: '100% Free', description: 'No limits, no signup, no hidden charges.' },
            { title: 'All Formats', description: 'MP4, WebM, MOV, AVI, MKV, FLV supported.' },
            { title: 'Mobile Ready', description: 'Works perfectly on all devices.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Video Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
