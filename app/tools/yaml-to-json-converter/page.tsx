import { Metadata } from 'next';
import YAMLToJSONConverterClient from './YAMLToJSONConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
export const metadata: Metadata = {
  title: 'YAML to JSON Converter | Convert YAML Online',
  description: 'Convert YAML configuration files to JSON format instantly. Simple, accurate YAML to JSON conversion for developers.',
  keywords: 'YAML to JSON, YAML converter, JSON converter, format conversion',
  openGraph: {
    title: 'YAML to JSON Converter',
    description: 'Convert YAML to JSON format quickly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/yaml-to-json-converter',
  },
  twitter: {
    card: 'summary',
    title: 'YAML to JSON Converter',
    description: 'Transform YAML to JSON instantly',
  },
};

const faqs = [
  {
    question: 'What is YAML format?',
    answer:
      'YAML (YAML Ain\'t Markup Language) is a human-readable data serialization format. It uses indentation and simple syntax, making it popular for configuration files.',
  },
  {
    question: 'Why convert YAML to JSON?',
    answer:
      'JSON is more widely supported in web applications and APIs. Converting YAML to JSON makes data compatible with more tools and platforms.',
  },
  {
    question: 'Does this tool support nested objects?',
    answer:
      'Yes, the converter handles nested YAML structures and converts them to nested JSON objects automatically.',
  },
  {
    question: 'What about YAML arrays?',
    answer:
      'Arrays in YAML using dash notation (- item1, - item2) are correctly converted to JSON arrays.',
  },
  {
    question: 'Can I convert JSON back to YAML?',
    answer:
      'This tool currently converts YAML to JSON. For reverse conversion, use our JSON to YAML converter or other dedicated tools.',
  },
];

export default function YAMLToJSONConverterPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'YAML to JSON Converter',
    description: 'Convert YAML configuration to JSON format',
    url: 'https://www.quicktoolify.com/tools/yaml-to-json-converter',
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
        title="YAML to JSON Converter"
        subtitle="Convert YAML configs to JSON"
        description="Convert YAML configuration syntax into JSON format. Ideal for developers working with APIs, cloud configs, and data transformation."
      />
        <SimpleAdSlots position="top" />

      <YAMLToJSONConverterClient />

      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Supports nested YAML objects</li>
          <li>✓ Handles YAML arrays and lists</li>
          <li>✓ Type conversion (booleans, numbers)</li>
          <li>✓ Real-time conversion preview</li>
          <li>✓ Copy JSON output easily</li>
          <li>✓ No installation required</li>
        </ul>
      </section>

      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
