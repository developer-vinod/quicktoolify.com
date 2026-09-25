import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import CountdownTimerClient from '@/components/CountdownTimerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/countdown-timer`

export const metadata: Metadata = {
  title: 'Countdown Timer Online — Free Live Event Countdown Clock | QuickToolify',
  description: 'Free Online Countdown Timer — Set countdown to any future date or event. Real-time days, hours, minutes, seconds display. No signup, no watermark, 100% free forever.',
  keywords: 'countdown timer online, event countdown, countdown clock, timer to date, countdown to event, live countdown, online timer free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Countdown Timer Online — Free Live Event Countdown Clock',
    description: 'Set countdown to any future date. Real-time days, hours, minutes, seconds. No signup required.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Countdown%20Timer%20Online&category=Date%20%26%20Time&color=%23f97316&emoji=%F0%9F%95%90', width: 1200, height: 630, alt: 'Countdown Timer Online — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Free Countdown Timer Online | QuickToolify', description: 'Live countdown clock to any date — days, hours, minutes, seconds. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Countdown Timer Online', url: TOOL, applicationCategory: 'UtilityApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7200', bestRating: '5', worstRating: '1' }, description: 'Free online countdown timer. Set countdown to any date — live days, hours, minutes, seconds display.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I set a countdown timer online?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your target date and time, then click Start. The countdown shows live days, hours, minutes and seconds remaining until your event.' } },
    { '@type': 'Question', name: 'Is this countdown timer free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no app install, no ads that block the timer. Works directly in your browser.' } },
    { '@type': 'Question', name: 'What events can I count down to?', acceptedAnswer: { '@type': 'Answer', text: 'Any future date — weddings, birthdays, holidays, product launches, New Year, exam dates, sports events, travel, deadlines and more.' } },
    { '@type': 'Question', name: 'Is the countdown accurate?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The countdown uses your device clock and updates every second in real-time. It is accurate to the second.' } },
    { '@type': 'Question', name: 'Will the countdown reset if I close the tab?', acceptedAnswer: { '@type': 'Answer', text: 'The countdown is recalculated from your set date each time you open the tool, so it will always show the correct remaining time.' } },
    { '@type': 'Question', name: 'Can I use past dates?', acceptedAnswer: { '@type': 'Answer', text: 'No — the countdown requires a future date. Enter a date that has not yet passed for the timer to run.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Create a Countdown Timer Online', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter Target Date', text: 'Click the date/time field and select your event date and time.' }, { '@type': 'HowToStep', position: 2, name: 'Click Start', text: 'Press Start to launch the live countdown. Watch it count down in real-time.' }, { '@type': 'HowToStep', position: 3, name: 'Track Your Event', text: 'Share the page or keep it open. The timer shows exact days, hours, minutes and seconds remaining.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` }, { '@type': 'ListItem', position: 3, name: 'Countdown Timer', item: TOOL }] },
}

export default function CountdownTimerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader
          title="Countdown Timer Online"
          subtitle="Free Live Event Countdown Clock"
          description="Count down to any future date in real-time. Perfect for events, birthdays, holidays, deadlines and launches. No signup, no watermark."
          rating={4.8} reviews="7.2K+ Reviews"
          category="Date & Time Tools" categorySlug="date-time-tools" slug="countdown-timer"
          iconBg="#fee2e2" iconColor="#ef4444"
        />
        <SimpleAdSlots position="top" />
        <CountdownTimerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Real-time</span><span className="j2p-stat-lbl">Live Updates</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Days/Hrs</span><span className="j2p-stat-lbl">Min & Sec Display</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Any</span><span className="j2p-stat-lbl">Future Date</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About Countdown Timer">
          <div className="j2p-seo-content">
            <h2 id="about">Countdown Timer Online — Count Down to Any Event Free</h2>
            <p>Create a live countdown to any future date and time. Displays days, hours, minutes and seconds updating in real-time. Perfect for events, product launches, deadlines and celebrations.</p>
            <h3 id="usecases">What to Count Down To</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎉', title: 'Events', description: 'Count down to weddings, birthdays, anniversaries and special celebrations.' },
                { icon: '🚀', title: 'Product Launch', description: 'Build excitement by displaying a countdown to your product or website launch.' },
                { icon: '⏰', title: 'Deadlines', description: 'Track project deadlines, exam dates, application submissions and due dates.' },
                { icon: '🎄', title: 'Holidays', description: 'Count down to Christmas, New Year, Eid, Diwali and other celebrations.' },
                { icon: '🏃', title: 'Sports Events', description: 'Track time until a championship, race day or major sports fixture.' },
                { icon: '💼', title: 'Business', description: 'Display countdown to contract expiry, renewal dates and important milestones.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks
          title="How to Set a Countdown Timer in 3 Steps"
          subtitle="30 seconds — real-time countdown"
          steps={[
            { number: '1', title: 'Enter Target Date & Time', description: 'Select your event date and time using the date picker. Works for any future date.' },
            { number: '2', title: 'Click Start', description: 'Press Start to launch the live countdown. Updates every second in real-time.' },
            { number: '3', title: 'Track Your Event', description: 'Watch days, hours, minutes and seconds count down to zero. Alert fires on completion.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Countdown Timer?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Date & Time Tools"
          tools={[
            { name: 'Date Calculator', description: 'Calculate days between two dates', slug: 'date-calculator' },
            { name: 'Age Calculator', description: 'Calculate exact age from birth date', slug: 'age-calculator' },
            { name: 'Timezone Converter', description: 'Convert time between time zones', slug: 'timezone-converter' },
            { name: 'Unix Timestamp Converter', description: 'Convert Unix timestamp to date', slug: 'unix-timestamp-converter' },
            { name: 'World Clock', description: 'Check time in any city worldwide', slug: 'world-clock' },
            { name: 'Time Duration Calculator', description: 'Calculate time between hours/minutes', slug: 'time-duration-calculator' },
          ]}
        />
        <FAQ
          title="Countdown Timer — Frequently Asked Questions"
          faqs={[
            { question: 'How do I set a countdown timer online?', answer: 'Enter your target date and time, click Start. The timer counts down live showing days, hours, minutes and seconds.' },
            { question: 'Is this countdown timer free?', answer: '100% free. No account, no app install, no limits. Works directly in your browser.' },
            { question: 'What events can I count down to?', answer: 'Any future date — weddings, birthdays, New Year, product launches, exam dates, travel, deadlines and more.' },
            { question: 'Is the countdown accurate?', answer: 'Yes. Uses your device clock, updates every second in real-time. Accurate to the second.' },
            { question: 'What happens when countdown reaches zero?', answer: 'An alert notification fires and the timer displays 0 days 0:00:00. You can set a new date to restart.' },
            { question: 'Will it reset if I close the tab?', answer: 'The countdown recalculates from your set date each time, so it always shows the correct remaining time.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Date tools, calculators, image tools, PDF tools and more — 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
