import { Metadata } from 'next';
import TemperatureConverterClient from './TemperatureConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 
const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/temperature-converter`;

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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/temperature-converter' },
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


const _howToSchema_temperature_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Temperature Converter | Celsius Fahrenheit Kelvin Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Temperature Converter | Celsius Fahrenheit Kelvin. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/temperature-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Temperature Converter | Celsius Fahrenheit Kelvin requires.", url: 'https://www.quicktoolify.com/tools/temperature-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/temperature-converter' }
  ],
};

const _breadcrumbSchema_temperature_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Temperature Converter | Celsius Fahrenheit Kelvin", item: 'https://www.quicktoolify.com/tools/temperature-converter' },
  ],
};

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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_temperature_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_temperature_converter) }} />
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


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">°C/°F/K</span><span className="j2p-stat-lbl">°C/°F/K</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All</span><span className="j2p-stat-lbl">3 Scales</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About temperature-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Temperature Converter — Convert Celsius Fahrenheit Kelvin Free Online</h2>
            <p>Convert between Celsius, Fahrenheit and Kelvin temperature scales. Instant conversion with formula shown.</p>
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
          <li>✓ Live conversion between three temperature scales</li>
          <li>✓ Instant results as you type</li>
          <li>✓ Supports decimal values</li>
          <li>✓ Shows reference temperature points</li>
          <li>✓ Displays conversion formulas</li>
          <li>✓ User-friendly interface</li>
        </ul>
      </section>

      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
