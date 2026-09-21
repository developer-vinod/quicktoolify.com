import ToolLayout from '@/components/ToolLayout';
import JsonPathExtractorClient from './json-path-extractorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/json-path-extractor`;

export const metadata = {
  title: 'JSON Path Extractor - Free Online Tool | QuickToolify',
  description: 'Extract values from JSON using JSONPath.',
  keywords: 'json path extractor',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/json-path-extractor' },
};

const _appSchema_json_path_extractor = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'JSON Path Extractor',
  url: 'https://www.quicktoolify.com/tools/json-path-extractor',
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

const _faqSchema_json_path_extractor = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the JSON Path Extractor?", acceptedAnswer: { '@type': 'Answer', text: "The JSON Path Extractor is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the JSON Path Extractor free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The JSON Path Extractor is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the JSON Path Extractor?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the JSON Path Extractor?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the JSON Path Extractor on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The JSON Path Extractor is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the JSON Path Extractor add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the JSON Path Extractor is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_json_path_extractor = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use JSON Path Extractor Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the JSON Path Extractor. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/json-path-extractor' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the JSON Path Extractor requires.", url: 'https://www.quicktoolify.com/tools/json-path-extractor' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/json-path-extractor' }
  ],
};

const _breadcrumbSchema_json_path_extractor = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "JSON Path Extractor", item: 'https://www.quicktoolify.com/tools/json-path-extractor' },
  ],
};

export default function JsonPathExtractorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_json_path_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_json_path_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_json_path_extractor) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_json_path_extractor) }} />
    <ToolLayout>
      <JsonPathExtractorClient />
    </ToolLayout>
    </>

  );
}
