import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AgeCalculatorClient from '@/components/AgeCalculatorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import RelatedBlogPosts from '@/components/RelatedBlogPosts'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/age-calculator`

export const metadata: Metadata = {
  title: 'Age Calculator — Calculate Exact Age Online Free | QuickToolify',
  description: 'Free Age Calculator Online — Calculate your exact age in years, months, days, hours and seconds from your date of birth. Find days until next birthday. No signup, instant results.',
  keywords: 'age calculator, calculate age online, how old am i, age calculator free, birthday age calculator, exact age calculator, age from date of birth',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Age Calculator — Calculate Exact Age Online Free',
    description: 'Calculate exact age in years, months, days, hours & seconds. Find days until next birthday. Free, instant, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Age%20Calculator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'Age Calculator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Free Age Calculator Online | QuickToolify', description: 'Calculate exact age in years, months, days, hours from birth date. Days until next birthday too. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Age Calculator', url: TOOL, applicationCategory: 'UtilityApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '15200', bestRating: '5', worstRating: '1' }, description: 'Free online age calculator. Calculate exact age in years, months, days, hours and seconds from date of birth. Find days until next birthday.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I calculate my exact age?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your date of birth and click Calculate. The calculator shows your exact age in years, months, days, hours, minutes and seconds instantly.' } },
    { '@type': 'Question', name: 'How old am I if I was born in [year]?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your birth year in the age calculator. It automatically computes your current age based on today\'s date, accounting for leap years and month differences.' } },
    { '@type': 'Question', name: 'Is this age calculator accurate?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — accurate to the second. Uses your device\'s current time and your entered birthdate. Accounts for leap years and variable month lengths.' } },
    { '@type': 'Question', name: 'Can I find out how many days until my next birthday?', acceptedAnswer: { '@type': 'Answer', text: 'Yes! The age calculator shows exactly how many days remain until your next birthday alongside your current age.' } },
    { '@type': 'Question', name: 'Is my birthdate stored or uploaded?', acceptedAnswer: { '@type': 'Answer', text: 'No — all calculations happen entirely in your browser. Your birthdate is never sent to our servers. 100% private.' } },
    { '@type': 'Question', name: 'Can I calculate someone else\'s age?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — enter any birthdate. Works for calculating ages of family, friends, celebrities, historical figures — any date of birth.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Calculate Exact Age Online', totalTime: 'PT10S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter Your Birthdate', text: 'Click the date field and select or type your date of birth.' }, { '@type': 'HowToStep', position: 2, name: 'Click Calculate', text: 'Press the Calculate Age button to instantly compute your age.' }, { '@type': 'HowToStep', position: 3, name: 'View Full Age Breakdown', text: 'See your exact age in years, months, days, hours and seconds — plus days until your next birthday.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Calculator Tools', item: `${SITE}/category/calculator-tools` }, { '@type': 'ListItem', position: 3, name: 'Age Calculator', item: TOOL }] },
}

export default function AgeCalculatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="calculator-tools">
        <ToolHeader
          title="Age Calculator"
          subtitle="Calculate Exact Age Online — Years, Months, Days, Hours"
          description="Find your exact age from date of birth in seconds. Calculates years, months, days, hours and next birthday countdown. No signup, 100% free."
          rating={4.9} reviews="15.2K+ Reviews"
          category="Calculator Tools" categorySlug="calculator-tools" slug="age-calculator"
          iconBg="#fee2e2" iconColor="#ef4444"
        />
        <SimpleAdSlots position="top" />
        <AgeCalculatorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Accurate</span><span className="j2p-stat-lbl">to the Second</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Result</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Leap Year</span><span className="j2p-stat-lbl">Aware</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Age Calculator">
          <div className="j2p-seo-content">
            <h2 id="about">Age Calculator — Calculate Exact Age in Years, Months &amp; Days Free</h2>
            <p>Calculate exact age from any date of birth instantly. Get breakdown in years, months, days, hours and seconds. Also shows days until next birthday.</p>
            <h3 id="usecases">Common Use Cases for Age Calculator</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎂', title: 'Birthday Tracking', description: 'Find out exactly how many days until your next birthday or anniversary.' },
                { icon: '📋', title: 'Official Forms', description: 'Know your exact age in years and months for visa, bank or government forms.' },
                { icon: '👶', title: 'Baby Age', description: "Track a baby's age in weeks and months during early development stages." },
                { icon: '🎓', title: 'Student Records', description: 'Calculate student age for school admission eligibility checks.' },
                { icon: '⚖️', title: 'Legal Purposes', description: 'Verify age for legal documents, insurance and age-restricted services.' },
                { icon: '📅', title: 'Historical Dates', description: 'Calculate how long ago a historical event occurred or how old a document is.' },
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
          title="How to Calculate Your Age in 3 Steps"
          subtitle="Instant result — accurate to the second"
          steps={[
            { number: '1', title: 'Enter Your Date of Birth', description: 'Click the date picker and select your birthdate. You can also type it manually.' },
            { number: '2', title: 'Click Calculate Age', description: 'Press Calculate to instantly compute your exact age from birth to today.' },
            { number: '3', title: 'View Age Breakdown', description: 'See exact years, months, days, hours and seconds — plus days until your next birthday.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Age Calculator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Calculator Tools"
          tools={[
            { name: 'Date Calculator', description: 'Calculate days between two dates', slug: 'date-calculator' },
            { name: 'Business Days Calculator', description: 'Count working days between dates', slug: 'business-days-calculator' },
            { name: 'Time Duration Calculator', description: 'Calculate hours and minutes between times', slug: 'time-duration-calculator' },
            { name: 'Countdown Timer', description: 'Countdown to any future event', slug: 'countdown-timer' },
            { name: 'Timezone Converter', description: 'Convert time between time zones', slug: 'timezone-converter' },
            { name: 'World Clock', description: 'Check current time worldwide', slug: 'world-clock' },
          ]}
        />
        <FAQ
          title="Age Calculator — Frequently Asked Questions"
          faqs={[
            { question: 'How do I calculate my exact age?', answer: 'Enter your date of birth and click Calculate. Get exact age in years, months, days, hours and seconds instantly.' },
            { question: 'Is this age calculator accurate?', answer: 'Yes — accurate to the second. Uses your device clock and accounts for leap years and variable month lengths.' },
            { question: 'Can I find days until my next birthday?', answer: 'Yes! The calculator shows exactly how many days remain until your next birthday alongside your current age.' },
            { question: 'Can I calculate someone else\'s age?', answer: 'Yes — enter any date of birth. Works for family, friends, celebrities, historical figures.' },
            { question: 'Is my birthdate private?', answer: 'Completely private. All calculations run in your browser — never sent to any server.' },
            { question: 'What if my birthday has not occurred yet this year?', answer: 'The calculator handles this automatically — it shows your correct age and days remaining until your next birthday.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />
        <RelatedBlogPosts toolSlug="age-calculator" toolCategory="calculator-tools" />


        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Calculators, date tools, image tools, PDF tools and more — 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
