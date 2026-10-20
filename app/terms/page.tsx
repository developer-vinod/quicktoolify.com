import { Metadata } from 'next'
import Link from 'next/link'
import { LIVE_TOOL_COUNT } from '@/lib/homepage-content'

const SITE = 'https://www.quicktoolify.com'
const LAST_UPDATED = 'June 23, 2026'

export const metadata: Metadata = {
  title: 'Terms of Service — QuickToolify',
  description: 'QuickToolify Terms of Service. By using our free online tools, you agree to these terms. Read about acceptable use, intellectual property, and disclaimers.',
  alternates: { canonical: `${SITE}/terms` },
  openGraph: {
    title: 'Terms of Service — QuickToolify',
    description: 'Terms of Service for QuickToolify and its online tools.',
    type: 'website', url: `${SITE}/terms`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'Terms of Service' }],
  },
  robots: { index: true, follow: true },
}

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing and using QuickToolify (https://www.quicktoolify.com), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our services.

These terms apply to visitors who access or use the platform and its tools.`,
  },
  {
    title: '2. Description of Service',
    content: `QuickToolify lists ${LIVE_TOOL_COUNT} online tool pages across categories including PDF, Image, Video, Audio, SEO, Developer, and more. Availability, charges, account requirements, limits, and third-party services can vary by tool; consult its page for current details.

We reserve the right to modify, suspend, or discontinue any tool or service at any time without prior notice.`,
  },
  {
    title: '3. Acceptable Use',
    content: `You agree to use QuickToolify only for lawful purposes. You must NOT use our tools to:
• Process, upload, or generate illegal, harmful, or offensive content
• Infringe on any intellectual property rights of third parties
• Attempt to hack, scrape, or reverse-engineer the platform
• Use automated scripts or bots to make excessive requests
• Distribute malware, viruses, or any malicious code
• Violate any applicable local, national, or international law`,
  },
  {
    title: '4. Intellectual Property',
    content: `All content on QuickToolify — including the website design, logo, tool interfaces, and code — is the intellectual property of QuickToolify and its creator Vinod Goswami.

You may not copy, reproduce, distribute, or create derivative works of any QuickToolify content without explicit written permission.

Files you upload and process remain your own property. We claim no ownership over your files or output.`,
  },
  {
    title: '5. User-Generated Content',
    content: `Some tools allow you to generate or process content (text, images, etc.). You are solely responsible for the content you create using our tools.

By using our AI-powered tools, you agree that:
• You will not generate harmful, illegal, or offensive content
• Generated content is for personal use and you verify its accuracy before use
• QuickToolify is not liable for any AI-generated content`,
  },
  {
    title: '6. Disclaimer of Warranties',
    content: `QuickToolify is provided "as is" without any warranties of any kind, either express or implied. We do not warrant that:
• The service will be uninterrupted or error-free
• The results of tool processing will be accurate or reliable
• The platform will meet your specific requirements

Use of our tools is at your own risk.`,
  },
  {
    title: '7. Limitation of Liability',
    content: `To the maximum extent permitted by law, QuickToolify and its creator shall not be liable for any:
• Loss of data resulting from use of our tools
• Indirect, incidental, or consequential damages
• Loss of profits or business opportunities
• Damages arising from unauthorized access to our services

Our total liability for any claims shall not exceed the amount you paid to use our services (which is zero, as the platform is free).`,
  },
  {
    title: '8. Third-Party Links & Services',
    content: `QuickToolify may contain links to third-party websites or use third-party APIs. We are not responsible for the content, privacy practices, or terms of those third-party services.

Use of third-party features is subject to their respective terms and policies.`,
  },
  {
    title: '9. Advertising',
    content: `QuickToolify displays advertisements to support the free service. By using QuickToolify, you agree to the display of ads. We are not responsible for the content of third-party advertisements.`,
  },
  {
    title: '10. Changes to Terms',
    content: `We reserve the right to modify these Terms of Service at any time. Changes will be reflected by updating the "Last Updated" date. Continued use of QuickToolify after changes constitutes acceptance of the revised terms.`,
  },
  {
    title: '11. Governing Law',
    content: `These Terms of Service are governed by the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in India.`,
  },
  {
    title: '12. Contact',
    content: `For questions about these Terms of Service:
📧 contact@quicktoolify.com
🔗 quicktoolify.com/contact
🇮🇳 QuickToolify — Made in India`,
  },
]

export default function TermsPage() {
  return (
    <main className="legal-page">
      <div className="legal-container">
        {/* Header */}
        <div className="legal-header">
          <nav className="legal-breadcrumb">
            <Link href="/">Home</Link> <span>›</span> <span>Terms of Service</span>
          </nav>
          <div className="legal-badge legal-badge-blue">📋 Terms of Service</div>
          <h1 className="legal-title">Terms of Service</h1>
          <p className="legal-subtitle">
            Please read these terms carefully before using QuickToolify. By using our platform, you agree to these terms.
          </p>
          <p className="legal-updated">Last Updated: {LAST_UPDATED} | Effective: January 1, 2024</p>
        </div>

        {/* Quick summary */}
        <div className="legal-summary">
          <h2 className="legal-summary-title">⚡ Key Points</h2>
          <div className="legal-summary-grid">
            {[
              { icon: '✅', text: 'Free to use — no fees, no charges' },
              { icon: '✅', text: 'No registration required' },
              { icon: '✅', text: 'Your files remain your property' },
              { icon: '⚠️', text: 'Don\'t use for illegal content' },
              { icon: '⚠️', text: 'No scraping or automated abuse' },
              { icon: '⚠️', text: 'Tools provided "as is" — verify output' },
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
          <Link href="/privacy">Privacy Policy →</Link>
          <Link href="/faq">FAQ →</Link>
          <Link href="/contact">Contact Us →</Link>
        </div>
      </div>
    </main>
  )
}
