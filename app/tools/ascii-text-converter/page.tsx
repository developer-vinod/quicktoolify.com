import ToolLayout from '@/components/ToolLayout';
import AsciiTextConverterClient from './ascii-text-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/ascii-text-converter`;

export const metadata = {
  title: 'ASCII Text Converter - Free Online Tool | QuickToolify',
  description: 'Convert text to ASCII art and codes.',
  keywords: 'ascii text converter',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
};

const _appSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ASCII Text Converter',
  url: 'https://www.quicktoolify.com/tools/ascii-text-converter',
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

const _faqSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the ASCII Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "The ASCII Text Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the ASCII Text Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The ASCII Text Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the ASCII Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the ASCII Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the ASCII Text Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The ASCII Text Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the ASCII Text Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the ASCII Text Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use ASCII Text Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the ASCII Text Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the ASCII Text Converter requires.", url: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ascii-text-converter' }
  ],
};

const _breadcrumbSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "ASCII Text Converter", item: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
  ],
};

export default function AsciiTextConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_ascii_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_ascii_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_ascii_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_ascii_text_converter) }} />
    <ToolLayout>
      <AsciiTextConverterClient />
    </ToolLayout>
    </>

  );
}
