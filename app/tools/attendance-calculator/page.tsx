import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AttendanceCalculatorClient from '@/components/AttendanceCalculatorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/attendance-calculator`

export const metadata: Metadata = {
  title: 'Attendance Calculator — Track Attendance Percentage Free Online | QuickToolify',
  description: 'Free Attendance Calculator — Calculate your attendance percentage instantly. Check if you meet the 75% requirement, see days needed, track student attendance. No signup, 100% free.',
  keywords: 'attendance calculator, percentage attendance calculator, student attendance tracker, attendance percentage, 75% attendance requirement, how many days needed attendance',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Attendance Calculator — Track Attendance Percentage Free Online',
    description: 'Calculate attendance percentage instantly. Check 75% requirement and see how many more days you need. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Attendance%20Calculator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'Attendance Calculator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Attendance Calculator Free Online | QuickToolify', description: 'Calculate attendance percentage free. Check 75% requirement instantly. No signup required.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Attendance Calculator', url: TOOL, applicationCategory: 'EducationApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '6200', bestRating: '5', worstRating: '1' }, description: 'Free attendance calculator. Calculate attendance percentage, check 75% requirement, and see how many days needed to meet the minimum standard.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I calculate my attendance percentage?', acceptedAnswer: { '@type': 'Answer', text: 'Divide the number of days present by total class days and multiply by 100. For example, 60 days present out of 80 total = 75%. Our calculator does this automatically.' } },
    { '@type': 'Question', name: 'Why is 75% the minimum attendance requirement?', acceptedAnswer: { '@type': 'Answer', text: 'Most educational institutions set 75% as the minimum because students who miss more than 25% of classes typically lack sufficient exposure to course material to pass exams.' } },
    { '@type': 'Question', name: 'How many more days do I need to reach 75%?', acceptedAnswer: { '@type': 'Answer', text: 'The calculator automatically shows how many additional days of attendance you need to reach exactly 75% if you are currently below the threshold.' } },
    { '@type': 'Question', name: 'Is this attendance calculator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Calculate attendance for any number of days.' } },
    { '@type': 'Question', name: 'Can I track attendance for a whole semester?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, simply enter the total number of classes held in the semester and the number you attended. The tool calculates your semester attendance percentage.' } },
    { '@type': 'Question', name: 'What if my institution uses a different minimum threshold?', acceptedAnswer: { '@type': 'Answer', text: 'While the standard is 75%, many institutions use 80% or 85%. You can manually calculate from the percentage shown and compare to your institution\'s specific requirement.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Calculate Attendance Percentage Online Free', totalTime: 'PT20S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter Total Days', text: 'Input the total number of class days or working days in the period.' }, { '@type': 'HowToStep', position: 2, name: 'Enter Days Present', text: 'Input the number of days you were actually present using the slider or number field.' }, { '@type': 'HowToStep', position: 3, name: 'View Results', text: 'See your attendance percentage, pass/fail status, and how many more days you need to reach 75%.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Calculator Tools', item: `${SITE}/category/calculator-tools` }, { '@type': 'ListItem', position: 3, name: 'Attendance Calculator', item: TOOL }] },
}

export default function AttendanceCalculatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="calculator-tools">
        <ToolHeader
          title="Attendance Calculator"
          subtitle="Track Attendance Percentage Free Online"
          description="Calculate your attendance percentage instantly. Check the 75% requirement and see exactly how many more days you need. Free, no signup."
          rating={4.8} reviews="6.2K+ Reviews"
          category="Calculator Tools" categorySlug="calculator-tools" slug="attendance-calculator"
          iconBg="#fee2e2" iconColor="#ef4444"
        />
        <SimpleAdSlots position="top" />
        <AttendanceCalculatorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">%</span><span className="j2p-stat-lbl">Attendance</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Classes</span><span className="j2p-stat-lbl">Needed</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Target</span><span className="j2p-stat-lbl">Setting</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Attendance Calculator">
          <div className="j2p-seo-content">
            <h2 id="about">Attendance Calculator — Calculate Attendance Percentage Free Online</h2>
            <p>Calculate your current attendance percentage and find out how many more classes you need to attend to reach your target. Used by students to track eligibility.</p>
            <h3 id="usecases">Common Use Cases for Attendance Calculator</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎓', title: 'Student Tracking', description: 'Calculate if you have the minimum 75% attendance required by your college.' },
                { icon: '📋', title: 'Class Planning', description: 'Find out exactly how many classes you can miss without falling below threshold.' },
                { icon: '🏫', title: 'Teacher Tool', description: 'Calculate class-wide attendance percentages for reporting purposes.' },
                { icon: '📊', title: 'Progress Check', description: 'Monitor attendance weekly to stay on track throughout the semester.' },
                { icon: '⚠️', title: 'Early Warning', description: 'Get warned early if you are approaching the minimum attendance cutoff.' },
                { icon: '📅', title: 'Semester Planning', description: 'Plan leaves and absences strategically while maintaining required attendance.' },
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
          title="How to Calculate Attendance in 3 Steps"
          subtitle="Get your percentage in under 20 seconds"
          steps={[
            { number: '1', title: 'Enter Total Days', description: 'Input the total number of class days or working days in the period you want to calculate.' },
            { number: '2', title: 'Enter Days Present', description: 'Input the number of days you actually attended using the slider or number input field.' },
            { number: '3', title: 'View Your Results', description: 'See your attendance percentage, whether you meet the 75% threshold, and how many extra days you need.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Attendance Calculator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Calculator & Date Tools"
          tools={[
            { name: 'Age Calculator', description: 'Calculate exact age from date of birth', slug: 'age-calculator' },
            { name: 'Date Calculator', description: 'Add or subtract days from any date', slug: 'date-calculator' },
            { name: 'Business Days Calculator', description: 'Count working days between dates', slug: 'business-days-calculator' },
            { name: 'Time Duration Calculator', description: 'Calculate time between two dates', slug: 'time-duration-calculator' },
            { name: 'Countdown Timer', description: 'Count down to any date or event', slug: 'countdown-timer' },
            { name: 'Unix Timestamp Converter', description: 'Convert Unix timestamps instantly', slug: 'unix-timestamp-converter' },
          ]}
        />
        <FAQ
          title="Attendance Calculator — Frequently Asked Questions"
          faqs={[
            { question: 'How do I calculate my attendance percentage?', answer: 'Divide days present by total days and multiply by 100. E.g., 60 present out of 80 total = 75%. Our tool does this automatically.' },
            { question: 'Why is 75% the minimum attendance requirement?', answer: 'Most institutions use 75% because missing more than 25% of classes typically means insufficient exposure to course material.' },
            { question: 'How many more days do I need to reach 75%?', answer: 'The calculator automatically shows the exact number of additional days needed if you are currently below 75%.' },
            { question: 'Is this attendance calculator free?', answer: '100% free forever. No account, no watermark, no limits. Calculate attendance for any period.' },
            { question: 'Can I calculate attendance for a full semester?', answer: 'Yes — enter total semester classes and classes attended. The tool gives your full semester attendance percentage instantly.' },
            { question: 'What if my institution uses 80% as the minimum?', answer: 'Compare your calculated percentage to whatever threshold your institution uses. The percentage shown is accurate regardless of the minimum requirement.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Calculator & Utility Tools" subtitle="Date tools, time tools, math calculators and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
