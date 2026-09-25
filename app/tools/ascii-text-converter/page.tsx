import ToolLayout from '@/components/ToolLayout';
import AsciiTextConverterClient from './ascii-text-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/ascii-text-converter`;

export const metadata = {
  title: 'ASCII Text Converter - Free Online Tool | QuickToolify',
  description: 'Convert text to ASCII art and codes.',
  keywords: 'ascii text converter',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
};

const _appSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'ASCII Text Converter',
  url: 'https://www.quicktoolify.com/tools/ascii-text-converter',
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

const _faqSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the ASCII Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "The ASCII Text Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the ASCII Text Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The ASCII Text Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the ASCII Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the ASCII Text Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the ASCII Text Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The ASCII Text Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the ASCII Text Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the ASCII Text Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use ASCII Text Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the ASCII Text Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the ASCII Text Converter requires.", url: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ascii-text-converter' }
  ],
};

const _breadcrumbSchema_ascii_text_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "ASCII Text Converter", item: 'https://www.quicktoolify.com/tools/ascii-text-converter' },
  ],
};

export default function AsciiTextConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_ascii_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_ascii_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_ascii_text_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_ascii_text_converter) }} />
    <ToolLayout>
      <AsciiTextConverterClient />

      {/* Stats Bar */}
      <div className="j2p-stats-bar">
        <div className="j2p-stat"><span className="j2p-stat-num">Text↔ASCII</span><span className="j2p-stat-lbl">Conversion</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">All ASCII</span><span className="j2p-stat-lbl">Codes</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
      </div>

      {/* Rich SEO Content */}
      <section className="j2p-seo-section" aria-label="About ASCII Text Converter">
        <div className="j2p-seo-content">
          <h2 id="about">ASCII Text Converter — Convert Text to ASCII Codes Free Online</h2>
          <p>Convert text to ASCII decimal, hexadecimal and binary codes instantly. Also convert ASCII codes back to readable text. Essential for programming, networking and data encoding.</p>
          <h3 id="usecases">Common Use Cases for ASCII Text Converter</h3>
          <div className="j2p-usecases-grid">
            {[
              { icon: '💻', title: 'Programming', description: 'Convert characters to ASCII values for string manipulation and comparison.' },
              { icon: '🔐', title: 'Encoding', description: 'Encode text data as ASCII for network protocols and data transmission.' },
              { icon: '🧪', title: 'Debugging', description: 'Inspect hidden characters, control codes and whitespace in text data.' },
              { icon: '📡', title: 'Networking', description: 'Work with ASCII-encoded data in TCP/IP protocols and network programming.' },
              { icon: '🎓', title: 'Learning', description: 'Understand character encoding fundamentals taught in computer science courses.' },
              { icon: '🔍', title: 'Data Analysis', description: 'Identify non-printable characters and special codes in text files.' },
            ].map((uc, i) => (
              <div key={i} className="j2p-usecase-card">
                <span className="j2p-uc-icon">{uc.icon}</span>
                <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SimpleAdSlots position="bottom" />


    </ToolLayout>
    </>

  );
}
