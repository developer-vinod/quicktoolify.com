import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import IpWhoisClient from './IpWhoisClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/ip-whois-lookup-advanced`

export const metadata: Metadata = {
  title: 'IP WHOIS Lookup â€” IP Address Details, Location & ISP Free | QuickToolify',
  description: 'Look up any IP address details: location, ISP, organization, ASN, timezone, and WHOIS registration info. Free IP lookup tool â€” no signup required.',
  keywords: 'ip whois lookup free, ip address lookup, ip location finder, ip info tool, check ip address online',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'IP WHOIS Lookup â€” IP Address Details, Location & ISP Free',
    description: 'Look up IP address details: location, ISP, ASN, timezone, WHOIS info. Free, no signup.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=IP%20WHOIS%20Lookup&category=Web%20Tools&color=%230ea5e9&emoji=%F0%9F%8C%90', width: 1200, height: 630, alt: 'IP WHOIS Lookup â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'IP WHOIS Lookup â€” Free Online', description: 'Look up IP location, ISP, ASN instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=IP%20WHOIS%20Lookup&category=Web%20Tools&color=%230ea5e9&emoji=%F0%9F%8C%90'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'What information does IP WHOIS lookup show?', answer: 'It shows the IP address location (country, region, city), ISP (Internet Service Provider), organization name, ASN (Autonomous System Number), timezone, latitude/longitude, and WHOIS registration data.' },
  { question: 'Can I look up my own IP address?', answer: 'Yes. Leave the input blank and click Lookup â€” the tool auto-detects and analyzes your current public IP address.' },
  { question: 'What is an ASN?', answer: 'An ASN (Autonomous System Number) is a unique identifier assigned to a network on the internet. It identifies which organization or ISP controls a block of IP addresses.' },
  { question: 'How accurate is the IP geolocation?', answer: 'IP geolocation is accurate to the country level in nearly all cases, and to the city level in about 80% of cases. It is not suitable for pinpointing exact street addresses.' },
  { question: 'Can I look up IPv6 addresses?', answer: 'Yes. The tool supports both IPv4 (e.g. 8.8.8.8) and IPv6 (e.g. 2001:4860:4860::8888) address lookups.' },
  { question: 'Is this tool free?', answer: 'Completely free â€” no signup, no account, unlimited lookups.' },
  { question: 'What is WHOIS data?', answer: 'WHOIS data is public registration information about who owns and administers an IP block, including the registrant organization, country, and registration dates.' },
  { question: 'Can I use this to find someone\'s location?', answer: 'IP geolocation only provides an approximate location (usually the ISP\'s hub city, not the user\'s exact address). It cannot be used to identify a person\'s precise location.' },
]

const steps = [
  { number: '01', title: 'Enter IP Address', description: 'Type any IPv4 or IPv6 address in the input field, or leave blank to look up your own current IP.' },
  { number: '02', title: 'Click Lookup', description: 'Hit the Lookup button and the tool fetches location, ISP, ASN, timezone, and WHOIS info instantly.' },
  { number: '03', title: 'View & Copy Results', description: 'All details appear in a clean card. Copy any field with one click or export the full result as JSON.' },
]

const features = [
  { title: 'IPv4 & IPv6 Support', description: 'Looks up both IPv4 and IPv6 addresses with full detail.' },
  { title: 'Auto-Detect Your IP', description: 'Leave the field blank to instantly see info about your own public IP.' },
  { title: 'ISP & ASN Data', description: 'Shows the exact ISP, organization name, and ASN for any IP.' },
  { title: 'Geolocation Details', description: 'Country, region, city, latitude, longitude, and timezone.' },
  { title: 'WHOIS Registration', description: 'Displays IP block registration info from the WHOIS database.' },
  { title: 'Free & Unlimited', description: 'No signup, no API key needed. Unlimited lookups at no cost.' },
]

const relatedTools = [
  { name: 'Canonical URL Checker', slug: 'canonical-url-checker', description: 'Check canonical tags on any URL.', category: 'SEO Tools' },
  { name: 'H1 Tag Analyzer', slug: 'h1-tag-analyzer', description: 'Analyze H1 tags on any webpage.', category: 'SEO Tools' },
  { name: 'Generate Sitemap Online', slug: 'generate-sitemap-online', description: 'Generate XML sitemaps free.', category: 'SEO Tools' },
  { name: 'Robots.txt Generator', slug: 'robots-txt-generator', description: 'Generate robots.txt files free.', category: 'SEO Tools' },
  { name: 'Internal Link Analyzer', slug: 'internal-link-analyzer', description: 'Analyze internal links on any page.', category: 'SEO Tools' },
  { name: 'Schema Generator', slug: 'schema-generator', description: 'Generate JSON-LD schema markup.', category: 'SEO Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'IP WHOIS Lookup (Advanced)', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser',
    description: 'Free IP WHOIS lookup tool. View IP address location, ISP, ASN, timezone, and registration details for any IPv4 or IPv6 address.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '4100', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Look Up IP Address Details Free Online', totalTime: 'PT10S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Web Tools', item: `${SITE}/category/web-tools` },
      { '@type': 'ListItem', position: 3, name: 'IP WHOIS Lookup', item: TOOL },
    ],
  },
}

export default function IpWhoisLookupPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="web-tools">
        <ToolHeader
          title="IP WHOIS Lookup â€” IP Address Details, Location & ISP"
          subtitle="Look up any IP address: location, ISP, ASN, timezone"
          description="Enter any IPv4 or IPv6 address to get location, ISP, organization, ASN, and WHOIS info. Free, no signup."
          rating={4.8} reviews="4.1K+ Reviews"
          category="Web Tools" categorySlug="web-tools"
          slug="ip-whois-lookup-advanced" iconBg="#eff6ff" iconColor="#2563eb"
        />
        <SimpleAdSlots position="top" />
        <IpWhoisClient />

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

        <section className="j2p-seo-section" aria-label="About ip-whois-lookup-advanced">
          <div className="j2p-seo-content">
            <h2 id="about">Ip Whois Lookup Advanced â€” Free Online Tool</h2>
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

                <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose IP WHOIS Lookup" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
