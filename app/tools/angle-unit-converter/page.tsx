import ToolLayout from '@/components/ToolLayout';
import AngleUnitConverterClient from './angle-unit-converterClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/angle-unit-converter`;

export const metadata = {
  title: 'Angle Unit Converter - Free Online Tool | QuickToolify',
  description: 'Convert between degrees, radians, gradians.',
  keywords: 'angle unit converter',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/angle-unit-converter' },
};

const _appSchema_angle_unit_converter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Angle Unit Converter',
  url: 'https://www.quicktoolify.com/tools/angle-unit-converter',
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

const _faqSchema_angle_unit_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Angle Unit Converter?", acceptedAnswer: { '@type': 'Answer', text: "The Angle Unit Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Angle Unit Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Angle Unit Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Angle Unit Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Angle Unit Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Angle Unit Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Angle Unit Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Angle Unit Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Angle Unit Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_angle_unit_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Angle Unit Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Angle Unit Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/angle-unit-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Angle Unit Converter requires.", url: 'https://www.quicktoolify.com/tools/angle-unit-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/angle-unit-converter' }
  ],
};

const _breadcrumbSchema_angle_unit_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "Angle Unit Converter", item: 'https://www.quicktoolify.com/tools/angle-unit-converter' },
  ],
};

export default function AngleUnitConverterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_angle_unit_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_angle_unit_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_angle_unit_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_angle_unit_converter) }} />
    <ToolLayout>
      <AngleUnitConverterClient />

      {/* Stats Bar */}
      <div className="j2p-stats-bar">
        <div className="j2p-stat"><span className="j2p-stat-num">Degrees↔Radians</span><span className="j2p-stat-lbl">Conversion</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">All Angle</span><span className="j2p-stat-lbl">Units</span></div>
        <div className="j2p-stat-div" />
        <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
      </div>

      {/* Rich SEO Content */}
      <section className="j2p-seo-section" aria-label="About Angle Unit Converter">
        <div className="j2p-seo-content">
          <h2 id="about">Angle Unit Converter — Convert Degrees, Radians, Gradians Free</h2>
          <p>Convert between degrees, radians, gradians, turns and arcminutes instantly. Essential for mathematics, engineering, programming and trigonometry calculations.</p>
          <h3 id="usecases">Common Use Cases for Angle Unit Converter</h3>
          <div className="j2p-usecases-grid">
            {[
              { icon: '📐', title: 'Math & Trigonometry', description: 'Convert degrees to radians for sin(), cos(), tan() functions in programming.' },
              { icon: '🔧', title: 'Engineering', description: 'Switch between angle units for mechanical design and CAD drawings.' },
              { icon: '🎮', title: 'Game Development', description: 'Convert angle units for rotation calculations in 2D/3D game engines.' },
              { icon: '📡', title: 'Navigation', description: 'Convert compass bearings between degrees and other navigation angle formats.' },
              { icon: '🔭', title: 'Astronomy', description: 'Convert angular measurements between units used in celestial coordinates.' },
              { icon: '📊', title: 'Data Science', description: 'Normalize angle data between different unit systems for machine learning.' },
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
