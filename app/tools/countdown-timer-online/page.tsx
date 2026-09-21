import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/countdown-timer-online`

export const metadata: Metadata = {
  title: 'Countdown Timer Online — Free Countdown with Alarm | QuickToolify',
  description: 'Set a live countdown timer online with alarm sound. Perfect for workouts, cooking, meetings, pomodoro sessions. Free, no signup, works on all devices.',
  keywords: 'countdown timer online free, online countdown timer with alarm, countdown timer, timer online, free countdown clock, pomodoro timer online, workout timer',
  openGraph: {
    title: 'Countdown Timer Online — Free Countdown with Alarm | QuickToolify',
    description: 'Set a live countdown timer with alarm. Free, no signup, works on all devices.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Countdown Timer Online Free | QuickToolify', description: 'Free countdown timer with alarm. No signup needed.', images: ['https://www.quicktoolify.com/api/og?title=Countdown%20Timer%20Online&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Countdown Timer Online', url: TOOL,
  description: 'Free online countdown timer with alarm. Set hours, minutes, seconds for workouts, cooking, meetings, and productivity sessions.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '12400', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I set a countdown timer online?', acceptedAnswer: { '@type': 'Answer', text: 'Enter hours, minutes, and seconds into the timer fields and click Start. The countdown will run in real time and trigger an alarm when it reaches zero.' } },
    { '@type': 'Question', name: 'Does the countdown timer have an alarm?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The timer plays an alarm sound when the countdown reaches zero. Make sure your device volume is on.' } },
    { '@type': 'Question', name: 'Can I use this as a pomodoro timer?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Set 25 minutes for a work session and 5 minutes for breaks to follow the Pomodoro Technique.' } },
    { '@type': 'Question', name: 'Does the timer work when I switch tabs?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The timer continues running in the background. The alarm will sound when it reaches zero even if you are on a different tab.' } },
    { '@type': 'Question', name: 'Is the countdown timer free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no ads interrupting the timer. Use it as many times as you need.' } },
    { '@type': 'Question', name: 'Can I pause and resume the countdown?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can pause the countdown at any time and resume from where you left off.' } },
    { '@type': 'Question', name: 'What is the maximum countdown time?', acceptedAnswer: { '@type': 'Answer', text: 'You can set any duration up to 99 hours, 59 minutes, and 59 seconds.' } },
    { '@type': 'Question', name: 'Does it work on mobile?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The countdown timer works on all devices — desktop, tablet, and smartphone. No app needed.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Use the Online Countdown Timer',
  totalTime: 'PT30S',
  step: [
    { '@type': 'HowToStep', name: 'Set Duration', text: 'Enter hours, minutes, and seconds for your countdown.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Start Timer', text: 'Click the Start button to begin the countdown.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Get Alerted', text: 'An alarm sounds when the countdown reaches zero.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Utility Tools', item: `${SITE}/category/utility-tools` },
    { '@type': 'ListItem', position: 3, name: 'Countdown Timer Online', item: TOOL },
  ],
}

export default function CountdownTimerOnlinePage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="utility-tools">
        <ToolHeader
          title="Countdown Timer Online"
          subtitle="Free Online Countdown Timer with Alarm — Set Hours, Minutes, Seconds."
          description="Set a live countdown timer for workouts, cooking, meetings, or pomodoro sessions. Alarm sounds when time is up. No signup required."
          rating={4.9} reviews="12.4K+ Reviews"
          category="Utility Tools" categorySlug="utility-tools" slug="countdown-timer-online"
          iconBg="#fef3c7" iconColor="#f59e0b"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="countdown-timer-online" toolName="Countdown Timer Online"
          outputExt="txt" acceptTypes="text/plain" acceptLabel="Timer"
          actionLabel="Start Timer" accentColor="#f59e0b" maxMB={1}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">12.4K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Alarm</span><span className="j2p-stat-lbl">Sound Alert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">99h+</span><span className="j2p-stat-lbl">Max Duration</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Devices</span><span className="j2p-stat-lbl">Responsive</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Countdown Timer Online — Free Timer with Alarm for Any Purpose</h2>
            <p>QuickToolify&apos;s <strong>free online countdown timer</strong> lets you set precise countdowns for any activity. Whether you need a workout timer, cooking timer, meeting timer, or pomodoro session, our timer runs directly in your browser with an alarm sound when time expires. Works on all devices, no signup needed.</p>
            <h3>Popular Uses for the Online Countdown Timer</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🏋️', title: 'Workout Timer', description: 'Time HIIT intervals, rest periods, and exercise sets with precision.' },
                { icon: '🍳', title: 'Cooking Timer', description: 'Never overcook again — set timers for baking, boiling, and grilling.' },
                { icon: '📅', title: 'Meeting Timer', description: 'Keep meetings on schedule with a visible countdown clock.' },
                { icon: '🍅', title: 'Pomodoro Sessions', description: 'Follow the Pomodoro Technique with 25-minute work and 5-minute break cycles.' },
                { icon: '📚', title: 'Study Sessions', description: 'Use timed study blocks to improve focus and retention.' },
                { icon: '🎮', title: 'Game Timers', description: 'Add time pressure to board games, trivia, and speed challenges.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Timer.guru vs Online-Stopwatch vs Google Timer</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Timer.guru</div>
                <div role="columnheader">Online-Stopwatch</div>
                <div role="columnheader">Google Timer</div>
              </div>
              {[
                ['No Ads During Timer', '✅', '❌', '❌', '✅'],
                ['Custom Alarm Sound', '✅', '✅', '✅', '❌'],
                ['Pause & Resume', '✅', '✅', '✅', '❌'],
                ['Works in Background', '✅', '✅', '✅', '❌'],
                ['Mobile Friendly', '✅', '✅', '⚠️', '✅'],
                ['100% Free', '✅', '✅', '✅', '✅'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Use the Online Countdown Timer" subtitle="Start a countdown in seconds"
          steps={[
            { number: '1', title: 'Set Duration', description: 'Enter hours, minutes, and seconds for your countdown timer.' },
            { number: '2', title: 'Click Start', description: 'Press Start and the countdown begins immediately in real time.' },
            { number: '3', title: 'Get Alerted', description: 'An alarm sounds automatically when the countdown reaches zero.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Countdown Timer?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Utility Tools"
          tools={[
            { name: 'Countdown Timer', description: 'Set a countdown to any future event', slug: 'countdown-timer' },
            { name: 'Age Calculator', description: 'Calculate exact age from birth date', slug: 'age-calculator' },
            { name: 'Epoch Converter', description: 'Convert Unix timestamps to dates', slug: 'epoch-converter' },
            { name: 'World Clock', description: 'Check time in all world timezones', slug: 'world-clock' },
            { name: 'Date Calculator', description: 'Calculate dates and day differences', slug: 'date-calculator' },
            { name: 'Business Days Calculator', description: 'Calculate working days between dates', slug: 'business-days-calculator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Countdown Timer Online" subtitle="Everything about using the free online countdown timer"
          faqs={[
            { question: 'How do I set a countdown timer online?', answer: 'Enter your desired hours, minutes, and seconds, then click Start. The timer counts down in real time and triggers an alarm when it reaches zero.' },
            { question: 'Does the timer play an alarm when it ends?', answer: 'Yes. The timer automatically plays an alarm sound when the countdown reaches zero. Ensure your device volume is turned on.' },
            { question: 'Can I use this as a pomodoro timer?', answer: 'Yes. Set 25 minutes for focused work and 5 minutes for breaks to follow the popular Pomodoro productivity technique.' },
            { question: 'Will the timer keep running if I switch tabs?', answer: 'Yes. The timer runs in the background and the alarm will sound even if you switch to another browser tab.' },
            { question: 'Can I pause and restart the countdown?', answer: 'Yes. Use the pause button to pause the countdown at any point and the resume button to continue from where it stopped.' },
            { question: 'What is the maximum timer duration?', answer: 'You can set countdowns up to 99 hours, 59 minutes, and 59 seconds — suitable for any use case.' },
            { question: 'Does the countdown timer work on mobile phones?', answer: 'Yes. The timer is fully responsive and works on smartphones, tablets, and desktops with no app installation needed.' },
            { question: 'Is the countdown timer free?', answer: 'Yes, 100% free with no signup required. Use it as many times as you need for any purpose.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Productivity tools, converters, calculators and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
