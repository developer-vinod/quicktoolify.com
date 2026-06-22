import { Metadata } from 'next';
import TemperatureConverterClient from './TemperatureConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
export const metadata: Metadata = {
  title: 'Temperature Converter | Celsius Fahrenheit Kelvin',
  description: 'Convert between Celsius, Fahrenheit, and Kelvin instantly. Simple temperature conversion tool for scientists, students, and everyone.',
  keywords: 'temperature converter, Celsius to Fahrenheit, Fahrenheit to Celsius, Kelvin converter',
  openGraph: {
    title: 'Temperature Converter',
    description: 'Convert Celsius, Fahrenheit, and Kelvin temperatures',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/temperature-converter',
  },
  twitter: {
    card: 'summary',
    title: 'Temperature Converter',
    description: 'Instant temperature conversion tool',
  },
};

const faqs = [
  {
    question: 'What is Celsius scale?',
    answer:
      'Celsius (°C) is the metric temperature scale where water freezes at 0°C and boils at 100°C. It\'s the standard in most countries worldwide.',
  },
  {
    question: 'What is Fahrenheit scale?',
    answer:
      'Fahrenheit (°F) is primarily used in the United States. Water freezes at 32°F and boils at 212°F. The scale was developed by Daniel Gabriel Fahrenheit.',
  },
  {
    question: 'What is Kelvin scale?',
    answer:
      'Kelvin (K) is the absolute temperature scale used in science. It starts at absolute zero (0K = -273.15°C). Water freezes at 273.15K.',
  },
  {
    question: 'How accurate are the conversions?',
    answer:
      'Our conversions are mathematically precise to 2 decimal places, which is accurate enough for most practical uses.',
  },
  {
    question: 'What is absolute zero?',
    answer:
      'Absolute zero (0K or -273.15°C) is the lowest possible temperature in the universe where all molecular motion ceases. No temperature can go lower.',
  },
];

export default function TemperatureConverterPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Temperature Converter',
    description: 'Convert between Celsius, Fahrenheit, and Kelvin',
    url: 'https://www.quicktoolify.com/tools/temperature-converter',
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
        title="Temperature Converter"
        subtitle="Celsius, Fahrenheit & Kelvin"
        description="Convert between Celsius (°C), Fahrenheit (°F), and Kelvin (K) instantly. Essential for scientists, students, travelers, and weather enthusiasts."
      />
        <SimpleAdSlots position="top" />

      <TemperatureConverterClient />

      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Live conversion between three temperature scales</li>
          <li>✓ Instant results as you type</li>
          <li>✓ Supports decimal values</li>
          <li>✓ Shows reference temperature points</li>
          <li>✓ Displays conversion formulas</li>
          <li>✓ User-friendly interface</li>
        </ul>
      </section>

      <FAQ faqs={faqs} />
    </ToolLayout>
  );
}
