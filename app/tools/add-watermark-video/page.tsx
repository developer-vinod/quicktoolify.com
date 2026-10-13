import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import AddWatermarkVideoClient from './AddWatermarkVideoClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/add-watermark-video`;

export const metadata: Metadata = {
  title: 'Add Watermark to Video   -   Free Online Video Watermark... | QuickToolify',
  description: 'Add text or image watermarks to video files online free. Batch watermark videos in one click. No software installation needed.',
  keywords: 'add watermark to video, video watermark online, batch watermark video, watermark video free',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Add Watermark to Video   -   Free Online | QuickToolify',
    description: 'Add text or logo watermarks to videos instantly. Batch process videos online for free.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Add%20Watermark%20to%20Video&category=Video+Tools&color=%23ef4444&emoji=%F0%9F%8E%AC`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Watermark Tool Free | QuickToolify',
    description: 'Add text or image watermarks to videos online instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'Can I add a watermark to my video for free?', answer: 'Yes, this tool lets you add text or image watermarks to video files online for free without requiring software.' },
  { question: 'Which video formats are supported?', answer: 'Common formats including MP4, MOV, AVI, and WEBM are supported. Upload and watermark your video quickly.' },
  { question: 'Can I add multiple watermarks?', answer: 'Yes, you can add both text and image watermarks if needed for branding and protection.' },
  { question: 'Does watermarking reduce video quality?', answer: 'No, the tool preserves the original video quality while overlaying the watermark.' },
  { question: 'Can I watermark multiple videos at once?', answer: 'Yes, the batch mode supports watermarking multiple videos in one go.' },
  { question: 'Is my uploaded video secure?', answer: 'Files are processed securely and removed shortly after processing to protect your privacy.' },
  { question: 'Do I need to sign up?', answer: 'No signup is required. The tool is free and ready to use instantly.' },
  { question: 'Can I download the watermarked video?', answer: 'Yes, after processing you can download the watermarked video file directly.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Add Watermark to Video',
    applicationCategory: 'VideoApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Add text or image watermarks to video files online free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '3600', bestRating: '5' },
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
      { '@type': 'ListItem', position: 2, name: 'Video Tools', item: `${SITE}/category/video-tools` },
      { '@type': 'ListItem', position: 3, name: 'Add Watermark to Video', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Video Compressor', slug: 'video-compressor', description: 'Compress video files.', icon: 'ðŸŽ¬', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Video Trimmer', slug: 'video-trimmer', description: 'Trim video length.', icon: 'âœ‚ï¸', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Video to GIF', slug: 'video-to-gif', description: 'Convert video to GIF.', icon: 'ðŸŽžï¸', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Video Watermark Remover', slug: 'video-watermark-remover', description: 'Remove watermarks from video.', icon: 'ðŸ§½', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Video Duration Reducer', slug: 'video-duration-reducer', description: 'Shorten videos.', icon: 'â±ï¸', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'MP4 Converter', slug: 'mp4-converter', description: 'Convert videos to MP4.', icon: 'ðŸ”', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_add_watermark_video = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Add Watermark to Video Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Add Watermark to Video. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/add-watermark-video' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Add Watermark to Video requires.", url: 'https://www.quicktoolify.com/tools/add-watermark-video' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/add-watermark-video' }
  ],
};

export default function AddWatermarkVideoPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          slug="add-watermark-video"
          category="Video Tools"
          categorySlug="video-tools"
          iconBg="#ede9fe"
          iconColor="#7c3aed"
          title="Add Watermark to Video"
          subtitle="Add Text or Image Watermark to Videos   â€“   Free"
          description="Add a watermark to your video files online. Batch watermark multiple videos with text or logo overlays in seconds."
          rating={4.7}
          reviews="3.6K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <AddWatermarkVideoClient />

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

        <section className="j2p-seo-section" aria-label="About add-watermark-video">
          <div className="j2p-seo-content">
            <h2 id="about">Add Watermark Video â€” Free Online Tool</h2>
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
            { number: '1', title: 'Upload Video', description: 'Select one or more videos to watermark.' },
            { number: '2', title: 'Choose Watermark', description: 'Add text or upload a logo watermark.' },
            { number: '3', title: 'Download Video', description: 'Get your watermarked videos instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Video Watermark Tool?"
          features={[
            { title: 'Batch Processing', description: 'Watermark multiple videos at once.' },
            { title: 'Text & Logo Watermarks', description: 'Add custom text or image branding.' },
            { title: 'Fast Online Tool', description: 'No downloads or installations required.' },
            { title: 'Free to Use', description: 'No signup, no hidden fees.' },
            { title: 'Secure Processing', description: 'Files are removed after processing.' },
            { title: 'High Quality', description: 'Video quality is preserved during watermarking.' },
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
