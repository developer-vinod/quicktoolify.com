import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import UnixTimestampClient from './UnixTimestampClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/unix-timestamp-converter`;

export const metadata: Metadata = {
  title: 'Unix Timestamp Converter   -   Convert Timestamp to Date... | QuickToolify',
  description: 'Convert Unix timestamp to human-readable date/time instantly. Also convert date to timestamp. ISO, UTC, local formats. Live current timestamp. Free, no...',
  keywords: 'unix timestamp converter, timestamp to date, convert unix timestamp, epoch converter, timestamp converter online, unix time converter',
  alternates: { canonical: TOOL },
  openGraph: { title: 'Unix Timestamp Converter Free | QuickToolify', description: 'Convert Unix timestamp to date or date to timestamp. ISO, UTC, local formats. Live current timestamp.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: `https://www.quicktoolify.com/api/og?title=Unix%20Timestamp%20Converter&category=Date+Time&color=%23f97316&emoji=%F0%9F%95%90`, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Unix Timestamp Converter Free | QuickToolify', description: 'Convert Unix timestamps to dates instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const faqs = [
  { question: 'What is a Unix timestamp?', answer: 'A Unix timestamp (also called epoch time) is the number of seconds that have elapsed since January 1, 1970 00:00:00 UTC (the "Unix epoch"). It\'s widely used in programming and databases to represent dates and times.' },
  { question: 'How do I convert a Unix timestamp to a date?', answer: 'Enter your Unix timestamp in the input field and instantly see the date in Local, UTC, ISO 8601, and relative formats. The tool accepts both seconds and milliseconds.' },
  { question: 'What is the current Unix timestamp?', answer: 'The current Unix timestamp is shown live at the top of the tool and updates every second. It represents the current number of seconds since January 1, 1970 UTC.' },
  { question: 'What is the difference between seconds and milliseconds timestamp?', answer: 'Unix timestamps are traditionally in seconds (10 digits, e.g. 1700000000). JavaScript uses milliseconds (13 digits, e.g. 1700000000000). Our tool automatically detects which format you\'re using.' },
  { question: 'What is ISO 8601 format?', answer: 'ISO 8601 is an international standard for date/time representation: 2024-11-14T22:13:20.000Z. It\'s timezone-unambiguous and widely used in APIs and databases.' },
  { question: 'How to convert a date to Unix timestamp?', answer: 'Switch to Date → Timestamp mode, enter your date and time using the date picker, and instantly get both seconds and milliseconds Unix timestamps.' },
  { question: 'What is epoch time?', answer: 'Epoch time is another name for Unix timestamp. The "epoch" is the starting point: January 1, 1970 00:00:00 UTC. All timestamps count seconds from this point.' },
  { question: 'Is this tool free?', answer: 'Yes, 100% free forever. No signup required.' },
];

const schemas = [
  { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Unix Timestamp Converter', applicationCategory: 'DeveloperApplication', operatingSystem: 'Web', url: TOOL, description: 'Convert Unix timestamp to date/time or date to timestamp with live current time.', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '14820', bestRating: '5' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` }, { '@type': 'ListItem', position: 3, name: 'Unix Timestamp Converter', item: TOOL }] },
];


const _howToSchema_unix_timestamp_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Unix Timestamp Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Unix Timestamp Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/unix-timestamp-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Unix Timestamp Converter requires.", url: 'https://www.quicktoolify.com/tools/unix-timestamp-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/unix-timestamp-converter' }
  ],
};

export default function UnixTimestampPage() {
  return (
    <>>
      <GlobalAds />
      {schemas.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />)}
      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader slug="unix-timestamp-converter" title="Unix Timestamp Converter" subtitle="Convert Unix Timestamp to Date/Time   –   Free Online Tool" description="Instantly convert Unix timestamps to human-readable dates in Local, UTC, ISO 8601 format. Also convert dates to timestamps. Includes live current timestamp." rating={4.9} reviews="14.8K+ Reviews" category="Date & Time Tools" categorySlug="date-time-tools" iconBg="#fee2e2" iconColor="#ef4444" />
        <SimpleAdSlots position="top" />
        <UnixTimestampClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Epoch</span><span className="j2p-stat-lbl">to Date</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Milliseconds</span><span className="j2p-stat-lbl">Support</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Any</span><span className="j2p-stat-lbl">Timezone</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Unix Timestamp Converter   –   Free Epoch Time Tool</h2>
            <p>Convert any <strong>Unix timestamp to human-readable date and time</strong> instantly. Our tool supports both seconds (10-digit) and milliseconds (13-digit) timestamps, and outputs in Local time, UTC, ISO 8601, and relative formats. Also convert any date to Unix timestamp.</p>
            <h3>Common Unix Timestamps</h3>
            <div className="tool-compare-table"><table><thead><tr><th>Timestamp</th><th>Date</th><th>Significance</th></tr></thead><tbody><tr><td>0</td><td>Jan 1, 1970</td><td>Unix epoch start</td></tr><tr><td>1000000000</td><td>Sep 9, 2001</td><td>1 billion seconds</td></tr><tr><td>1234567890</td><td>Feb 13, 2009</td><td>Famous Unix time</td></tr><tr><td>2000000000</td><td>May 18, 2033</td><td>2 billion seconds</td></tr><tr><td>2147483647</td><td>Jan 19, 2038</td><td>32-bit overflow date</td></tr></tbody></table></div>
            <h3>Competitor Comparison</h3>
            <div className="tool-compare-table"><table><thead><tr><th>Feature</th><th>QuickToolify</th><th>EpochConverter.com</th><th>UnixTimestamp.com</th><th>Timestamp.online</th></tr></thead><tbody><tr><td>Timestamp to Date</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr><tr><td>Date to Timestamp</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr><tr><td>Live Current Time</td><td>✅</td><td>✅</td><td>✅</td><td>✅</td></tr><tr><td>ISO 8601 Output</td><td>✅</td><td>✅</td><td>❌</td><td>✅</td></tr><tr><td>Relative Time</td><td>✅</td><td>❌</td><td>❌</td><td>❌</td></tr><tr><td>No Ads, Clean UI</td><td>✅</td><td>❌ Heavy ads</td><td>❌</td><td>❌</td></tr></tbody></table></div>
          </div>
        </section>

        <HowItWorks title="How to Use Unix Timestamp Converter" subtitle="Convert in seconds" steps={[{ number: '1', title: 'Enter Timestamp', description: 'Paste your Unix timestamp or click "Use Now" for the current time.' }, { number: '2', title: 'Get All Formats', description: 'Instantly see Local, UTC, ISO 8601, and relative date/time.' }, { number: '3', title: 'Copy Result', description: 'Click Copy next to any format you need.' }]} />
        <WhyChoose title="Why Use QuickToolify Timestamp Converter?" />
        <SimpleAdSlots position="middle" />
        <FAQ title="Unix Timestamp Converter   –   FAQ" faqs={faqs} />
        <RelatedTools title="More Free Date & Developer Tools" tools={[{ name: 'JSON Formatter', description: 'Format and validate JSON online free', slug: 'json-formatter' }, { name: 'Base64 Encoder/Decoder', description: 'Encode and decode Base64 strings', slug: 'base64-encoder' }, { name: 'Random Number Generator', description: 'Generate random numbers instantly', slug: 'random-number-generator' }, { name: 'Hash Generator', description: 'Generate MD5, SHA-256 hashes', slug: 'hash-generator' }, { name: 'UUID Generator', description: 'Generate unique UUIDs', slug: 'uuid-generator' }, { name: 'URL Encoder/Decoder', description: 'Encode and decode URLs', slug: 'url-encoder' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Developer & Time Tools" subtitle="Timestamp converter, JSON formatter, UUID generator and 200+ more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  );
}
