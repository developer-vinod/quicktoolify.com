import { Metadata } from 'next'
import Link from 'next/link'

const SITE = 'https://www.quicktoolify.com'
const LAST_UPDATED = 'October 20, 2026'

export const metadata: Metadata = {
  title: 'Privacy Policy — QuickToolify',
  description: 'Learn how QuickToolify, Google Analytics, advertising and individual tool providers may process data.',
  alternates: { canonical: `${SITE}/privacy` },
  openGraph: {
    title: 'Privacy Policy — QuickToolify',
    description: 'Information about analytics, advertising and data handling for individual tools.',
    type: 'website', url: `${SITE}/privacy`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'Privacy Policy' }],
  },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: '1. Data processed by the website and its providers',
    content: `QuickToolify uses Google Analytics to measure website usage and Google AdSense to serve advertisements. These services may process information through cookies or similar technologies under their own privacy terms. Individual tools may also use additional providers; consult the tool page before submitting data. This policy does not claim that the website is free of tracking or third-party processing.`,
  },
  {
    title: '2. Files You Upload',
    content: `File processing depends on the individual tool. Some tools process data in your browser; others may send inputs to QuickToolify servers or an external provider. The tool page should describe supported inputs and any relevant limits. Do not submit sensitive files unless you have reviewed the processing and retention information for that tool and its providers.`,
  },
  {
    title: '3. Cookies & Local Storage',
    content: `Google Analytics and Google AdSense may use cookies or similar technologies for analytics and advertising. Their processing is governed by Google's policies and settings. Check the available cookie and advertising controls in your browser and Google account.`,
  },
  {
    title: '4. Analytics',
    content: `We use Google Analytics 4 to measure website usage. Google may process data under its own policies and settings; QuickToolify cannot promise that analytics data is anonymous or that individual users cannot be distinguished by the provider.

See Google's Privacy Policy at policies.google.com/privacy and review the analytics controls available in your browser.`,
  },
  {
    title: '5. Advertising',
    content: `QuickToolify is free to use and supported by advertising. We use Google AdSense to display ads. Google AdSense may use cookies and web beacons to serve ads based on your prior visits to our website or other websites on the internet.

Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to QuickToolify and/or other sites on the internet. You may opt out of personalized advertising by visiting Google's Ad Settings at https://www.google.com/settings/ads.

We also adhere to the Google Publisher Policies and Google Publisher Restrictions. Our ad placements follow the Better Ads Standards — we do not use pop-ups, pop-unders, or any intrusive ad formats.`,
  },
  {
    title: '6. Third-Party Services',
    content: `QuickToolify may use the following third-party services, depending on the page or tool:
• Google Analytics — for usage analytics (policies.google.com/privacy)
• Google AdSense — for displaying advertisements (policies.google.com/technologies/ads)
• Cloudinary — for image delivery and, where used, image processing. Review the relevant tool flow for data handling details.
• Vercel — for hosting (subject to Vercel's Privacy Policy)

Each service has its own privacy policy which governs their data practices.`,
  },
  {
    title: '7. Children\'s Privacy',
    content: `QuickToolify is not directed to children under the age of 13. If you believe a child has provided personal information, contact us at privacy@quicktoolify.com so we can review the request.`,
  },
  {
    title: '8. Data Security',
    content: `QuickToolify uses HTTPS for connections to the website. Data handling and retention for server-processed files can vary by tool and provider; check the relevant tool details before submitting data.`,
  },
  {
    title: '9. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. When we do, we will update the "Last Updated" date at the top of this page. Continued use of QuickToolify after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: '10. Contact Us',
    content: `If you have questions about this Privacy Policy, contact us at:
📧 contact@quicktoolify.com
🔗 quicktoolify.com/contact`,
  },
]

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <div className="legal-container">
        {/* Header */}
        <div className="legal-header">
          <nav className="legal-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <span>Privacy Policy</span>
          </nav>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">
            QuickToolify uses analytics and advertising services, and individual tools may process inputs differently. Review the notes below and each tool's page before submitting data.
          </p>
          <p className="legal-updated">Last Updated: {LAST_UPDATED}</p>
        </div>

        {/* Quick summary */}
        <div className="legal-summary">
          <h2 className="legal-summary-title">⚡ Quick Summary</h2>
          <div className="legal-summary-grid">
            {[
              { icon: 'ℹ️', text: 'Google Analytics measures website usage' },
              { icon: 'ℹ️', text: 'Google AdSense serves advertisements' },
              { icon: 'ℹ️', text: 'Data handling varies by tool and provider' },
              { icon: 'ℹ️', text: 'Review tool details before uploading data' },
              { icon: 'ℹ️', text: 'Third-party services have their own policies' },
              { icon: 'ℹ️', text: 'Avoid submitting sensitive files without checking retention details' },
            ].map((item, i) => (
              <div key={i} className="legal-summary-item">
                <span>{item.icon}</span> <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sections */}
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

        {/* Footer links */}
        <div className="legal-footer-links">
          <Link href="/terms">Terms of Service →</Link>
          <Link href="/faq">FAQ →</Link>
          <Link href="/contact">Contact Us →</Link>
        </div>
      </div>
    </main>
  )
}
