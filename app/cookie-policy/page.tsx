import { Metadata } from 'next'
import Link from 'next/link'

const SITE = 'https://www.quicktoolify.com'
const LAST_UPDATED = 'June 23, 2026'

export const metadata: Metadata = {
  title: 'Cookie Policy — QuickToolify',
  description: 'QuickToolify Cookie Policy. Learn what cookies we use, why we use them, and how you can control them. We use minimal cookies to keep our tools free.',
  alternates: { canonical: `${SITE}/cookie-policy` },
  openGraph: {
    title: 'Cookie Policy — QuickToolify',
    description: 'Learn about the minimal cookies QuickToolify uses to keep our tools free.',
    type: 'website', url: `${SITE}/cookie-policy`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'Cookie Policy' }],
  },
  robots: { index: true, follow: true },
}

const cookieTypes = [
  {
    type: 'Essential Cookies',
    purpose: 'Required for the website to function. Cannot be disabled.',
    examples: 'Session state, security tokens',
    duration: 'Session',
    canDisable: false,
  },
  {
    type: 'Analytics Cookies',
    purpose: 'Help us understand how users interact with our tools (Google Analytics 4).',
    examples: '_ga, _gid, _gat',
    duration: '2 years',
    canDisable: true,
  },
  {
    type: 'Advertising Cookies',
    purpose: 'Used by our ad partners to show relevant ads and sustain the free service.',
    examples: 'Ad network cookies from our partners',
    duration: 'Varies by partner',
    canDisable: true,
  },
  {
    type: 'Preference Cookies',
    purpose: 'Remember your settings and preferences (e.g., tool options).',
    examples: 'localStorage items for tool preferences',
    duration: 'Persistent',
    canDisable: true,
  },
]

const sections = [
  {
    title: '1. What Are Cookies?',
    content: `Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners.

Local storage and session storage are similar technologies used by modern web applications to store data in your browser.`,
  },
  {
    title: '2. How We Use Cookies',
    content: `QuickToolify uses a minimal number of cookies to:
• Keep the platform running (essential cookies)
• Understand how our tools are used to improve them (analytics)
• Display relevant advertisements to sustain our free service (advertising)
• Remember your tool preferences between visits (preferences)

We do NOT use cookies to:
• Track your personal identity
• Build detailed personal profiles
• Sell your data to third parties`,
  },
  {
    title: '3. Third-Party Cookies',
    content: `Some cookies on QuickToolify are set by third-party services we use:

Google Analytics — measures how users navigate our platform. Data is aggregated and anonymous. Google's privacy policy applies: policies.google.com/privacy

Ad Networks — our advertising partners may set cookies to serve relevant ads. These partners operate under industry privacy standards including the IAB Transparency and Consent Framework.`,
  },
  {
    title: '4. Managing Your Cookies',
    content: `You have full control over cookies:

Browser Settings: All modern browsers allow you to view, delete, and block cookies. See your browser's help documentation for instructions.

Google Analytics Opt-Out: Install the Google Analytics Opt-out Browser Add-on at tools.google.com/dlpage/gaoptout

Ad Preferences: Opt out of personalized advertising at optout.networkadvertising.org or your browser's privacy settings.

Note: Disabling essential cookies may affect the functionality of some tools.`,
  },
  {
    title: '5. Cookie Duration',
    content: `Session cookies — deleted automatically when you close your browser.
Persistent cookies — remain until their expiry date or until you delete them manually.

Our analytics cookies (Google Analytics) expire after 2 years. Advertising cookies vary by partner.`,
  },
  {
    title: '6. Updates to This Policy',
    content: `We may update this Cookie Policy as our services evolve or regulations change. The "Last Updated" date at the top of this page reflects the most recent revision.`,
  },
  {
    title: '7. Contact',
    content: `For questions about our cookie usage:
📧 contact@quicktoolify.com
🔗 quicktoolify.com/contact`,
  },
]

export default function CookiePolicyPage() {
  return (
    <main className="legal-page">
      <div className="legal-container">
        <div className="legal-header">
          <nav className="legal-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <span>Cookie Policy</span>
          </nav>
          <div className="legal-badge legal-badge-yellow">🍪 Cookie Policy</div>
          <h1 className="legal-title">Cookie Policy</h1>
          <p className="legal-subtitle">
            We use a minimal set of cookies to keep QuickToolify free and functional.
            Here is exactly what we use and why.
          </p>
          <p className="legal-updated">Last Updated: {LAST_UPDATED}</p>
        </div>

        {/* Cookie table */}
        <div className="cookie-table-wrap">
          <h2 className="cookie-table-title">Cookies We Use</h2>
          <div className="cookie-table">
            <div className="cookie-table-header">
              <span>Type</span><span>Purpose</span><span>Duration</span><span>Can Disable</span>
            </div>
            {cookieTypes.map((c, i) => (
              <div key={i} className="cookie-table-row">
                <span className="cookie-type">{c.type}</span>
                <span className="cookie-purpose">{c.purpose}<br /><small>{c.examples}</small></span>
                <span className="cookie-duration">{c.duration}</span>
                <span className={`cookie-disable ${c.canDisable ? 'cookie-yes' : 'cookie-no'}`}>
                  {c.canDisable ? '✅ Yes' : '❌ Required'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="legal-sections">
          {sections.map((s, i) => (
            <div key={i} className="legal-section">
              <h2 className="legal-section-title">{s.title}</h2>
              <div className="legal-section-content">
                {s.content.split('\n').map((line, j) => (
                  <p key={j} className={line.startsWith('•') ? 'legal-bullet' : ''}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="legal-footer-links">
          <Link href="/privacy">Privacy Policy →</Link>
          <Link href="/terms">Terms of Service →</Link>
          <Link href="/disclaimer">Disclaimer →</Link>
          <Link href="/contact">Contact →</Link>
        </div>
      </div>
    </main>
  )
}
