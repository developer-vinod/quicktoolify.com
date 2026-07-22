import { Metadata } from 'next'
import Link from 'next/link'

const SITE = 'https://www.quicktoolify.com'
const LAST_UPDATED = 'July 22, 2026'

export const metadata: Metadata = {
  title: 'Privacy Policy — QuickToolify',
  description: 'QuickToolify Privacy Policy. We do not collect personal data, sell your information, or require registration. Learn how we handle your data and files.',
  alternates: { canonical: `${SITE}/privacy` },
  openGraph: {
    title: 'Privacy Policy — QuickToolify',
    description: 'QuickToolify does not collect personal data or sell your information. 100% private.',
    type: 'website', url: `${SITE}/privacy`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'Privacy Policy' }],
  },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: '1. Information We Do NOT Collect',
    content: `QuickToolify is designed to work without any personal data collection. We do not:
• Require you to create an account or register
• Collect your name, email address, or phone number
• Store any files you upload or process
• Track your personal identity across sessions
• Sell, rent, or share your data with third parties`,
  },
  {
    title: '2. Files You Upload',
    content: `When you use tools that process files (images, PDFs, audio, video), those files are either:
• Processed entirely in your browser (client-side) — the file never leaves your device, or
• Temporarily uploaded to our server for processing and immediately deleted after your session ends.

We do not keep, analyze, or share uploaded files. All server-processed files are automatically deleted within minutes of processing.`,
  },
  {
    title: '3. Cookies & Local Storage',
    content: `We use minimal cookies and browser local storage for:
• Remembering your preferences (e.g., theme, tool settings)
• Analytics to understand how tools are used (aggregated, anonymous)
• Ad serving through our advertising partners

We do not use cookies to track you personally or build advertising profiles.`,
  },
  {
    title: '4. Analytics',
    content: `We use Google Analytics 4 to understand how users interact with QuickToolify. This data is:
• Aggregated and anonymous — we cannot identify individual users
• Used only to improve the platform and add better tools
• Subject to Google's Privacy Policy (policies.google.com/privacy)

You can opt out of Google Analytics using the Google Analytics Opt-out Browser Add-on.`,
  },
  {
    title: '5. Advertising',
    content: `QuickToolify is free to use and supported by advertising. We use Google AdSense to display ads. Google AdSense may use cookies and web beacons to serve ads based on your prior visits to our website or other websites on the internet.

Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to QuickToolify and/or other sites on the internet. You may opt out of personalized advertising by visiting Google's Ad Settings at https://www.google.com/settings/ads.

We also adhere to the Google Publisher Policies and Google Publisher Restrictions. Our ad placements follow the Better Ads Standards — we do not use pop-ups, pop-unders, or any intrusive ad formats.`,
  },
  {
    title: '6. Third-Party Services',
    content: `QuickToolify uses the following third-party services:
• Google Analytics — for usage analytics (policies.google.com/privacy)
• Google AdSense — for displaying advertisements (policies.google.com/technologies/ads)
• Cloudinary — for server-side image processing (files deleted after processing)
• Vercel — for hosting (subject to Vercel's Privacy Policy)

Each service has its own privacy policy which governs their data practices.`,
  },
  {
    title: '7. Children\'s Privacy',
    content: `QuickToolify does not knowingly collect any data from children under the age of 13. Our tools are general-purpose utilities suitable for all ages. If you believe a child has provided personal information, contact us at privacy@quicktoolify.com and we will delete it immediately.`,
  },
  {
    title: '8. Data Security',
    content: `While we do not collect personal data, we take security seriously:
• All connections to QuickToolify are encrypted via HTTPS (TLS)
• Server-processed files are stored in isolated, temporary storage
• We regularly review our security practices and third-party integrations`,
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
          <div className="legal-badge legal-badge-green">🛡️ Privacy First</div>
          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">
            QuickToolify is built with privacy by design. We collect the absolute minimum data needed to run the platform. No account. No personal data. No tracking.
          </p>
          <p className="legal-updated">Last Updated: {LAST_UPDATED}</p>
        </div>

        {/* Quick summary */}
        <div className="legal-summary">
          <h2 className="legal-summary-title">⚡ Quick Summary</h2>
          <div className="legal-summary-grid">
            {[
              { icon: '✅', text: 'No account or signup required' },
              { icon: '✅', text: 'Files are never stored permanently' },
              { icon: '✅', text: 'We don\'t sell your data — ever' },
              { icon: '✅', text: 'Most tools work 100% in your browser' },
              { icon: '✅', text: 'Anonymous analytics only' },
              { icon: '✅', text: 'Free ad-supported, non-intrusive' },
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
