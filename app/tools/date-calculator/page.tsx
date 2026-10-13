import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import DateCalculatorClient from './DateCalculatorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/date-calculator`;

export const metadata: Metadata = {
  title: 'Date Calculator   -   Calculate Days Between Dates Free',
  description: 'Calculate days between two dates. Add or subtract days from dates. Free date calculator online. No signup needed.',
  keywords: 'date calculator, calculate days between dates, days between calculator, date difference',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Date Calculator   -   Free Online | QuickToolify',
    description: 'Calculate days between dates instantly. Add/subtract days. Free, no signup.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Date%20Calculator&category=Date+Time&color=%23f97316&emoji=%F0%9F%95%90`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Date Calculator Free | QuickToolify',
    description: 'Calculate days between dates and add/subtract days instantly.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const faqs = [
  { question: 'What can I calculate?', answer: 'Days between dates, add/subtract days, find past/future dates, calculate age, business days.' },
  { question: 'Does it count weekends?', answer: 'Yes, by default includes all days. Option to exclude weekends for business day calculation.' },
  { question: 'What year range works?', answer: 'Works for years 1900-2100 and beyond. Any date in calendar history.' },
  { question: 'Does it include both dates?', answer: 'By default includes both start and end dates. Results show inclusive count.' },
  { question: 'How do I add days?', answer: 'Enter a start date and number of days to add. Result shows new future date.' },
  { question: 'How do I subtract days?', answer: 'Enter a start date and negative number or use subtract option for past dates.' },
  { question: 'Is this free?', answer: 'Yes, 100% free. No signup, unlimited calculations.' },
  { question: 'What about leap years?', answer: 'Yes, automatically accounts for leap years in calculations.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Date Calculator',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Calculate days between dates, add/subtract days. Free date calculator online.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.6', reviewCount: '3100', bestRating: '5' },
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
      { '@type': 'ListItem', position: 3, name: 'Date Calculator', item: TOOL_URL },
    ],
  },
];

const relatedTools = [
  { name: 'Timezone Converter', slug: 'timezone-converter', description: 'Convert time zones.', icon: 'ðŸŒ', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Timestamp Converter', slug: 'timestamp-converter', description: 'Convert Unix timestamps.', icon: 'â±ï¸', iconBg: '#fef3c7', iconColor: '#f59e0b' },
  { name: 'Age Calculator', slug: 'age-calculator-online', description: 'Calculate exact age.', icon: 'ðŸ‘¤', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'Unit Converter', slug: 'unit-converter', description: 'Convert units.', icon: 'ðŸ“', iconBg: '#fecaca', iconColor: '#dc2626' },
  { name: 'Currency Converter', slug: 'currency-converter', description: 'Convert currencies.', icon: 'ðŸ’±', iconBg: '#d1fae5', iconColor: '#10b981' },
  { name: 'What is My IP', slug: 'what-is-my-ip', description: 'Check your IP.', icon: 'ðŸ“', iconBg: '#e9d5ff', iconColor: '#a855f7' },
];


const _howToSchema_date_calculator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Date Calculator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Date Calculator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/date-calculator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Date Calculator requires.", url: 'https://www.quicktoolify.com/tools/date-calculator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/date-calculator' }
  ],
};

export default function DateCalculatorPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader
          slug="date-calculator"
          category="Date & Time Tools"
          categorySlug="date-time-tools"
          iconBg="#f5f3ff"
          iconColor="#7c3aed"
          title="Date Calculator"
          subtitle="Calculate Days Between Dates   â€“   Free"
          description="Calculate days between two dates, add/subtract days, find past/future dates. Free date math calculator, no signup needed."
          rating={4.6}
          reviews="3.1K+ Reviews"
        />
        <SimpleAdSlots position="top" />
        <DateCalculatorClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Days</span><span className="j2p-stat-lbl">Between Dates</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Add/Subtract</span><span className="j2p-stat-lbl">Days</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Leap</span><span className="j2p-stat-lbl">Year Aware</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About date-calculator">
          <div className="j2p-seo-content">
            <h2 id="about">Date Calculator â€” Calculate Days Between Dates Free Online</h2>
            <p>Calculate the number of days, weeks and months between two dates. Add or subtract days from any date. Handles leap years automatically.</p>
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
            { number: '1', title: 'Select Dates', description: 'Pick two dates or a date and number of days.' },
            { number: '2', title: 'Choose Mode', description: 'Calculate days between or add/subtract days.' },
            { number: '3', title: 'Get Result', description: 'See calculation instantly.' },
          ]}
        />
        <WhyChoose
          title="Why Use QuickToolify Date Calculator?"
          features={[
            { title: 'Multiple Modes', description: 'Calculate days, add/subtract days.' },
            { title: 'Leap Years', description: 'Auto-accounts for leap years.' },
            { title: 'Business Days', description: 'Option to exclude weekends.' },
            { title: '100% Free', description: 'No signup, unlimited calculations.' },
            { title: 'Any Date Range', description: 'Works for historical and future dates.' },
            { title: 'Instant Results', description: 'Get answers immediately.' },
          ]}
        />
        <SimpleAdSlots position="middle" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Date Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
