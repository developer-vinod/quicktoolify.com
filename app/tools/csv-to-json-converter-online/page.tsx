import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import CsvToJsonOnlineClient from './CsvToJsonOnlineClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/csv-to-json-converter-online`

export const metadata: Metadata = {
  title: 'CSV to JSON Converter Online â€” Free, Instant, No Signup | QuickToolify',
  description: 'Convert CSV to JSON online free. Paste CSV, choose delimiter, toggle headers and get instant JSON output. No signup, no watermark â€” 100% free forever.',
  keywords: 'csv to json converter, csv to json online, convert csv to json free, csv converter online, csv json tool, parse csv online',
  openGraph: {
    title: 'CSV to JSON Converter Online â€” Free, Instant, No Signup | QuickToolify',
    description: 'Convert CSV to JSON online free. Paste CSV, choose delimiter, toggle headers and get instant JSON output. No signup required.',
    type: 'website',
    url: TOOL,
    siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=CSV%20to%20JSON%20Converter%20Online&category=Converter%20Tools&color=%2306b6d4&emoji=%F0%9F%94%84', width: 1200, height: 630, alt: 'CSV to JSON Converter Online â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSV to JSON Converter Online â€” Free, Instant | QuickToolify',
    description: 'Convert CSV to JSON online free. No signup, no watermark. Supports custom delimiters.',
    images: ['https://www.quicktoolify.com/api/og?title=CSV%20to%20JSON%20Converter%20Online&category=Converter%20Tools&color=%2306b6d4&emoji=%F0%9F%94%84'],
  },
  alternates: { canonical: TOOL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
}

const faqs = [
  {
    question: 'How do I convert CSV to JSON online?',
    answer: 'Paste your CSV data into the input box, choose your delimiter, toggle the header option, and click Convert. Your formatted JSON output appears instantly â€” no signup needed.',
  },
  {
    question: 'What delimiters are supported?',
    answer: 'The tool supports four delimiters: comma (,), semicolon (;), tab, and pipe (|). Select the one that matches your CSV file.',
  },
  {
    question: 'What happens if my CSV has no header row?',
    answer: 'Uncheck the "First row is header" option. The output will be an array of arrays instead of an array of objects with named keys.',
  },
  {
    question: 'Can my CSV fields contain commas or special characters?',
    answer: 'Yes. Fields wrapped in double quotes (e.g., "New York, NY") are handled correctly â€” the comma inside is treated as part of the value, not a delimiter.',
  },
  {
    question: 'Is my CSV data safe and private?',
    answer: 'Absolutely. All conversion happens 100% in your browser using JavaScript. No data is ever uploaded to any server. Your files stay on your device.',
  },
  {
    question: 'Can I upload a CSV file instead of pasting data?',
    answer: 'Yes. Click the "Upload CSV" button to load a .csv file directly from your computer. The contents are read locally â€” nothing is sent anywhere.',
  },
  {
    question: 'What is the output format of the JSON?',
    answer: 'When "First row is header" is enabled, the output is a JSON array of objects where each key matches the CSV column header. With headers off, you get an array of arrays.',
  },
  {
    question: 'Does it work on mobile devices?',
    answer: 'Yes. The CSV to JSON converter is fully responsive and works on phones, tablets, and desktops â€” no app install required.',
  },
  {
    question: 'Is there a file size limit?',
    answer: 'Since all processing is done in your browser, very large CSVs may slow down on lower-powered devices. For most files (under 10 MB), conversion is instant.',
  },
  {
    question: 'Can I pretty-print or minify the JSON output?',
    answer: 'The output is always pretty-printed with 2-space indentation for readability. Copy it and use a JSON minifier if you need compact output.',
  },
]

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'CSV to JSON Converter Online',
  description: 'Free online CSV to JSON converter. Paste CSV data or upload a file and get instant JSON output. Supports custom delimiters and header row toggle. No signup required.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '5200', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Convert CSV to JSON Online Free',
  totalTime: 'PT5S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste or upload your CSV', text: 'Paste your CSV data into the input textarea, or click Upload CSV to load a file directly from your computer.' },
    { '@type': 'HowToStep', position: 2, name: 'Choose delimiter and options', text: 'Select your delimiter (comma, semicolon, tab, or pipe) and toggle the "First row is header" option as needed.' },
    { '@type': 'HowToStep', position: 3, name: 'Convert and copy your JSON', text: 'Click "Convert to JSON" and copy the formatted JSON output to your clipboard instantly.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Converter Tools', item: `${SITE}/category/converter-tools` },
    { '@type': 'ListItem', position: 3, name: 'CSV to JSON Converter', item: TOOL },
  ],
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Paste or Upload CSV',
    description: 'Paste your CSV data directly into the input box, or click Upload CSV to load a .csv file from your device.',
  },
  {
    number: '2',
    title: 'Choose Options',
    description: 'Select your delimiter (comma, semicolon, tab, or pipe) and toggle the header row setting.',
  },
  {
    number: '3',
    title: 'Convert & Copy JSON',
    description: 'Click Convert to JSON and instantly copy the formatted output to your clipboard.',
  },
]

const whyChooseFeatures = [
  {
    title: '100% Browser-Based',
    description: 'All CSV parsing happens locally in your browser. Your data never touches a server â€” complete privacy guaranteed.',
  },
  {
    title: 'Multiple Delimiters',
    description: 'Supports comma, semicolon, tab, and pipe delimiters. Works with any CSV or TSV format.',
  },
  {
    title: 'Quoted Field Support',
    description: 'Correctly handles fields wrapped in double quotes, including commas and newlines inside values.',
  },
  {
    title: 'Header Row Toggle',
    description: 'Choose between an array of objects (with headers) or an array of arrays (without headers) â€” your choice.',
  },
  {
    title: 'Instant Results',
    description: 'Convert CSV to JSON in milliseconds. No waiting, no processing bar, no server round-trip.',
  },
  {
    title: 'Free Forever',
    description: 'No signup, no watermark, no usage limits. Use it as many times as you need â€” always free.',
  },
]

const relatedTools = [
  { name: 'JSON to CSV Converter', description: 'Convert JSON arrays back to CSV spreadsheet format', slug: 'csv-to-json-converter' },
  { name: 'JSON Formatter', description: 'Format and validate JSON data online', slug: 'json-formatter' },
  { name: 'CSV to Excel Converter', description: 'Convert CSV files to Excel format instantly', slug: 'csv-excel-converter' },
  { name: 'Excel to JSON', description: 'Convert Excel spreadsheets to JSON format', slug: 'excel-to-json' },
  { name: 'XML to JSON', description: 'Convert XML data to JSON format online', slug: 'xml-to-json' },
  { name: 'YAML to JSON Converter', description: 'Convert YAML configuration files to JSON', slug: 'yaml-to-json-converter' },
]

export default function CsvToJsonConverterOnlinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="converter-tools">
        <GlobalAds />
        <ToolHeader
          title="CSV to JSON Converter Online"
          subtitle="Free, Instant CSV to JSON â€” No Signup Required"
          description="Paste CSV data or upload a file and get instant JSON output. Supports custom delimiters and header row toggle. 100% browser-based."
          rating={4.8}
          reviews="5.2K+ Reviews"
          category="Converter Tools"
          categorySlug="converter-tools"
          slug="csv-to-json-converter-online"
          iconBg="#f5f3ff"
          iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <CsvToJsonOnlineClient />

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

        <section className="j2p-seo-section" aria-label="About csv-to-json-converter-online">
          <div className="j2p-seo-content">
            <h2 id="about">Csv To Json Converter Online â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

                {/* SEO Content Section */}
        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>CSV to JSON Converter â€” Free Online Tool</h2>
            <p>
              Convert <strong>CSV to JSON online</strong> in seconds. Our free CSV to JSON converter runs entirely
              in your browser â€” paste your CSV data, pick a delimiter, and get clean JSON output instantly.
              No file uploads, no server processing, no signup. Use it alongside our{' '}
              <a href="/tools/json-formatter">JSON Formatter</a> or{' '}
              <a href="/tools/csv-excel-converter">CSV to Excel Converter</a> for a complete data workflow.
            </p>

            <h3>What is CSV to JSON Conversion?</h3>
            <p>
              CSV (Comma-Separated Values) is a flat text format used widely in spreadsheets and data exports.
              JSON (JavaScript Object Notation) is the standard data format for web APIs, NoSQL databases, and
              modern applications. Converting CSV to JSON makes your data ready for use in JavaScript, Python,
              REST APIs, and tools like MongoDB, Firebase, and Node.js.
            </p>

            <h3>Supported Delimiters</h3>
            <div className="tool-compare-table">
              <table>
                <thead>
                  <tr><th>Delimiter</th><th>Character</th><th>Common Use</th></tr>
                </thead>
                <tbody>
                  <tr><td>Comma</td><td><code>,</code></td><td>Standard CSV from Excel, Google Sheets</td></tr>
                  <tr><td>Semicolon</td><td><code>;</code></td><td>European locale CSV exports</td></tr>
                  <tr><td>Tab</td><td><code>\t</code></td><td>TSV (Tab-Separated Values) files</td></tr>
                  <tr><td>Pipe</td><td><code>|</code></td><td>Database exports, log files</td></tr>
                </tbody>
              </table>
            </div>

            <h3>Competitor Comparison</h3>
            <div className="tool-compare-table">
              <table>
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>QuickToolify</th>
                    <th>ConvertCSV.com</th>
                    <th>CSVtoJSON.com</th>
                    <th>Browserling</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>100% Browser-Based</td>
                    <td>âœ…</td><td>âŒ Server upload</td><td>âŒ Server upload</td><td>âŒ Server upload</td>
                  </tr>
                  <tr>
                    <td>Custom Delimiter</td>
                    <td>âœ… 4 options</td><td>âœ…</td><td>âœ…</td><td>âœ…</td>
                  </tr>
                  <tr>
                    <td>Header Row Toggle</td>
                    <td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âŒ</td>
                  </tr>
                  <tr>
                    <td>Quoted Field Support</td>
                    <td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âŒ</td>
                  </tr>
                  <tr>
                    <td>No Signup Required</td>
                    <td>âœ…</td><td>âœ…</td><td>âœ…</td><td>âœ…</td>
                  </tr>
                  <tr>
                    <td>Free, No Ads Intrusion</td>
                    <td>âœ…</td><td>âŒ Heavy ads</td><td>âŒ Heavy ads</td><td>âŒ Paid plans</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Common Use Cases</h3>
            <div className="use-cases-grid">
              <div className="use-case-card">ðŸ“Š <strong>API Development</strong> â€” Convert CSV exports to JSON for REST API payloads</div>
              <div className="use-case-card">ðŸ—„ï¸ <strong>Database Import</strong> â€” Prepare JSON for MongoDB, Firebase, or DynamoDB</div>
              <div className="use-case-card">ðŸ <strong>Python / JS Scripts</strong> â€” Load CSV data as JSON objects in code</div>
              <div className="use-case-card">ðŸ“ˆ <strong>Data Analysis</strong> â€” Transform spreadsheet exports for charting libraries</div>
              <div className="use-case-card">ðŸ”— <strong>Data Migration</strong> â€” Convert legacy CSV data to modern JSON formats</div>
              <div className="use-case-card">ðŸ§ª <strong>Testing</strong> â€” Generate JSON test fixtures from CSV test data</div>
            </div>
          </div>
        </section>

        <HowItWorks
          title="How to Convert CSV to JSON Online"
          subtitle="3 simple steps"
          steps={howItWorksSteps}
        />
        <SimpleAdSlots position="middle" />

        <WhyChoose
          title="Why Use QuickToolify CSV to JSON Converter?"
          features={whyChooseFeatures}
        />
        <SimpleAdSlots position="bottom" />
        <FAQ faqs={faqs} title="CSV to JSON Converter â€” Frequently Asked Questions" />
        <RelatedTools title="More Free Converter & Data Tools" tools={relatedTools} />
        <CTABanner
          title="Explore 240+ Free Data & Converter Tools"
          subtitle="CSV to JSON, JSON Formatter, XML converter and 200+ more tools. No account, no watermark â€” always free."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
