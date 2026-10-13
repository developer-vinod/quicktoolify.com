import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import VideoTrimmerClient from './VideoTrimmerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/video-trimmer`;

export const metadata: Metadata = {
  title: 'Video Trimmer   -   Cut and Trim Videos Free Online',
  description: 'Trim and cut videos online free. Remove unwanted start and end sections. No signup, instant results. MP4, WebM, MOV supported.',
  keywords: 'video trimmer, trim video, cut video, video cutter free online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Video Trimmer   -   Free Online | QuickToolify',
    description: 'Trim videos and cut parts instantly. Free, no signup, no watermark.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Video%20Trimmer&category=Video+Tools&color=%23ef4444&emoji=%F0%9F%8E%AC`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Trimmer Free | QuickToolify',
    description: 'Cut and trim videos in seconds. Free online video trimmer.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is video trimming?', answer: 'Trimming is cutting out unwanted sections from start and end of a video. You set exact start and end times.' },
  { question: 'Can I cut from the middle?', answer: 'This tool trims start and end. To cut from the middle, use multiple trims or dedicated video editors.' },
  { question: 'What formats can I trim?', answer: 'MP4, WebM, MOV, AVI, MKV, FLV and most video formats are supported.' },
  { question: 'Will trimming reduce quality?', answer: 'No, trimming just removes sections. Video quality remains the same.' },
  { question: 'How precise is the trimming?', answer: 'You can trim down to exact seconds. Frame-accurate trimming in advanced mode.' },
  { question: 'What is the max video length?', answer: 'Up to 2 hours. Larger videos process in a few minutes.' },
  { question: 'Is trimming free?', answer: 'Yes, 100% free forever. No signup, no hidden charges.' },
  { question: 'Can I undo the trim?', answer: 'Keep your original. Download the trimmed version separately.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Video Trimmer',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Trim and cut videos online free. Remove unwanted sections instantly.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '2850', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'Video Trimmer', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Video Compressor', slug: 'video-compressor', description: 'Reduce video file size.', icon: 'ðŸ“¦', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Video to GIF', slug: 'video-to-gif', description: 'Convert videos to GIFs.', icon: 'ðŸŽ¬', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Add Watermark', slug: 'add-watermark-video', description: 'Add logos to videos.', icon: 'ðŸ·ï¸', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Video Watermark Remover', slug: 'video-watermark-remover', description: 'Remove watermarks.', icon: 'ðŸŽžï¸', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'YouTube Downloader', slug: 'youtube-downloader', description: 'Download videos.', icon: 'ðŸ“¥', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'MP4 Converter', slug: 'mp4-converter', description: 'Convert formats.', icon: 'ðŸŽ¥', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_video_trimmer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video Trimmer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video Trimmer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-trimmer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video Trimmer requires.", url: 'https://www.quicktoolify.com/tools/video-trimmer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-trimmer' }
  ],
};

export default function VideoTrimmerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          slug="video-trimmer"
          category="Video Tools"
          categorySlug="video-tools"
          iconBg="#cffafe"
          iconColor="#06b6d4"
          title="Video Trimmer"
          subtitle="Trim and Cut Videos   â€“   Free Online"
          description="Trim videos and remove unwanted start and end sections. Fast, free, no signup needed. Perfect for editing clips and creating shorts."
          rating={4.6}
          reviews="2.8K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <VideoTrimmerClient />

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

        <section className="j2p-seo-section" aria-label="About video-trimmer">
          <div className="j2p-seo-content">
            <h2 id="about">Video Trimmer â€” Free Online Tool</h2>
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
            { number: '1', title: 'Upload Video', description: 'Select your video file to trim.' },
            { number: '2', title: 'Set Times', description: 'Drag or enter start and end times.' },
            { number: '3', title: 'Download', description: 'Get your trimmed video instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Video Trimmer?"
          features={[
            { title: 'Instant Trimming', description: 'Cut videos in seconds without processing time.' },
            { title: 'No Quality Loss', description: 'Trimmed video maintains original quality.' },
            { title: 'Precise Control', description: 'Trim down to exact seconds.' },
            { title: '100% Free', description: 'No signup, no limits, no watermark.' },
            { title: 'All Formats', description: 'MP4, WebM, MOV, AVI, MKV, FLV.' },
            { title: 'Mobile Friendly', description: 'Works on phones, tablets, desktops.' },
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
