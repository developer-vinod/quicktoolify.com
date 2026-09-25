import { Metadata } from 'next';
import HexToDecimalConverterClient from './HexToDecimalConverterClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
 

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/hex-to-decimal-converter`;

export const metadata: Metadata = {
  title: 'Hex to Decimal Converter | Hexadecimal Conversion Tool',
  description: 'Convert hexadecimal numbers to decimal format instantly. Fast, simple, and accurate hex to decimal conversion online.',
  keywords: 'hex to decimal, hexadecimal converter, number conversion, hex converter',
  openGraph: {
    title: 'Hex to Decimal Converter',
    description: 'Convert hex numbers to decimal quickly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/hex-to-decimal-converter',
  },
  twitter: {
    card: 'summary',
    title: 'Hex to Decimal Converter',
    description: 'Instant hexadecimal to decimal conversion',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/hex-to-decimal-converter' },
};
const faqs = [
  {
    question: 'What is hexadecimal format?',
    answer:
      'Hexadecimal (hex) is a base-16 number system using digits 0-9 and letters A-F. It\'s commonly used in computing, web colors, and memory addresses.',
  },
  {
    question: 'What is decimal format?',
    answer:
      'Decimal (base-10) is our standard number system using digits 0-9. Most everyday counting and calculations use the decimal system.',
  },
  {
    question: 'How do I convert hex to decimal?',
    answer:
      'Each digit in a hex number has a place value that\'s a power of 16. Multiply each digit by its place value and sum them up. For example: FF = (15 × 16) + 15 = 255.',
  },
  {
    question: 'What is the range of values?',
    answer:
      'Hexadecimal numbers can represent any positive integer. A 2-digit hex number (00-FF) ranges from 0-255 in decimal.',
  },
  {
    question: 'Can I convert decimal to hex?',
    answer:
      'Yes! Click the "Decimal → Hex" button to perform the reverse conversion.',
  },
];


const _howToSchema_hex_to_decimal_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Hex to Decimal Converter | Hexadecimal Conversion Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Hex to Decimal Converter | Hexadecimal Conversion Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/hex-to-decimal-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Hex to Decimal Converter | Hexadecimal Conversion Tool requires.", url: 'https://www.quicktoolify.com/tools/hex-to-decimal-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/hex-to-decimal-converter' }
  ],
};

const _breadcrumbSchema_hex_to_decimal_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Hex to Decimal Converter | Hexadecimal Conversion Tool", item: 'https://www.quicktoolify.com/tools/hex-to-decimal-converter' },
  ],
};

export default function HexToDecimalConverterPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Hex to Decimal Converter',
    description: 'Convert hexadecimal numbers to decimal format',
    url: 'https://www.quicktoolify.com/tools/hex-to-decimal-converter',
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_hex_to_decimal_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_hex_to_decimal_converter) }} />
    <ToolLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <ToolHeader
        title="Hex to Decimal Converter"
        subtitle="Hexadecimal ↔ Decimal conversion"
        description="Convert hexadecimal (base-16) numbers to decimal (base-10) format. Essential for programmers, web developers, and tech professionals."
      />
        <SimpleAdSlots position="top" />

      <HexToDecimalConverterClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">HEX</span><span className="j2p-stat-lbl">↔ Decimal</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Binary</span><span className="j2p-stat-lbl">Too</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About hex-to-decimal-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Hex to Decimal Converter — Convert HEX to Decimal Free Online</h2>
            <p>Convert hexadecimal to decimal, binary and octal. Essential for programming, computer science and digital electronics.</p>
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
          <li>✓ Instant hex to decimal conversion</li>
          <li>✓ Bidirectional conversion (decimal to hex)</li>
          <li>✓ Supports uppercase and lowercase</li>
          <li>✓ Copy results to clipboard</li>
          <li>✓ Shows conversion examples</li>
          <li>✓ No limits on number size</li>
        </ul>
      </section>

      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
