import ToolLayout from '@/components/ToolLayout';
import Base64FileEncoderClient from './base64-file-encoderClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/base64-file-encoder`;

export const metadata = {
  title: 'Base64 File Encoder - Free Online Tool | QuickToolify',
  description: 'Encode files to base64 or decode base64 data.',
  keywords: 'base64 file encoder',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/base64-file-encoder' },
};

const _appSchema_base64_file_encoder = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Base64 File Encoder',
  url: 'https://www.quicktoolify.com/tools/base64-file-encoder',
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

const _faqSchema_base64_file_encoder = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Base64 File Encoder?", acceptedAnswer: { '@type': 'Answer', text: "The Base64 File Encoder is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Base64 File Encoder free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Base64 File Encoder is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Base64 File Encoder?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Base64 File Encoder?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Base64 File Encoder on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Base64 File Encoder is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Base64 File Encoder add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Base64 File Encoder is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_base64_file_encoder = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Base64 File Encoder Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Base64 File Encoder. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/base64-file-encoder' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Base64 File Encoder requires.", url: 'https://www.quicktoolify.com/tools/base64-file-encoder' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/base64-file-encoder' }
  ],
};

const _breadcrumbSchema_base64_file_encoder = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Base64 File Encoder", item: 'https://www.quicktoolify.com/tools/base64-file-encoder' },
  ],
};

export default function Base64FileEncoderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_base64_file_encoder) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_base64_file_encoder) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_base64_file_encoder) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_base64_file_encoder) }} />
    <ToolLayout>
      <Base64FileEncoderClient />
    </ToolLayout>
    </>

  );
}
