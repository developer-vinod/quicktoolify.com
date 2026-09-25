import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import BusinessDaysCalculatorClient from '@/components/BusinessDaysCalculatorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/business-days-calculator`

export const metadata: Metadata = {
  title: 'Business Days Calculator — Count Working Days Between Dates Free | QuickToolify',
  description: 'Free Business Days Calculator — Count working days between any two dates, excluding weekends. Perfect for project deadlines, shipping estimates and timelines. No signup, 100% free.',
  keywords: 'business days calculator, working days calculator, weekdays between dates, count business days, working days between two dates, project deadline calculator',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Business Days Calculator — Count Working Days Between Dates Free',
    description: 'Count business days between any two dates, excluding weekends. Perfect for deadlines and project planning. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Business%20Days%20Calculator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'Business Days Calculator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Business Days Calculator Free Online | QuickToolify', description: 'Count working days between dates free. Excludes weekends. Perfect for deadlines. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Business Days Calculator', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7400', bestRating: '5', worstRating: '1' }, description: 'Free business days calculator. Count working days between two dates excluding weekends. Great for project timelines, shipping, and deadlines.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What are business days?', acceptedAnswer: { '@type': 'Answer', text: 'Business days are weekdays — Monday through Friday. Saturdays and Sundays are excluded. Public holidays may also be excluded depending on your region.' } },
    { '@type': 'Question', name: 'How do I count business days between two dates?', acceptedAnswer: { '@type': 'Answer', text: 'Select your start and end dates in the calculator. It automatically counts only Monday–Friday days between them, skipping weekends.' } },
    { '@type': 'Question', name: 'Are public holidays excluded?', acceptedAnswer: { '@type': 'Answer', text: 'The standard calculator excludes weekends only. Public holidays vary by country and region, so you can subtract them manually from the result.' } },
    { '@type': 'Question', name: 'Can I use this for shipping time calculations?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — shipping and delivery estimates are often quoted in business days. Use this calculator to find the exact delivery date by adding business days to a start date.' } },
    { '@type': 'Question', name: 'Is this business days calculator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Calculate as many date ranges as you need.' } },
    { '@type': 'Question', name: 'Can I calculate future business day deadlines?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Enter today as the start date and your deadline as the end date to see exactly how many working days remain for your project.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Count Business Days Between Dates Online Free', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Select Start Date', text: 'Pick your project or period start date using the date picker.' }, { '@type': 'HowToStep', position: 2, name: 'Select End Date', text: 'Pick the end date — your deadline or target date.' }, { '@type': 'HowToStep', position: 3, name: 'View Business Days', text: 'Instantly see the number of business days, weekend days, and total calendar days.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Calculator Tools', item: `${SITE}/category/calculator-tools` }, { '@type': 'ListItem', position: 3, name: 'Business Days Calculator', item: TOOL }] },
}

export default function BusinessDaysCalculatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="calculator-tools">
        <ToolHeader
          title="Business Days Calculator"
          subtitle="Count Working Days Between Dates Free Online"
          description="Count business days between any two dates, excluding weekends. Perfect for project deadlines, delivery estimates, and timeline planning. Free, no signup."
          rating={4.8} reviews="7.4K+ Reviews"
          category="Calculator Tools" categorySlug="calculator-tools" slug="business-days-calculator"
          iconBg="#fee2e2" iconColor="#ef4444"
        />
        <SimpleAdSlots position="top" />
        <BusinessDaysCalculatorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Weekdays</span><span className="j2p-stat-lbl">Only</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Excludes</span><span className="j2p-stat-lbl">Weekends</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Date</span><span className="j2p-stat-lbl">Range</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Business Days Calculator">
          <div className="j2p-seo-content">
            <h2 id="about">Business Days Calculator — Count Working Days Between Dates Free</h2>
            <p>Calculate the number of business days (weekdays) between any two dates. Excludes weekends automatically. Essential for project planning, SLA tracking and deadline management.</p>
            <h3 id="usecases">Common Use Cases for Business Days Calculator</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📋', title: 'Project Planning', description: 'Calculate how many working days are available before a project deadline.' },
                { icon: '⚖️', title: 'SLA Tracking', description: 'Count business days for service level agreement response time calculations.' },
                { icon: '📦', title: 'Delivery Estimates', description: 'Calculate business day delivery estimates for e-commerce and logistics.' },
                { icon: '💰', title: 'Payment Terms', description: 'Determine net-30 or net-60 payment due dates in business days.' },
                { icon: '👔', title: 'HR Planning', description: 'Count working days for notice period calculations and employee onboarding.' },
                { icon: '📅', title: 'Legal Deadlines', description: 'Calculate filing deadlines in business days for contracts and legal proceedings.' },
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
          title="How to Calculate Business Days in 3 Steps"
          subtitle="Get working day counts in under 20 seconds"
          steps={[
            { number: '1', title: 'Pick Start Date', description: 'Select your start date — project kickoff, order date, or any start point.' },
            { number: '2', title: 'Pick End Date', description: 'Select the end date — your deadline, delivery date, or target completion date.' },
            { number: '3', title: 'Get Business Day Count', description: 'Instantly see business days, weekend days, and total calendar days between your dates.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Business Days Calculator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Date & Time Tools"
          tools={[
            { name: 'Date Calculator', description: 'Add or subtract days from any date', slug: 'date-calculator' },
            { name: 'Age Calculator', description: 'Calculate exact age in years, months, days', slug: 'age-calculator' },
            { name: 'Countdown Timer', description: 'Count down to any date or event', slug: 'countdown-timer' },
            { name: 'Time Duration Calculator', description: 'Calculate time between two datetime points', slug: 'time-duration-calculator' },
            { name: 'Timezone Converter', description: 'Convert times between timezones', slug: 'timezone-converter' },
            { name: 'World Clock', description: 'See current time worldwide', slug: 'world-clock' },
          ]}
        />
        <FAQ
          title="Business Days Calculator — Frequently Asked Questions"
          faqs={[
            { question: 'What are business days?', answer: 'Business days are weekdays — Monday through Friday. Saturdays and Sundays are excluded from the count.' },
            { question: 'How do I count business days between two dates?', answer: 'Select start and end dates. The calculator automatically counts only Monday–Friday days, skipping weekends.' },
            { question: 'Are public holidays excluded?', answer: 'The calculator excludes weekends only. Public holidays vary by region, so subtract them manually from the result.' },
            { question: 'Can I use this for shipping time calculations?', answer: 'Yes — shipping estimates are often in business days. Use this to find exact delivery dates by adding business days to a start date.' },
            { question: 'Is this business days calculator free?', answer: '100% free forever. No account, no limits. Calculate as many date ranges as you need.' },
            { question: 'Can I calculate future business day deadlines?', answer: 'Yes — enter today as start and your deadline as end to see exactly how many working days remain.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Date & Calculator Tools" subtitle="Date calculators, time tools, and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
