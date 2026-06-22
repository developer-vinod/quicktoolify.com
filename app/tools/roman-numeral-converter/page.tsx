import { Metadata } from 'next';
import RomanNumeralConverterClient from './RomanNumeralConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
export const metadata: Metadata = {
  title: 'Roman Numeral Converter | Convert to Arabic Numbers',
  description: 'Convert between Roman numerals and Arabic numbers instantly. Perfect for historical dates, outlines, and more.',
  keywords: 'Roman numeral converter, Roman to Arabic, Arabic to Roman, numeral conversion',
  openGraph: {
    title: 'Roman Numeral Converter',
    description: 'Convert Roman numerals to Arabic numbers and vice versa',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/roman-numeral-converter',
  },
  twitter: {
    card: 'summary',
    title: 'Roman Numeral Converter',
    description: 'Convert Roman numerals to Arabic numbers',
  },
};

const faqs = [
  {
    question: 'What are Roman numerals?',
    answer:
      'Roman numerals are a historical number system using letters I, V, X, L, C, D, and M to represent values. They were used in ancient Rome and are still used today in certain contexts like clocks and book chapters.',
  },
  {
    question: 'What is the range of conversion?',
    answer:
      'This converter handles Roman numerals from I (1) to MMMCMXCIX (3999). This is the standard range for the traditional Roman numeral system.',
  },
  {
    question: 'How does the conversion work?',
    answer:
      'The tool recognizes Roman numeral patterns and their place values. For example, IV = 4 (5-1), IX = 9 (10-1). Larger values like MM = 2000.',
  },
  {
    question: 'Where are Roman numerals used today?',
    answer:
      'Roman numerals appear in clock faces, book chapters, movie release years, copyright dates, and formal outlines. They\'re still popular in typography and academic writing.',
  },
  {
    question: 'Can I convert numbers larger than 3999?',
    answer:
      'The standard system supports up to 3999. For larger numbers, historical systems used vinculum (overline) notation, which this tool doesn\'t support.',
  },
];

export default function RomanNumeralConverterPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Roman Numeral Converter',
    description: 'Convert between Roman numerals and Arabic numbers',
    url: 'https://www.quicktoolify.com/tools/roman-numeral-converter',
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
        title="Roman Numeral Converter"
        subtitle="Roman ↔ Arabic numbers"
        description="Easily convert between Roman numerals and Arabic numbers (1-3999). Perfect for historical dates, book chapters, and academic writing."
      />
        <SimpleAdSlots position="top" />

      <RomanNumeralConverterClient />

      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Bidirectional conversion (Roman ↔ Arabic)</li>
          <li>✓ Supports numbers 1-3999</li>
          <li>✓ Instant conversion on input</li>
          <li>✓ Copy results to clipboard</li>
          <li>✓ Shows Roman numeral legend</li>
          <li>✓ Real-time validation</li>
        </ul>
      </section>

      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
