import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import MeetingTimeZoneFinderClient from './MeetingTimeZoneFinderClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/meeting-timezone-finder`;

export const metadata: Metadata = {
  title: 'AI Meeting Time Zone Finder   -   Find Best Meeting Time... | QuickToolify',
  description: 'Find the best meeting time across multiple time zones. AI-powered scheduler for global teams. No signup, 100% free.',
  keywords: 'meeting time zone finder, best meeting time calculator, timezone converter meeting, global team scheduler, meeting planner',
  openGraph: {
    title: 'AI Meeting Time Zone Finder | QuickToolify',
    description: 'Find the best meeting time across time zones instantly. Perfect for global teams and international meetings.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=AI%20Meeting%20Time%20Zone%20Finder&category=Date%20%26%20Time&color=%23f97316&emoji=%F0%9F%95%90', width: 1200, height: 630, alt: 'AI Meeting Time Zone Finder â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Meeting Time Zone Finder | QuickToolify',
    description: 'Find the best meeting time across multiple time zones. Free, no signup required.',
    images: ['https://www.quicktoolify.com/api/og?title=AI%20Meeting%20Time%20Zone%20Finder&category=Date%20%26%20Time&color=%23f97316&emoji=%F0%9F%95%90'],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

const faqs = [
  {
    question: 'How does the AI meeting time finder work?',
    answer: 'Enter the time zones of your meeting participants and the AI will analyze working hours across all zones to suggest the best meeting times that work for everyone.',
  },
  {
    question: 'What time zones are supported?',
    answer: 'All major time zones worldwide including UTC, EST, CST, MST, PST, GMT, IST, JST, AEST, NZST and many more. The tool supports 400+ time zones.',
  },
  {
    question: 'Can I add more than 5 participants?',
    answer: 'Yes! You can add as many participants as needed. Each participant can be in a different time zone.',
  },
  {
    question: 'Does it consider working hours?',
    answer: 'Yes, the AI meeting finder takes into account typical working hours (9 AM - 6 PM) for each time zone to suggest the most reasonable meeting times.',
  },
  {
    question: 'Can I specify preferred times?',
    answer: 'Yes, you can specify preferred meeting times (morning, afternoon, evening) and the tool will suggest slots within those preferences across all zones.',
  },
  {
    question: 'How does the AI suggest meeting times?',
    answer: 'The AI analyzes all participant time zones and working hours, then uses intelligent algorithms to find overlapping times that work best for everyone.',
  },
  {
    question: 'Is this tool free?',
    answer: 'Yes, 100% completely free. No signup, no credit card required, no hidden fees.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'AI Meeting Time Zone Finder',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: TOOL,
    description: 'Find the best meeting time across multiple time zones using AI. No signup required.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '5420', bestRating: '5' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` },
      { '@type': 'ListItem', position: 3, name: 'Meeting Time Zone Finder', item: TOOL },
    ],
  },
];


const _howToSchema_meeting_timezone_finder = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Meeting Time Zone Finder Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Meeting Time Zone Finder. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/meeting-timezone-finder' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Meeting Time Zone Finder requires.", url: 'https://www.quicktoolify.com/tools/meeting-timezone-finder' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/meeting-timezone-finder' }
  ],
};

export default function MeetingTimeZoneFinderPage() {
  // derive related tools from categories list (map 'desc' -> 'description')
  const dateCategory = (require('@/lib/categories') as any).categories?.find((c: any) => c.slug === 'date-time-tools')
  const relatedTools = (dateCategory?.tools || []).slice(0, 6).map((t: any) => ({ name: t.name, description: t.desc || '', slug: t.slug }))
  return (
    <>
      <GlobalAds />
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader
          slug="meeting-timezone-finder"
          title="AI Meeting Time Zone Finder"
          subtitle="Find the Best Meeting Time Across Multiple Time Zones"
          description="Instantly find the optimal meeting time for your global team. Get AI-powered suggestions that work for everyone."
          rating={4.9}
          reviews="5.4K+ Reviews"
          category="Date & Time Tools"
          categorySlug="date-time-tools"
          iconBg="#fee2e2"
          iconColor="#ef4444"
        />
        <SimpleAdSlots position="top" />
        <MeetingTimeZoneFinderClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">200+</span><span className="j2p-stat-lbl">Time Zones</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Find</span><span className="j2p-stat-lbl">Best Time</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multi-City</span><span className="j2p-stat-lbl">Multi-City</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About meeting-timezone-finder">
          <div className="j2p-seo-content">
            <h2 id="about">Meeting Timezone Finder â€” Find Best Meeting Time Worldwide Free Online</h2>
            <p>Find the best meeting time across multiple time zones. Perfect for scheduling international team calls and avoiding anti-social hours.</p>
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
          title="How Meeting Time Zone Finder Works"
          steps={[
            { number: '01', title: 'Add Participants', description: 'Enter names and time zones for all meeting participants' },
            { number: '02', title: 'AI Analysis', description: 'AI instantly analyzes all time zones and working hours' },
            { number: '03', title: 'Get Suggestions', description: 'Receive optimal meeting time suggestions that work for everyone' },
            { number: '04', title: 'Schedule Meeting', description: 'Pick your preferred time and share with your team' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <SimpleAdSlots position="between" />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <SimpleAdSlots position="bottom" />
        <CTABanner />
      </ToolLayout>
    </>
  );
}
