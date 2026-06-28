import { Metadata } from 'next';
import CSVToJSONConverterClient from './CSVToJSONConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 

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
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'CSV to JSON Converter - Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSV to JSON Converter - Free Online | QuickToolify',
    description: '✅ Convert CSV to JSON quickly and easily. Free, no signup.',
    images: ['https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png'],
  },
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
    </ToolLayout>
  );
}
