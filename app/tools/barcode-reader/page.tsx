import ToolLayout from '@/components/ToolLayout';
import BarcodeReaderClient from './barcode-readerClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/barcode-reader`;

export const metadata = {
  title: 'Barcode Reader - Free Online Tool | QuickToolify',
  description: 'Scan and decode various barcode formats.',
  keywords: 'barcode reader',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/barcode-reader' },
};

const _appSchema_barcode_reader = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Barcode Reader',
  url: 'https://www.quicktoolify.com/tools/barcode-reader',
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

const _faqSchema_barcode_reader = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Barcode Reader?", acceptedAnswer: { '@type': 'Answer', text: "The Barcode Reader is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Barcode Reader free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Barcode Reader is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Barcode Reader?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Barcode Reader?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Barcode Reader on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Barcode Reader is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Barcode Reader add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Barcode Reader is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_barcode_reader = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Barcode Reader Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Barcode Reader. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/barcode-reader' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Barcode Reader requires.", url: 'https://www.quicktoolify.com/tools/barcode-reader' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/barcode-reader' }
  ],
};

const _breadcrumbSchema_barcode_reader = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Barcode Reader", item: 'https://www.quicktoolify.com/tools/barcode-reader' },
  ],
};

export default function BarcodeReaderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_barcode_reader) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_barcode_reader) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_barcode_reader) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_barcode_reader) }} />
    <ToolLayout>
      <BarcodeReaderClient />
    </ToolLayout>
    </>

  );
}
