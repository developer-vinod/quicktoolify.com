import { Metadata } from 'next';
import VideoDurationReducerClient from './VideoDurationReducerClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/video-duration-reducer`;

export const metadata: Metadata = {
  title: 'Video Duration Reducer | Compress Video Length',
  description: 'Reduce video duration and compress video length. Trim, speed up, or skip frames. Free online video compression tool.',
  keywords: 'video duration reducer, compress video, reduce video length, video trimmer, video compressor',
  openGraph: {
    title: 'Video Duration Reducer',
    description: 'Reduce video length and compress videos instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/video-duration-reducer',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/video-duration-reducer' },
};
const faqs = [
  {
    question: 'How does duration reduction work?',
    answer: 'The tool can trim unnecessary parts, speed up playback, or skip frames to reduce total video length while maintaining quality.',
  },
  {
    question: 'Does speeding up affect audio?',
    answer: 'When using speed-up method, audio pitch is maintained so it sounds natural. Audio speed increases proportionally with video speed.',
  },
  {
    question: 'What reduction percentages are available?',
    answer: 'You can reduce video length by 10% to 90%. Simply set your desired reduction percentage and the tool calculates the new duration.',
  },
  {
    question: 'Can I reduce video while maintaining quality?',
    answer: 'Yes, trimming method preserves quality by removing unnecessary parts. Speed-up method has minimal quality impact.',
  },
  {
    question: 'What about file size?',
    answer: 'Reducing duration usually results in smaller file size, which is helpful for storage and sharing.',
  },
];


const _appSchema_video_duration_reducer = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Video Duration Reducer | Compress Video Length',
  url: 'https://www.quicktoolify.com/tools/video-duration-reducer',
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

const _faqSchema_video_duration_reducer = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Video Duration Reducer | Compress Video Length?", acceptedAnswer: { '@type': 'Answer', text: "The Video Duration Reducer | Compress Video Length is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Video Duration Reducer | Compress Video Length free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Video Duration Reducer | Compress Video Length is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Video Duration Reducer | Compress Video Length?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Video Duration Reducer | Compress Video Length?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Video Duration Reducer | Compress Video Length on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Video Duration Reducer | Compress Video Length is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Video Duration Reducer | Compress Video Length add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Video Duration Reducer | Compress Video Length is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_video_duration_reducer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video Duration Reducer | Compress Video Length Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video Duration Reducer | Compress Video Length. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-duration-reducer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video Duration Reducer | Compress Video Length requires.", url: 'https://www.quicktoolify.com/tools/video-duration-reducer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-duration-reducer' }
  ],
};

const _breadcrumbSchema_video_duration_reducer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Video Duration Reducer | Compress Video Length", item: 'https://www.quicktoolify.com/tools/video-duration-reducer' },
  ],
};

export default function VideoDurationReducerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_video_duration_reducer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_video_duration_reducer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_video_duration_reducer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_video_duration_reducer) }} />
    <ToolLayout>
      <ToolHeader
        title="Video Duration Reducer"
        subtitle="Reduce video length quickly"
        description="Reduce video length and compress video duration. Trim, speed up, or skip frames. Perfect for creating highlights and shorts."
      />
        <SimpleAdSlots position="top" />
      <VideoDurationReducerClient />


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

        <section className="j2p-seo-section" aria-label="About video-duration-reducer">
          <div className="j2p-seo-content">
            <h2 id="about">Video Duration Reducer — Free Online Tool</h2>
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
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Adjustable reduction percentage</li>
          <li>✓ Multiple compression methods</li>
          <li>✓ Maintains video quality</li>
          <li>✓ Real-time duration preview</li>
          <li>✓ Trim or speed-up options</li>
          <li>✓ Smaller file size output</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
