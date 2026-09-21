import ToolLayout from '@/components/ToolLayout';
import XmlToJsonClient from './xml-to-jsonClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/xml-to-json`;

export const metadata = {
  title: 'XML to JSON Converter - Free Online Tool | QuickToolify',
  description: 'Convert XML data to JSON format.',
  keywords: 'xml to json',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/xml-to-json' },
};

const _appSchema_xml_to_json = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'XML to JSON Converter',
  url: 'https://www.quicktoolify.com/tools/xml-to-json',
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

const _faqSchema_xml_to_json = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the XML to JSON Converter?", acceptedAnswer: { '@type': 'Answer', text: "The XML to JSON Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the XML to JSON Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The XML to JSON Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the XML to JSON Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the XML to JSON Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the XML to JSON Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The XML to JSON Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the XML to JSON Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the XML to JSON Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_xml_to_json = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use XML to JSON Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the XML to JSON Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/xml-to-json' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the XML to JSON Converter requires.", url: 'https://www.quicktoolify.com/tools/xml-to-json' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/xml-to-json' }
  ],
};

const _breadcrumbSchema_xml_to_json = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "XML to JSON Converter", item: 'https://www.quicktoolify.com/tools/xml-to-json' },
  ],
};

export default function XmlToJsonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_xml_to_json) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_xml_to_json) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_xml_to_json) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_xml_to_json) }} />
    <ToolLayout>
      <XmlToJsonClient />
    </ToolLayout>
    </>

  );
}
