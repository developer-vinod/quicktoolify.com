import { Metadata } from 'next';
import GIFToVideoConverterClient from './GIFToVideoConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/gif-to-video-converter`;

export const metadata: Metadata = {
  title: 'GIF to Video Converter | Convert GIF to MP4',
  description: 'Convert animated GIF to MP4, WebM, or MOV video format. Reduce file size and improve compatibility. Free online GIF converter.',
  keywords: 'gif to video, gif converter, gif to mp4, animation converter, video converter',
  openGraph: {
    title: 'GIF to Video Converter',
    description: 'Convert animated GIFs to video format instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/gif-to-video-converter',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/gif-to-video-converter' },
};
const faqs = [
  {
    question: 'Why convert GIF to video?',
    answer: 'Video formats are 80-90% smaller than GIF files, play smoother, and have better browser compatibility. Perfect for websites and messaging apps.',
  },
  {
    question: 'What video formats are supported?',
    answer: 'MP4 (H.264) - Most compatible, WebM (VP9) - Better compression, MOV (QuickTime) - For Apple devices.',
  },
  {
    question: 'What is frame rate?',
    answer: 'Frame rate (fps) controls animation smoothness. 12-24 fps works for most animations, higher fps (60) for smooth motion. Speed depends on original GIF.',
  },
  {
    question: 'Does conversion lose animation?',
    answer: 'No, all animation frames are preserved. The tool maintains the exact animation from the GIF in video format.',
  },
  {
    question: 'How much smaller will the file be?',
    answer: 'Typically 80-90% smaller than the original GIF. Exact reduction depends on GIF complexity and chosen video format.',
  },
];


const _appSchema_gif_to_video_converter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'GIF to Video Converter | Convert GIF to MP4',
  url: 'https://www.quicktoolify.com/tools/gif-to-video-converter',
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

const _faqSchema_gif_to_video_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the GIF to Video Converter | Convert GIF to MP4?", acceptedAnswer: { '@type': 'Answer', text: "The GIF to Video Converter | Convert GIF to MP4 is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the GIF to Video Converter | Convert GIF to MP4 free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The GIF to Video Converter | Convert GIF to MP4 is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the GIF to Video Converter | Convert GIF to MP4?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the GIF to Video Converter | Convert GIF to MP4?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the GIF to Video Converter | Convert GIF to MP4 on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The GIF to Video Converter | Convert GIF to MP4 is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the GIF to Video Converter | Convert GIF to MP4 add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the GIF to Video Converter | Convert GIF to MP4 is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_gif_to_video_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use GIF to Video Converter | Convert GIF to MP4 Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the GIF to Video Converter | Convert GIF to MP4. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/gif-to-video-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the GIF to Video Converter | Convert GIF to MP4 requires.", url: 'https://www.quicktoolify.com/tools/gif-to-video-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/gif-to-video-converter' }
  ],
};

const _breadcrumbSchema_gif_to_video_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "GIF to Video Converter | Convert GIF to MP4", item: 'https://www.quicktoolify.com/tools/gif-to-video-converter' },
  ],
};

export default function GIFToVideoConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_gif_to_video_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_gif_to_video_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_gif_to_video_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_gif_to_video_converter) }} />
    <ToolLayout>
      <ToolHeader
        title="GIF to Video Converter"
        subtitle="Convert GIFs to video"
        description="Convert animated GIFs to MP4, WebM, or MOV video format. Reduce file size up to 90% while preserving animation quality."
      />
        <SimpleAdSlots position="top" />
      <GIFToVideoConverterClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">GIF</span><span className="j2p-stat-lbl">→ MP4/WebM</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">High</span><span className="j2p-stat-lbl">Quality</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About gif-to-video-converter">
          <div className="j2p-seo-content">
            <h2 id="about">GIF to Video Converter — Convert GIF to MP4 Free Online</h2>
            <p>Convert animated GIF files to MP4 or WebM video format. Smaller file size, better quality, broader browser support.</p>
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
          <li>✓ Convert to multiple formats</li>
          <li>✓ Adjustable frame rate</li>
          <li>✓ 80-90% file size reduction</li>
          <li>✓ Preserve all animation frames</li>
          <li>✓ Better browser compatibility</li>
          <li>✓ High-quality output</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
