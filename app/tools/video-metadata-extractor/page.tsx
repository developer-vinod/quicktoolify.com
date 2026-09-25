import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import VideoMetadataExtractorClient from './video-metadata-extractorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds';

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/video-metadata-extractor`;

export const metadata = {
  title: 'Video Metadata Extractor - Free Online Tool | QuickToolify',
  description: 'Extract video properties, duration, codec info.',
  keywords: 'video metadata extractor',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/video-metadata-extractor' },
};

const _appSchema_video_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Video Metadata Extractor',
  url: 'https://www.quicktoolify.com/tools/video-metadata-extractor',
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

const _faqSchema_video_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Video Metadata Extractor?", acceptedAnswer: { '@type': 'Answer', text: "The Video Metadata Extractor is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Video Metadata Extractor free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Video Metadata Extractor is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Video Metadata Extractor?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Video Metadata Extractor?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Video Metadata Extractor on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Video Metadata Extractor is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Video Metadata Extractor add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Video Metadata Extractor is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_video_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video Metadata Extractor Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video Metadata Extractor. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-metadata-extractor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video Metadata Extractor requires.", url: 'https://www.quicktoolify.com/tools/video-metadata-extractor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-metadata-extractor' }
  ],
};

const _breadcrumbSchema_video_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Video Metadata Extractor", item: 'https://www.quicktoolify.com/tools/video-metadata-extractor' },
  ],
};

export default function VideoMetadataExtractorPage() {
  return (
        <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_video_metadata_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_video_metadata_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_video_metadata_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_video_metadata_extractor) }} />
      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          title="Video Metadata Extractor"
          subtitle="Free Online Tool — Instant Results"
          description="Use Video Metadata Extractor free online. No signup, no watermark, 100% free forever. Works on all devices."
          rating={4.8} reviews="8K+ Reviews"
          category="Video Tools" categorySlug="video-tools" slug="video-metadata-extractor"
          iconBg="#fce7f3" iconColor="#db2777"
        />
        <SimpleAdSlots position="top" />
        <VideoMetadataExtractorClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">Forever</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup Needed</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Private</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <HowItWorks
          title="How to Use Video Metadata Extractor in 3 Steps"
          subtitle="Instant — free, no signup"
          steps={[
            { number: '1', title: 'Open the Tool', description: 'No installation needed. Works directly in your browser on any device.' },
            { number: '2', title: 'Input Your Data', description: 'Upload your file or paste your text, URL or code as required.' },
            { number: '3', title: 'Get Results', description: 'Results generated instantly. Copy or download your output free.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify " />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Tools"
          tools={[
            { name: 'Image Compressor', description: 'Compress images up to 90% free', slug: 'image-compressor' },
            { name: 'PDF Compressor', description: 'Reduce PDF file size free', slug: 'pdf-compressor' },
            { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' },
            { name: 'Word Counter', description: 'Count words and characters', slug: 'word-counter' },
            { name: 'Age Calculator', description: 'Calculate exact age online', slug: 'age-calculator' },
            { name: 'Password Generator', description: 'Generate strong passwords', slug: 'password-generator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Image, PDF, SEO, developer tools and more — 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  );
}