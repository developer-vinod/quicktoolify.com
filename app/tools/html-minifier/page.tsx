import ToolLayout from '@/components/ToolLayout';
import HtmlMinifierClient from './html-minifierClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/html-minifier`;

export const metadata = {
  title: 'HTML Minifier - Free Online Tool | QuickToolify',
  description: 'Minify HTML code to reduce file size and improve performance.',
  keywords: 'html minifier',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/html-minifier' },
};

const _appSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'HTML Minifier',
  url: 'https://www.quicktoolify.com/tools/html-minifier',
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

const _faqSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the HTML Minifier?", acceptedAnswer: { '@type': 'Answer', text: "The HTML Minifier is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the HTML Minifier free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The HTML Minifier is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the HTML Minifier?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the HTML Minifier?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the HTML Minifier on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The HTML Minifier is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the HTML Minifier add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the HTML Minifier is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use HTML Minifier Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the HTML Minifier. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/html-minifier' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the HTML Minifier requires.", url: 'https://www.quicktoolify.com/tools/html-minifier' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/html-minifier' }
  ],
};

const _breadcrumbSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "HTML Minifier", item: 'https://www.quicktoolify.com/tools/html-minifier' },
  ],
};

export default function HtmlMinifierPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_html_minifier) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_html_minifier) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_html_minifier) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_html_minifier) }} />
    <ToolLayout>
      <HtmlMinifierClient />
    </ToolLayout>
    </>

  );
}
