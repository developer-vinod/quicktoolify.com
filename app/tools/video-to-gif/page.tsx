import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import VideoToGifClient from './VideoToGifClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/video-to-gif`;

export const metadata: Metadata = {
  title: 'Video to GIF Converter   -   Convert Videos to GIF Free',
  description: 'Convert videos to animated GIFs online free. Trim, set frame rate, and create GIFs from any video. No signup, instant results.',
  keywords: 'video to gif, convert video to gif, make gif from video, gif converter free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Video to GIF Converter   -   Free Online | QuickToolify',
    description: 'Convert videos to GIFs instantly. Trim and customize frame rate. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Video%20to%20GIF%20Converter&category=Video+Tools&color=%23ef4444&emoji=%F0%9F%8E%AC`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video to GIF Converter Free | QuickToolify',
    description: 'Create GIFs from videos in seconds. Free, no signup.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is a GIF?', answer: 'GIF (Graphics Interchange Format) is an image format that supports animation. It plays on repeat without sound, perfect for short clips.' },
  { question: 'Can I trim the video before converting?', answer: 'Yes! Set start and end times to extract only the part you want as a GIF.' },
  { question: 'How do I control animation speed?', answer: 'Adjust frame rate (FPS). Higher FPS = smoother animation but larger file size.' },
  { question: 'What video formats work?', answer: 'MP4, WebM, MOV, AVI, MKV, FLV and most common video formats are supported.' },
  { question: 'How big will my GIF be?', answer: 'GIF size depends on duration, resolution, and frame rate. Longer and smoother = larger file.' },
  { question: 'Can I reduce GIF file size?', answer: 'Yes, lower resolution, reduce frame rate, or shorten the duration.' },
  { question: 'Is conversion free?', answer: 'Yes, 100% free. No signup, no hidden charges, unlimited conversions.' },
  { question: 'What quality will the GIF have?', answer: 'Output quality matches your source video. Lower frame rates look choppier but file smaller.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Video to GIF Converter',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Convert videos to animated GIFs online free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '4100', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'Video to GIF Converter', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Video Compressor', slug: 'video-compressor', description: 'Reduce video file size instantly.', icon: 'ðŸ“¦', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Video Trimmer', slug: 'video-trimmer', description: 'Trim and cut video clips.', icon: 'âœ‚ï¸', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'GIF to Video', slug: 'gif-to-video-converter', description: 'Convert GIFs back to video.', icon: 'ðŸŽ¬', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Video to MP3', slug: 'video-to-mp3-converter', description: 'Extract audio from videos.', icon: 'ðŸŽµ', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'YouTube Downloader', slug: 'youtube-downloader', description: 'Download YouTube videos as GIF.', icon: 'ðŸ“¥', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'MP4 Converter', slug: 'mp4-converter', description: 'Convert between video formats.', icon: 'ðŸŽžï¸', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_video_to_gif = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video to GIF Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video to GIF Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-to-gif' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video to GIF Converter requires.", url: 'https://www.quicktoolify.com/tools/video-to-gif' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-to-gif' }
  ],
};

export default function VideoToGifPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          slug="video-to-gif"
          category="Video Tools"
          categorySlug="video-tools"
          iconBg="#cffafe"
          iconColor="#06b6d4"
          title="Video to GIF Converter"
          subtitle="Convert Videos to Animated GIFs   â€“   Free Online"
          description="Convert any video to an animated GIF. Trim the video, adjust frame rate, and create perfect GIFs for sharing. No signup, instant results."
          rating={4.8}
          reviews="4.1K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <VideoToGifClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">MP4</span><span className="j2p-stat-lbl">â†’ GIF</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom</span><span className="j2p-stat-lbl">FPS</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Size</span><span className="j2p-stat-lbl">Control</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About video-to-gif">
          <div className="j2p-seo-content">
            <h2 id="about">Video to GIF Converter â€” Convert Video to Animated GIF Free Online</h2>
            <p>Convert MP4 and video clips to animated GIF. Set frame rate, dimensions and loop count. Perfect for social media and presentations.</p>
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
            { number: '1', title: 'Upload Video', description: 'Select your video file (MP4, WebM, MOV, etc).' },
            { number: '2', title: 'Trim & Customize', description: 'Set start/end times and frame rate (FPS).' },
            { number: '3', title: 'Download GIF', description: 'Get your animated GIF instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Video to GIF?"
          features={[
            { title: 'Fast Conversion', description: 'Convert videos to GIFs in seconds.' },
            { title: 'Trim Video', description: 'Select exact start and end points.' },
            { title: 'Control Quality', description: 'Adjust frame rate for smooth animations.' },
            { title: '100% Free', description: 'No limits, no signup, no watermark.' },
            { title: 'All Formats', description: 'MP4, WebM, MOV, AVI, MKV supported.' },
            { title: 'Share Ready', description: 'Download and share instantly.' },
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
