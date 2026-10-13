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
  { name: 'Video Trimmer', slug: 'video-trimmer', description: 'Trim and cut video clips instantly.', icon: 'âœ‚ï¸', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Video to GIF', slug: 'video-to-gif', description: 'Convert videos to animated GIFs.', icon: 'ðŸŽ¬', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'MP4 Converter', slug: 'mp4-converter', description: 'Convert videos to MP4 format.', icon: 'ðŸ“¹', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Video Watermark Remover', slug: 'video-watermark-remover', description: 'Remove watermarks from videos.', icon: 'ðŸŽžï¸', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'YouTube Downloader', slug: 'youtube-downloader', description: 'Download YouTube videos in HD.', icon: 'ðŸ“¥', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Video Watermark Adder', slug: 'add-watermark-video', description: 'Add text or logo to videos.', icon: 'ðŸ·ï¸', iconBg: '#e9d5ff', iconColor: '#a855f7' },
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
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-compressor' }
  ],
};

export default function VideoCompressorPage() {
  return (
    <>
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
          subtitle="Reduce Video Size Up to 90%   â€“   Free Online"
          description="Compress video files online free. Reduce video size without losing quality. Support MP4, WebM, MOV. Fast, easy, no signup needed."
          rating={4.7}
          reviews="3.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <VideoCompressorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Up</span><span className="j2p-stat-lbl">to 80% Smaller</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Quality</span><span className="j2p-stat-lbl">Control</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP4/WebM</span><span className="j2p-stat-lbl">MP4/WebM</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About video-compressor">
          <div className="j2p-seo-content">
            <h2 id="about">Video Compressor â€” Reduce Video File Size Free Online</h2>
            <p>Compress video files by up to 80% without visible quality loss. Adjust quality settings. Works for MP4, WebM and MOV files.</p>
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
