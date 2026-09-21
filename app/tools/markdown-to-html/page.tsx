import ToolLayout from '@/components/ToolLayout';
import MarkdownToHtmlClient from './markdown-to-htmlClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/markdown-to-html`;

export const metadata = {
  title: 'Markdown to HTML - Free Online Tool | QuickToolify',
  description: 'Convert markdown to HTML code instantly. Perfect for documentation.',
  keywords: 'markdown to html',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/markdown-to-html' },
};

const _appSchema_markdown_to_html = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Markdown to HTML',
  url: 'https://www.quicktoolify.com/tools/markdown-to-html',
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

const _faqSchema_markdown_to_html = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Markdown to HTML?", acceptedAnswer: { '@type': 'Answer', text: "The Markdown to HTML is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Markdown to HTML free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Markdown to HTML is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Markdown to HTML?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Markdown to HTML?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Markdown to HTML on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Markdown to HTML is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Markdown to HTML add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Markdown to HTML is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_markdown_to_html = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Markdown to HTML Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Markdown to HTML. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/markdown-to-html' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Markdown to HTML requires.", url: 'https://www.quicktoolify.com/tools/markdown-to-html' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/markdown-to-html' }
  ],
};

const _breadcrumbSchema_markdown_to_html = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Markdown to HTML", item: 'https://www.quicktoolify.com/tools/markdown-to-html' },
  ],
};

export default function MarkdownToHtmlPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_markdown_to_html) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_markdown_to_html) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_markdown_to_html) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_markdown_to_html) }} />
    <ToolLayout>
      <MarkdownToHtmlClient />
    </ToolLayout>
    </>

  );
}
