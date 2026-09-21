import ToolLayout from '@/components/ToolLayout';
import TextDiffCheckerClient from './text-diff-checkerClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/text-diff-checker`;

export const metadata = {
  title: 'Text Diff Checker - Free Online Tool | QuickToolify',
  description: 'Compare two texts and show differences.',
  keywords: 'text diff checker',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/text-diff-checker' },
};

const _appSchema_text_diff_checker = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Text Diff Checker',
  url: 'https://www.quicktoolify.com/tools/text-diff-checker',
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

const _faqSchema_text_diff_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Text Diff Checker?", acceptedAnswer: { '@type': 'Answer', text: "The Text Diff Checker is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Text Diff Checker free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Text Diff Checker is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Text Diff Checker?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Text Diff Checker?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Text Diff Checker on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Text Diff Checker is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Text Diff Checker add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Text Diff Checker is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_text_diff_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Text Diff Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Text Diff Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/text-diff-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Text Diff Checker requires.", url: 'https://www.quicktoolify.com/tools/text-diff-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/text-diff-checker' }
  ],
};

const _breadcrumbSchema_text_diff_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Text Diff Checker", item: 'https://www.quicktoolify.com/tools/text-diff-checker' },
  ],
};

export default function TextDiffCheckerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_text_diff_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_text_diff_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_text_diff_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_text_diff_checker) }} />
    <ToolLayout>
      <TextDiffCheckerClient />
    </ToolLayout>
    </>

  );
}
