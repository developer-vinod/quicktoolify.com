import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import TimezoneConverterClient from './TimezoneConverterClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/timezone-converter`;

export const metadata: Metadata = {
  title: 'Timezone Converter   -   Convert Time Between Zones Free',
  description: 'Convert time between different timezones worldwide. World clock converter free online. No signup needed.',
  keywords: 'timezone converter, time zone converter, world clock, convert time zones',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Timezone Converter   -   Free Online | QuickToolify',
    description: 'Convert time between timezones instantly. World clock. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Timezone%20Converter&category=Date+Time&color=%23f97316&emoji=%F0%9F%95%90`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Timezone Converter Free | QuickToolify',
    description: 'Convert time between timezones worldwide. Free world clock.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What is UTC?', answer: 'UTC (Coordinated Universal Time) is the global reference timezone. All other timezones are offsets from UTC (Â±1 to Â±14 hours).' },
  { question: 'What is GMT?', answer: 'GMT (Greenwich Mean Time) and UTC are almost identical. GMT doesn\'t adjust for daylight saving time.' },
  { question: 'What is DST?', answer: 'DST (Daylight Saving Time) adjusts clocks forward/backward by 1 hour in spring/fall. Not all regions observe DST.' },
  { question: 'How many timezones are there?', answer: 'There are 24 main timezones, but 38+ are in use accounting for half-hour and quarter-hour offsets.' },
  { question: 'Why are timezones offset by half hours?', answer: 'Some regions like India (+5:30), Nepal (+5:45), and Australia use non-standard offsets for geographic or historical reasons.' },
  { question: 'Can I schedule across timezones?', answer: 'Yes, this tool helps find best meeting times by comparing timezones for multiple locations.' },
  { question: 'Is this free?', answer: 'Yes, 100% free. No signup, unlimited conversions, always accurate.' },
  { question: 'Does it account for DST?', answer: 'Yes, automatically adjusts for daylight saving time when applicable.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Timezone Converter',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Convert time between different timezones worldwide instantly.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', reviewCount: '5600', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` },
      { '@type': 'ListItem', position: 3, name: 'Timezone Converter', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Date Calculator', slug: 'date-calculator', description: 'Calculate days between dates.', icon: 'ðŸ“…', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Timestamp Converter', slug: 'timestamp-converter', description: 'Convert Unix timestamps.', icon: 'â±ï¸', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Age Calculator', slug: 'age-calculator-online', description: 'Calculate your exact age.', icon: 'ðŸ‘¤', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'What is My IP', slug: 'what-is-my-ip', description: 'Check IP and timezone.', icon: 'ðŸŒ', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Unit Converter', slug: 'unit-converter', description: 'Convert various units.', icon: 'ðŸ“', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'Currency Converter', slug: 'currency-converter', description: 'Live exchange rates.', icon: 'ðŸ’±', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_timezone_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Timezone Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Timezone Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/timezone-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Timezone Converter requires.", url: 'https://www.quicktoolify.com/tools/timezone-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/timezone-converter' }
  ],
};

export default function TimezoneConverterPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader
          slug="timezone-converter"
          category="Date & Time Tools"
          categorySlug="date-time-tools"
          iconBg="#f5f3ff"
          iconColor="#7c3aed"
          title="Timezone Converter"
          subtitle="Convert Time Between Timezones   â€“   Free World Clock"
          description="Convert time between timezones worldwide. Check time in multiple cities, schedule meetings across zones. Free, no signup needed."
          rating={4.7}
          reviews="5.6K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <TimezoneConverterClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">200+</span><span className="j2p-stat-lbl">Time Zones</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">DST</span><span className="j2p-stat-lbl">Aware</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About timezone-converter">
          <div className="j2p-seo-content">
            <h2 id="about">Timezone Converter â€” Convert Time Between Time Zones Free Online</h2>
            <p>Convert time between any two time zones worldwide. DST auto-adjusted. Perfect for scheduling international meetings and travel.</p>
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

        <HowItWorks />
        <HowItWorks
          steps={[
            { number: '1', title: 'Select Time', description: 'Pick a date and time to convert.' },
            { number: '2', title: 'Choose Timezones', description: 'Select source and destination zones.' },
            { number: '3', title: 'View Result', description: 'See converted time instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Timezone Converter?"
          features={[
            { title: '350+ Timezones', description: 'All worldwide timezones supported.' },
            { title: 'Instant Conversion', description: 'Convert time in milliseconds.' },
            { title: 'DST Aware', description: 'Auto-adjusts for daylight saving time.' },
            { title: '100% Accurate', description: 'Real UTC/GMT calculations.' },
            { title: 'No Signup', description: 'Free forever, unlimited use.' },
            { title: 'Mobile Friendly', description: 'Works on all devices.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Date & Time Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
