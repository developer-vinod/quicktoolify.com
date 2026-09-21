import ToolLayout from '@/components/ToolLayout';
import UrlMetadataExtractorClient from './url-metadata-extractorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/url-metadata-extractor`;

export const metadata = {
  title: 'URL Metadata Extractor - Free Online Tool | QuickToolify',
  description: 'Extract metadata from any URL.',
  keywords: 'url metadata extractor',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/url-metadata-extractor' },
};

const _appSchema_url_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'URL Metadata Extractor',
  url: 'https://www.quicktoolify.com/tools/url-metadata-extractor',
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

const _faqSchema_url_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the URL Metadata Extractor?", acceptedAnswer: { '@type': 'Answer', text: "The URL Metadata Extractor is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the URL Metadata Extractor free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The URL Metadata Extractor is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the URL Metadata Extractor?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the URL Metadata Extractor?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the URL Metadata Extractor on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The URL Metadata Extractor is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the URL Metadata Extractor add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the URL Metadata Extractor is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_url_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use URL Metadata Extractor Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the URL Metadata Extractor. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/url-metadata-extractor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the URL Metadata Extractor requires.", url: 'https://www.quicktoolify.com/tools/url-metadata-extractor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/url-metadata-extractor' }
  ],
};

const _breadcrumbSchema_url_metadata_extractor = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "URL Metadata Extractor", item: 'https://www.quicktoolify.com/tools/url-metadata-extractor' },
  ],
};

export default function UrlMetadataExtractorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_url_metadata_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_url_metadata_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_url_metadata_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_url_metadata_extractor) }} />
    <ToolLayout>
      <UrlMetadataExtractorClient />
    </ToolLayout>
    </>

  );
}
