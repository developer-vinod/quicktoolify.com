import { Metadata } from 'next';
import CSVToJSONConverterClient from './CSVToJSONConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/csv-to-json-converter`;

export const metadata: Metadata = {
  title: 'CSV to JSON Converter - Convert CSV Data Online Free | QuickToolify',
  description: '✅ CSV to JSON Converter Free Online: Convert CSV spreadsheet data to JSON format instantly. Support for headers, custom delimiters, and more. Free online CSV to JSON tool. No signup, 100% free.',
  keywords: [
    'CSV to JSON',
    'convert CSV to JSON',
    'CSV to JSON converter',
    'free CSV to JSON',
    'quicktoolify csv to json'
  ].join(', '),
  openGraph: {
    title: 'CSV to JSON Converter - Free Online | QuickToolify',
    description: '✅ Convert your CSV data to JSON format instantly. Free, no signup.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/csv-to-json-converter',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=CSV%20to%20JSON%20Converter&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'CSV to JSON Converter — Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSV to JSON Converter - Free Online | QuickToolify',
    description: '✅ Convert CSV to JSON quickly and easily. Free, no signup.',
    images: ['https://www.quicktoolify.com/api/og?title=CSV%20to%20JSON%20Converter&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F'],
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/csv-to-json-converter' },
};
const faqs = [
  {
    question: 'What is CSV format?',
    answer:
      'CSV (Comma-Separated Values) is a plain text format for tabular data. Each line represents a row, and values are separated by commas. It\'s widely used for spreadsheets and data exchange.',
  },
  {
    question: 'What is JSON format?',
    answer:
      'JSON (JavaScript Object Notation) is a lightweight data format using key-value pairs enclosed in curly braces. It\'s ideal for APIs, web applications, and data storage.',
  },
  {
    question: 'Can I handle headers automatically?',
    answer:
      'Yes! Check the "First row is header" option to use the first row as column names in the JSON output.',
  },
  {
    question: 'Is there a file size limit?',
    answer:
      'Our CSV to JSON converter works for reasonable file sizes. For very large CSVs (>10MB), consider using a desktop application.',
  },
  {
    question: 'What about special characters in CSV?',
    answer:
      'Our parser handles quoted fields with special characters. Values containing commas should be wrapped in double quotes.',
  },
];


const _howToSchema_csv_to_json_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use CSV to JSON Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the CSV to JSON Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/csv-to-json-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the CSV to JSON Converter requires.", url: 'https://www.quicktoolify.com/tools/csv-to-json-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/csv-to-json-converter' }
  ],
};

const _breadcrumbSchema_csv_to_json_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "CSV to JSON Converter", item: 'https://www.quicktoolify.com/tools/csv-to-json-converter' },
  ],
};

export default function CSVToJSONConverterPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'CSV to JSON Converter',
    description: 'Convert CSV data to JSON format online',
    url: 'https://www.quicktoolify.com/tools/csv-to-json-converter',
    applicationCategory: 'Utility',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_csv_to_json_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_csv_to_json_converter) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ToolHeader
        title="CSV to JSON Converter"
        subtitle="Convert CSV data to JSON format"
        description="Instantly convert CSV (Comma-Separated Values) data into JSON format. Perfect for data transformation, API workflows, and more."
      />
        <SimpleAdSlots position="top" />

      <CSVToJSONConverterClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About csv-to-json-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Csv To Json Converter — Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Auto-detect headers from first row</li>
          <li>✓ Supports complex CSV with quoted fields</li>
          <li>✓ Real-time preview and conversion</li>
          <li>✓ Copy JSON to clipboard instantly</li>
          <li>✓ Handles special characters</li>
          <li>✓ No file upload required</li>
        </ul>
      </section>

      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
