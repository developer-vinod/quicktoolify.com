import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import WorldClockClient from '@/components/WorldClockClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
import Link from 'next/link'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/world-clock`

export const metadata: Metadata = {
  title: 'World Clock — Current Time in Any City Worldwide Free Online | QuickToolify',
  description: 'Free World Clock Online — Check current time in New York, London, Tokyo, Sydney, Dubai, Mumbai and 200+ cities. Real-time updates every second. No signup, 100% free.',
  keywords: 'world clock, current time worldwide, what time is it in new york, time in london, time in tokyo, international time zones, online world clock, time zone clock',
  alternates: { canonical: TOOL },
  openGraph: { title: 'World Clock — Current Time in Any City Worldwide Free', description: 'Check current time in 200+ cities worldwide. Real-time, accurate, free.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'World Clock — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'World Clock Online Free | QuickToolify', description: 'Current time in any city worldwide. Real-time. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'World Clock', url: TOOL,
  applicationCategory: 'UtilityApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '8900', bestRating: '5', worstRating: '1' },
  description: 'Free online world clock. Check current time in 200+ cities worldwide. Real-time updates every second. No signup required.',
}
const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What time is it in New York right now?', acceptedAnswer: { '@type': 'Answer', text: 'Use QuickToolify World Clock to see the exact current time in New York (EST or EDT). Time updates every second in real-time.' } },
    { '@type': 'Question', name: 'What is the current time in London?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify World Clock shows real-time current time in London (GMT or BST depending on season). Updates live every second.' } },
    { '@type': 'Question', name: 'How do I check the time difference between two cities?', acceptedAnswer: { '@type': 'Answer', text: 'Open the World Clock and look at any two cities simultaneously. The difference between their displayed times is the time zone offset between them.' } },
    { '@type': 'Question', name: 'Does the world clock handle daylight saving time?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — browser-based timezone handling automatically adjusts for DST in all applicable regions including USA, UK, Europe and Australia.' } },
    { '@type': 'Question', name: 'Can I use the world clock for scheduling international meetings?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — view times in all participant cities simultaneously to find the best meeting slot. Use our Meeting Timezone Finder for even more scheduling help.' } },
    { '@type': 'Question', name: 'How many cities and time zones are supported?', acceptedAnswer: { '@type': 'Answer', text: 'All major world cities and time zones are included — New York, London, Tokyo, Sydney, Dubai, Mumbai, Paris, Singapore, São Paulo and 200+ more.' } },
    { '@type': 'Question', name: 'Is the world clock free to use?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account needed, no ads blocking the clock, no daily limits.' } },
    { '@type': 'Question', name: 'What is UTC and how does it relate to local time?', acceptedAnswer: { '@type': 'Answer', text: 'UTC (Coordinated Universal Time) is the global time standard. All other time zones are expressed as UTC+ or UTC-. For example, New York is UTC-5 (or UTC-4 during DST).' } },
  ],
}
const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Check Current Time in Any City Online',
  totalTime: 'PT10S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Open World Clock', text: 'Go to QuickToolify World Clock. All major cities load with live times instantly.' },
    { '@type': 'HowToStep', position: 2, name: 'Find Your City', text: 'Browse the list or search for your target city or timezone.' },
    { '@type': 'HowToStep', position: 3, name: 'Compare Times', text: 'See multiple cities side-by-side. Use for meeting scheduling, travel planning or staying in touch with global teams.' },
  ],
}
const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` },
    { '@type': 'ListItem', position: 3, name: 'World Clock', item: TOOL },
  ],
}

export default function WorldClockPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader
          title="World Clock"
          subtitle="Current Time in Any City Worldwide — Free Online"
          description="Check real-time current time in New York, London, Tokyo, Dubai, Sydney, Mumbai and 200+ cities. Accurate to the second. Perfect for remote teams and international scheduling."
          rating={4.8} reviews="8.9K+ Reviews"
          category="Date & Time Tools" categorySlug="date-time-tools" slug="world-clock"
          iconBg="#fee2e2" iconColor="#ef4444"
        />

        <SimpleAdSlots position="top" />
        <WorldClockClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">200+</span><span className="j2p-stat-lbl">Cities Covered</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Real-time</span><span className="j2p-stat-lbl">Second-by-Second</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">DST</span><span className="j2p-stat-lbl">Auto-adjusted</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About World Clock">
          <div className="j2p-seo-content">
            <h2 id="about">World Clock — Check Current Time in Any City Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free world clock</strong> shows the current local time in over 200 cities
              and time zones worldwide — updated live every second. Whether you need to know
              <strong> what time it is in New York</strong>, check the <strong>current time in London</strong>,
              or find the right meeting hour for your team spread across Tokyo, Dubai and São Paulo —
              this tool has you covered instantly, with no signup required.
            </p>

            <h3 id="timezones">Most Searched Time Zones</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🗽', title: 'New York (EST/EDT)', description: 'UTC-5 standard, UTC-4 during DST (Mar–Nov). US East Coast time.' },
                { icon: '🇬🇧', title: 'London (GMT/BST)', description: 'UTC+0 standard, UTC+1 during BST (Mar–Oct). UK time.' },
                { icon: '🗼', title: 'Tokyo (JST)', description: 'UTC+9 — no daylight saving. Japan Standard Time year-round.' },
                { icon: '🇦🇪', title: 'Dubai (GST)', description: 'UTC+4 — Gulf Standard Time. No daylight saving in UAE.' },
                { icon: '🇮🇳', title: 'Mumbai (IST)', description: 'UTC+5:30 — India Standard Time. No daylight saving.' },
                { icon: '🦘', title: 'Sydney (AEST/AEDT)', description: 'UTC+10 standard, UTC+11 during AEDT (Oct–Apr). Australia East.' },
              ].map((tz, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{tz.icon}</span>
                  <div><strong>{tz.title}</strong><p>{tz.description}</p></div>
                </div>
              ))}
            </div>

            <h3 id="usecases">When Do You Need a World Clock?</h3>
            <p>
              A world clock is essential for <strong>remote teams</strong> coordinating across continents,
              <strong> freelancers</strong> working with international clients, <strong>travelers</strong> planning
              trips, <strong>students</strong> attending online classes in different countries, and
              <strong> traders</strong> monitoring global market opening hours.
            </p>

            <h3 id="dst">Understanding Daylight Saving Time (DST)</h3>
            <p>
              Many countries shift their clocks by 1 hour twice a year. The USA moves clocks forward in March
              and back in November. The UK and Europe do the same but on slightly different dates.
              Australia has DST but in reverse seasons (October–April). QuickToolify World Clock
              automatically handles all DST transitions so you always see the correct local time.
            </p>

            <h3 id="utc">What is UTC?</h3>
            <p>
              UTC (Coordinated Universal Time) is the world&apos;s time standard. All time zones are expressed
              relative to UTC. New York is UTC-5, London is UTC+0, Mumbai is UTC+5:30, Tokyo is UTC+9.
              Use our <Link href="/tools/timezone-converter" className="text-indigo-600 hover:underline">Timezone Converter</Link> to
              convert between any two time zones, or the <Link href="/tools/meeting-timezone-finder" className="text-indigo-600 hover:underline">Meeting Timezone Finder</Link> to
              schedule calls across multiple countries.
            </p>
          </div>
        </section>

        <HowItWorks
          title="How to Check World Time in 3 Steps"
          subtitle="Instant — real-time worldwide"
          steps={[
            { number: '1', title: 'Open World Clock', description: 'All major cities load with real-time clocks instantly — no settings needed.' },
            { number: '2', title: 'Find Your City', description: 'Browse or search for any city or timezone. 200+ locations available.' },
            { number: '3', title: 'Compare & Schedule', description: 'See multiple cities side-by-side. Find the best time for international meetings.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify World Clock?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Date & Time Tools"
          tools={[
            { name: 'Timezone Converter', description: 'Convert time between any two zones', slug: 'timezone-converter' },
            { name: 'Meeting Timezone Finder', description: 'Find best meeting time worldwide', slug: 'meeting-timezone-finder' },
            { name: 'Date Calculator', description: 'Calculate days between dates', slug: 'date-calculator' },
            { name: 'Countdown Timer', description: 'Count down to any future event', slug: 'countdown-timer' },
            { name: 'Unix Timestamp Converter', description: 'Convert Unix timestamp to date', slug: 'unix-timestamp-converter' },
            { name: 'Age Calculator', description: 'Calculate exact age from birthdate', slug: 'age-calculator' },
          ]}
        />
        <FAQ
          title="World Clock — Frequently Asked Questions"
          faqs={[
            { question: 'What time is it in New York right now?', answer: 'Open QuickToolify World Clock — New York time (EST/EDT) updates live every second.' },
            { question: 'What is the current time in London?', answer: 'QuickToolify shows real-time London time (GMT/BST). Updates live, DST auto-adjusted.' },
            { question: 'How do I find the time difference between two cities?', answer: 'View both cities in World Clock simultaneously — the difference between displayed times is the offset.' },
            { question: 'Does it handle daylight saving time?', answer: 'Yes — auto-adjusted for USA, UK, Europe, Australia and all DST regions.' },
            { question: 'Can I use it for scheduling international meetings?', answer: 'Yes — see all participant city times at once. Use Meeting Timezone Finder for advanced scheduling.' },
            { question: 'What is UTC time?', answer: 'UTC is the global time standard. All zones are UTC+ or UTC-. New York=UTC-5, London=UTC+0, Mumbai=UTC+5:30, Tokyo=UTC+9.' },
            { question: 'How many cities are supported?', answer: '200+ major cities and all standard time zones worldwide.' },
            { question: 'Is it free?', answer: '100% free forever. No signup, no limits.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner
          title="Explore 240+ Free Online Tools"
          subtitle="Date tools, calculators, image tools, PDF tools and more — 100% free, no account required."
          ctaText="Explore All Free Tools" ctaHref="/"
        />
      </ToolLayout>
    </>
  )
}
