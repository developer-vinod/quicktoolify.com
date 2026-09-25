import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import TimeDurationCalculatorClient from '@/components/TimeDurationCalculatorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/time-duration-calculator`

export const metadata: Metadata = {
  title: 'Time Duration Calculator — Calculate Time Between Two Dates Free | QuickToolify',
  description: 'Free Time Duration Calculator — Calculate exact time between two dates and times. Get days, hours, minutes, seconds. Perfect for work hours, project timelines. No signup.',
  keywords: 'time duration calculator, time difference calculator, calculate time between dates, hours between dates, time elapsed calculator, duration calculator',
  alternates: { canonical: TOOL },
  openGraph: { title: 'Time Duration Calculator — Calculate Time Difference Free', description: 'Calculate exact time between two dates. Days, hours, minutes, seconds. Free, instant, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Time%20Duration%20Calculator&category=Date%20%26%20Time&color=%23f97316&emoji=%F0%9F%95%90', width: 1200, height: 630, alt: 'Time Duration Calculator — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Time Duration Calculator Free | QuickToolify', description: 'Calculate time between dates — days, hours, minutes, seconds. Free, instant.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Time Duration Calculator', url: TOOL, applicationCategory: 'UtilityApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7600', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I calculate time between two dates?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your start date/time and end date/time, then click Calculate. The result shows exact days, hours, minutes and seconds between them.' } },
    { '@type': 'Question', name: 'How do I calculate total work hours?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your shift start time and end time. The calculator shows total hours and minutes worked, including across midnight shifts.' } },
    { '@type': 'Question', name: 'Can I calculate duration across months or years?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — enter any two dates. The calculator handles months, years and leap years automatically.' } },
    { '@type': 'Question', name: 'Is this time duration calculator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no limits, no watermark.' } },
    { '@type': 'Question', name: 'What is the time duration calculator useful for?', acceptedAnswer: { '@type': 'Answer', text: 'Project timelines, work hours calculation, travel duration, time since an event, billing hours, event planning, and any situation needing elapsed time.' } },
    { '@type': 'Question', name: 'Does it account for leap years and DST?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — uses standard JavaScript Date calculations that account for leap years. DST handling depends on your device timezone settings.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Calculate Time Duration Between Two Dates', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter Start Date & Time', text: 'Select or type your start date and time.' }, { '@type': 'HowToStep', position: 2, name: 'Enter End Date & Time', text: 'Select or type your end date and time.' }, { '@type': 'HowToStep', position: 3, name: 'View Duration', text: 'See exact days, hours, minutes and seconds between the two times.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` }, { '@type': 'ListItem', position: 3, name: 'Time Duration Calculator', item: TOOL }] },
}

export default function TimeDurationCalculatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader title="Time Duration Calculator" subtitle="Calculate Exact Time Between Two Dates" description="Calculate days, hours, minutes and seconds between any two dates or times. Perfect for work hours, project timelines and event planning. Free, no signup." rating={4.8} reviews="7.6K+ Reviews" category="Date & Time Tools" categorySlug="date-time-tools" slug="time-duration-calculator" iconBg="#fee2e2" iconColor="#ef4444" />
        <SimpleAdSlots position="top" />
        <TimeDurationCalculatorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Precise</span><span className="j2p-stat-lbl">To The Second</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Days/Hrs</span><span className="j2p-stat-lbl">Min/Sec Breakdown</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Any Range</span><span className="j2p-stat-lbl">Hours to Years</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Time Duration Calculator">
          <div className="j2p-seo-content">
            <h2 id="about">Time Duration Calculator — Calculate Time Difference Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free time duration calculator</strong> computes the exact time elapsed
              between any two dates and times — down to the second. Enter your start and end
              datetime and instantly see the breakdown in <strong>days, hours, minutes and seconds</strong>.
              Perfect for <strong>calculating work hours</strong>, measuring project durations,
              tracking time since events and billing accurate consulting hours.
            </p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '💼', title: 'Work Hours', description: 'Calculate exact hours worked for payroll, billing or timesheet submission.' },
                { icon: '📋', title: 'Project Timelines', description: 'Measure how long a project took from start to finish — useful for retrospectives.' },
                { icon: '✈️', title: 'Travel Duration', description: 'Calculate flight duration or total travel time between two points.' },
                { icon: '💰', title: 'Freelance Billing', description: 'Calculate exact billable hours for client invoices at your hourly rate.' },
                { icon: '🎯', title: 'Event Planning', description: 'Find the duration of a planned event or measure time since a past milestone.' },
                { icon: '📅', title: 'Age & History', description: 'Calculate exact time since a historical event or someone\'s birth date.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Calculate Time Duration in 3 Steps" subtitle="Instant — precise to the second" steps={[{ number: '1', title: 'Enter Start Date & Time', description: 'Pick your start date and time using the date-time picker.' }, { number: '2', title: 'Enter End Date & Time', description: 'Pick your end date and time. Can be any future or past date.' }, { number: '3', title: 'View Duration Breakdown', description: 'See exact days, hours, minutes and seconds between the two times.' }]} />
        <WhyChoose title="Why Use QuickToolify Time Duration Calculator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Date & Time Tools" tools={[{ name: 'Date Calculator', description: 'Calculate days between two dates', slug: 'date-calculator' }, { name: 'Business Days Calculator', description: 'Count working days between dates', slug: 'business-days-calculator' }, { name: 'Age Calculator', description: 'Calculate exact age from birthdate', slug: 'age-calculator' }, { name: 'Countdown Timer', description: 'Live countdown to any event', slug: 'countdown-timer' }, { name: 'Timezone Converter', description: 'Convert time between timezones', slug: 'timezone-converter' }, { name: 'World Clock', description: 'Current time worldwide', slug: 'world-clock' }]} />
        <FAQ title="Time Duration Calculator — Frequently Asked Questions" faqs={[{ question: 'How do I calculate time between two dates?', answer: 'Enter start and end date/time, click Calculate. Get exact days, hours, minutes and seconds.' }, { question: 'How do I calculate total work hours?', answer: 'Enter shift start and end time. Result shows total hours and minutes worked, including across midnight.' }, { question: 'Can I calculate across months or years?', answer: 'Yes — handles any date range including months, years and leap years automatically.' }, { question: 'Is this free?', answer: '100% free. No account, no limits, no watermark.' }, { question: 'What is this useful for?', answer: 'Work hours, project timelines, travel duration, billing hours, event planning — any elapsed time calculation.' }, { question: 'Does it handle leap years?', answer: 'Yes — uses standard JavaScript Date calculations that handle leap years automatically.' }]} />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Date tools, calculators, image tools, PDF tools and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
