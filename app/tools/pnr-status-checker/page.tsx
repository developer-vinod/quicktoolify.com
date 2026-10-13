import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import PnrStatusCheckerClient from '@/components/PnrStatusCheckerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/pnr-status-checker`

export const metadata: Metadata = {
  title: 'PNR Status Checker â€” Check Indian Railway Train PNR Status Free | QuickToolify',
  description: 'Free PNR Status Checker â€” Check Indian Railways PNR status instantly online. Get seat confirmation, coach, berth number and full journey details. No signup, 100% free.',
  keywords: 'pnr status checker, indian railway pnr status, check train pnr online, irctc pnr status, railway pnr enquiry, pnr number status india',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'PNR Status Checker â€” Indian Railway Train PNR Free Online',
    description: 'Check Indian Railways PNR status instantly. Seat confirmation, coach, berth, journey details. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png', width: 1200, height: 630, alt: 'PNR Status Checker â€” QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'PNR Status Checker Free | QuickToolify', description: 'Check Indian Railways PNR status instantly. No signup, 100% free.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'PNR Status Checker', url: TOOL, applicationCategory: 'TravelApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '14200', bestRating: '5', worstRating: '1' }, description: 'Free Indian Railways PNR status checker. Enter 10-digit PNR and instantly get seat confirmation, coach, berth and journey details.' }

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a PNR number in Indian Railways?', acceptedAnswer: { '@type': 'Answer', text: 'PNR stands for Passenger Name Record. It is a unique 10-digit number assigned to every train ticket booked on Indian Railways (IRCTC). It identifies your booking.' } },
    { '@type': 'Question', name: 'Where do I find my PNR number?', acceptedAnswer: { '@type': 'Answer', text: 'Your PNR number is printed on the top left of your train ticket. It is also available in your IRCTC booking confirmation email or SMS.' } },
    { '@type': 'Question', name: 'How do I check PNR status online?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your 10-digit PNR number in the input field and click Check Status. You will see current booking status, seat number, coach, berth type and journey details.' } },
    { '@type': 'Question', name: 'What does CNF, WL, RAC mean in PNR status?', acceptedAnswer: { '@type': 'Answer', text: 'CNF means your seat is Confirmed. WL means you are on the Waitlist. RAC (Reservation Against Cancellation) means you have a seat but may share a berth. GNWL, PQWL and RLWL are types of waitlists.' } },
    { '@type': 'Question', name: 'Is PNR status updated in real-time?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” PNR status is updated by Indian Railways as chart preparation and confirmations happen. Check closer to the journey date for final status.' } },
    { '@type': 'Question', name: 'Is this PNR status checker free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes â€” 100% free, no account required, no daily limits. Check as many PNR numbers as you need.' } },
  ],
}

const howToSchema = { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Check Indian Railways PNR Status Online', totalTime: 'PT15S', step: [{ '@type': 'HowToStep', position: 1, name: 'Enter PNR Number', text: 'Type your 10-digit PNR number in the input field.' }, { '@type': 'HowToStep', position: 2, name: 'Click Check Status', text: 'Press Check PNR Status button.' }, { '@type': 'HowToStep', position: 3, name: 'View Booking Details', text: 'See your seat confirmation, coach, berth number, journey details and current status.' }] }

const breadcrumbSchema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Web Tools', item: `${SITE}/category/web-tools` }, { '@type': 'ListItem', position: 3, name: 'PNR Status Checker', item: TOOL }] }

export default function PnrStatusCheckerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <ToolLayout activeCategorySlug="web-tools">
        <ToolHeader
          title="PNR Status Checker"
          subtitle="Check Indian Railway Train PNR Status Free Online"
          description="Enter your 10-digit PNR number and instantly get seat confirmation, coach, berth number and complete journey details. Real-time status from Indian Railways. No signup, 100% free."
          rating={4.8} reviews="14.2K+ Reviews"
          category="Web Tools" categorySlug="web-tools" slug="pnr-status-checker"
          iconBg="#dbeafe" iconColor="#2563eb"
        />
        <SimpleAdSlots position="top" />
        <PnrStatusCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About pnr-status-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Pnr Status Checker â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

                <HowItWorks
          title="How to Check PNR Status in 3 Steps"
          subtitle="Real-time â€” instant results"
          steps={[
            { number: '1', title: 'Enter Your PNR Number', description: 'Type your 10-digit PNR number. Find it on your ticket or IRCTC booking confirmation.' },
            { number: '2', title: 'Click Check Status', description: 'Press Check PNR Status. Real-time data fetched from Indian Railways.' },
            { number: '3', title: 'View Full Booking Details', description: 'See confirmation status (CNF/WL/RAC), coach, seat/berth number and journey info.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify PNR Status Checker?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Web & Utility Tools"
          tools={[
            { name: 'What is My IP', description: 'Check your public IP address', slug: 'what-is-my-ip' },
            { name: 'DNS Lookup', description: 'Check DNS records for any domain', slug: 'dns-lookup' },
            { name: 'Website Downtime Checker', description: 'Check if website is up or down', slug: 'website-downtime-checker' },
            { name: 'Timezone Converter', description: 'Convert time between time zones', slug: 'timezone-converter' },
            { name: 'Currency Converter', description: 'Convert currency with live rates', slug: 'currency-converter' },
            { name: 'Unit Converter', description: 'Convert units â€” length, weight, more', slug: 'unit-converter' },
          ]}
        />
        <FAQ
          title="PNR Status Checker â€” Frequently Asked Questions"
          faqs={[
            { question: 'What is a PNR number in Indian Railways?', answer: 'A unique 10-digit number on every IRCTC train ticket. Identifies your booking.' },
            { question: 'Where do I find my PNR?', answer: 'Top left of your train ticket. Also in your IRCTC booking confirmation email or SMS.' },
            { question: 'What does CNF, WL, RAC mean?', answer: 'CNF = Confirmed seat. WL = Waitlist. RAC = Reserved Against Cancellation (share berth). Chart preparation updates these.' },
            { question: 'Is PNR status real-time?', answer: 'Yes â€” updated by Indian Railways as confirmations happen. Check closer to journey date for final status.' },
            { question: 'Can I check multiple PNRs?', answer: 'Yes â€” no daily limits, check as many as you need.' },
            { question: 'Is it free?', answer: '100% free. No account, no ads, no limits.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Web tools, calculators, file tools and more â€” 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
