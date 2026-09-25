import { Metadata } from 'next';
import RomanNumeralConverterClient from './RomanNumeralConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/roman-numeral-converter`;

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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/roman-numeral-converter' },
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


const _howToSchema_roman_numeral_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Roman Numeral Converter | Convert to Arabic Numbers Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Roman Numeral Converter | Convert to Arabic Numbers. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/roman-numeral-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Roman Numeral Converter | Convert to Arabic Numbers requires.", url: 'https://www.quicktoolify.com/tools/roman-numeral-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/roman-numeral-converter' }
  ],
};

const _breadcrumbSchema_roman_numeral_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Roman Numeral Converter | Convert to Arabic Numbers", item: 'https://www.quicktoolify.com/tools/roman-numeral-converter' },
  ],
};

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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_roman_numeral_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_roman_numeral_converter) }} />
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

        <section className="j2p-seo-section" aria-label="About roman-numeral-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Roman Numeral Converter — Free Online Tool</h2>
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
          <li>✓ Bidirectional conversion (Roman ↔ Arabic)</li>
          <li>✓ Supports numbers 1-3999</li>
          <li>✓ Instant conversion on input</li>
          <li>✓ Copy results to clipboard</li>
          <li>✓ Shows Roman numeral legend</li>
          <li>✓ Real-time validation</li>
        </ul>
      </section>

      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
