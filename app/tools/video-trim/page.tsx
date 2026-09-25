import { Metadata } from 'next';
import VideoTrimClient from './VideoTrimClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/video-trim`;

export const metadata: Metadata = {
  title: 'Video Trim Tool | Cut & Trim Videos Online Free',
  description: 'Trim and cut videos online for free. Precise video trimming with start and end time controls. Fast and easy video trimmer tool.',
  keywords: 'video trim, cut video, trim video online, video editor, video trimmer',
  openGraph: {
    title: 'Video Trim Tool',
    description: 'Trim and cut your videos instantly with precise controls',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/video-trimmer',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/video-trimmer' },
};
const faqs = [
  {
    question: 'How do I trim a video?',
    answer: 'Upload your video, set the start and end times in seconds, and click Trim Video. The tool will create a trimmed version.',
  },
  {
    question: 'Can I trim videos with precision?',
    answer: 'Yes, you can set start and end times with 0.1 second precision for exact trimming.',
  },
  {
    question: 'What video formats are supported?',
    answer: 'Most common video formats are supported including MP4, WebM, MOV, AVI, and MKV.',
  },
  {
    question: 'Does trimming affect video quality?',
    answer: 'No, trimming only cuts the video at specified points. The quality remains the same.',
  },
  {
    question: 'What is the maximum video duration?',
    answer: 'You can trim videos of any length, limited only by your file size and browser capabilities.',
  },
];


const _appSchema_video_trim = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Video Trim Tool',
  url: 'https://www.quicktoolify.com/tools/video-trimmer',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_video_trim = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Video Trim Tool?", acceptedAnswer: { '@type': 'Answer', text: "The Video Trim Tool is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Video Trim Tool free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Video Trim Tool is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Video Trim Tool?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Video Trim Tool?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Video Trim Tool on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Video Trim Tool is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Video Trim Tool add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Video Trim Tool is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_video_trim = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video Trim Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video Trim Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-trimmer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video Trim Tool requires.", url: 'https://www.quicktoolify.com/tools/video-trimmer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-trimmer' }
  ],
};

const _breadcrumbSchema_video_trim = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Video Tools", item: 'https://www.quicktoolify.com/category/video-tools' },
    { '@type': 'ListItem', position: 3, name: "Video Trim Tool", item: 'https://www.quicktoolify.com/tools/video-trimmer' },
  ],
};

export default function VideoTrimPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_video_trim) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_video_trim) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_video_trim) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_video_trim) }} />
    <ToolLayout>
      <ToolHeader
        title="Video Trim Tool"
        subtitle="Cut and trim your videos precisely"
        description="Trim videos online with precise start and end time controls. Perfect for editing clips, removing unwanted sections, and creating highlights."
        category="Video Tools"
        categorySlug="video-tools"
      />
        <SimpleAdSlots position="top" />
      <VideoTrimClient />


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

        <section className="j2p-seo-section" aria-label="About video-trim">
          <div className="j2p-seo-content">
            <h2 id="about">Video Trim — Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      <FAQ faqList={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
