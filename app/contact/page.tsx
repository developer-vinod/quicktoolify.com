import { Metadata } from 'next'
import Link from 'next/link'
import { NativeBanner } from '@/components/AdSlots'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'Contact QuickToolify — Get Help & Support | QuickToolify',
  description: 'Contact QuickToolify for support, feedback, or partnership inquiries. Reach us at contact@quicktoolify.com or support@quicktoolify.com. We respond within 24 hours.',
  alternates: { canonical: `${SITE}/contact` },
  openGraph: {
    title: 'Contact QuickToolify — Get Help & Support',
    description: 'Reach us at contact@quicktoolify.com — we respond within 24 hours.',
    type: 'website',
    url: `${SITE}/contact`,
    siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'Contact QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact QuickToolify',
    description: 'Get help and support. Email us or connect on LinkedIn.',
    images: [`https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  breadcrumb: {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE}/contact` },
    ],
  },
  contactPage: {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact QuickToolify',
    url: `${SITE}/contact`,
    description: 'Contact QuickToolify for support, feedback, or business inquiries.',
    mainEntity: {
      '@type': 'Organization',
      name: 'QuickToolify',
      url: SITE,
      email: 'contact@quicktoolify.com',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          email: 'contact@quicktoolify.com',
          contactType: 'General Inquiry',
          availableLanguage: ['English', 'Hindi'],
        },
        {
          '@type': 'ContactPoint',
          email: 'support@quicktoolify.com',
          contactType: 'Customer Support',
          availableLanguage: ['English', 'Hindi'],
        },
      ],
    },
  },
}

const contactChannels = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'General Inquiries',
    value: 'contact@quicktoolify.com',
    href: 'mailto:contact@quicktoolify.com',
    desc: 'For partnerships, feedback, feature requests, and general questions.',
    badge: 'Replies within 24h',
    badgeColor: 'contact-badge-green',
    color: 'contact-channel-indigo',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 8v4M12 16h.01"/>
      </svg>
    ),
    label: 'Technical Support',
    value: 'support@quicktoolify.com',
    href: 'mailto:support@quicktoolify.com',
    desc: 'For bug reports, tool issues, or anything not working as expected.',
    badge: 'Replies within 24h',
    badgeColor: 'contact-badge-green',
    color: 'contact-channel-blue',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
    label: 'LinkedIn',
    value: 'linkedin.com/in/developer-vinod',
    href: 'https://www.linkedin.com/in/developer-vinod/',
    desc: 'Connect directly with the founder for business or professional conversations.',
    badge: 'Direct message',
    badgeColor: 'contact-badge-blue',
    color: 'contact-channel-linkedin',
    external: true,
  },
]

const faqs = [
  {
    q: 'How quickly do you respond?',
    a: 'We aim to respond to all emails within 24 hours on business days. LinkedIn messages are typically answered within 48 hours.',
  },
  {
    q: 'Can I report a broken tool?',
    a: 'Yes — email support@quicktoolify.com with the tool name, what you were trying to do, and your browser/device. We fix bugs fast.',
  },
  {
    q: 'Do you accept tool suggestions?',
    a: 'Absolutely. Send your idea to contact@quicktoolify.com with the subject "Tool Suggestion" and we review every request.',
  },
  {
    q: 'Do you offer API access?',
    a: 'Not currently, but we are working on it. Email contact@quicktoolify.com to get notified when the API launches.',
  },
  {
    q: 'Can I advertise on QuickToolify?',
    a: 'Yes — for advertising or sponsorship inquiries, email contact@quicktoolify.com with the subject "Advertising Inquiry".',
  },
  {
    q: 'Is QuickToolify open source?',
    a: 'The platform is not open source at this time. If you are interested in contributing or collaboration, reach out on LinkedIn.',
  },
]

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.contactPage) }} />

      <main className="contact-page">

        {/* ── Hero ── */}
        <section className="contact-hero">
          <div className="contact-hero-inner">
            <span className="contact-hero-badge">🇮🇳 Made in India</span>
            <h1 className="contact-hero-title">Get in Touch</h1>
            <p className="contact-hero-sub">
              Have a question, found a bug, or want to suggest a tool?<br />
              We&apos;d love to hear from you. Pick the best way to reach us below.
            </p>
          </div>
        </section>

        {/* ── AD: After Hero ── */}
        <NativeBanner label="contact-after-hero" />

        {/* ── Contact Channels ── */}
        <section className="contact-channels-section">
          <div className="contact-container">
            <div className="contact-channels-grid">
              {contactChannels.map((ch, i) => (
                <a
                  key={i}
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className={`contact-channel-card ${ch.color}`}
                >
                  <div className="contact-channel-icon">{ch.icon}</div>
                  <div className="contact-channel-body">
                    <div className="contact-channel-top">
                      <span className="contact-channel-label">{ch.label}</span>
                      <span className={`contact-badge ${ch.badgeColor}`}>{ch.badge}</span>
                    </div>
                    <p className="contact-channel-value">{ch.value}</p>
                    <p className="contact-channel-desc">{ch.desc}</p>
                  </div>
                  <div className="contact-channel-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── AD: After Channels ── */}
        <NativeBanner label="contact-after-channels" />

        {/* ── Founder card ── */}
        <section className="contact-founder-section">
          <div className="contact-container">
            <div className="contact-founder-card">
              <div className="contact-founder-left">
                <div className="contact-founder-avatar">V</div>
                <div>
                  <h2 className="contact-founder-name">Vinod Goswami</h2>
                  <p className="contact-founder-role">Solo Founder & Full Stack Developer</p>
                  <p className="contact-founder-location">🇮🇳 India</p>
                </div>
              </div>
              <div className="contact-founder-right">
                <p className="contact-founder-msg">
                  I built QuickToolify solo with the mission of making 240+ professional tools free for everyone.
                  I personally read every email and message — your feedback directly shapes what gets built next.
                </p>
                <div className="contact-founder-links">
                  <a href="mailto:contact@quicktoolify.com" className="contact-founder-email-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    Send Email
                  </a>
                  <a href="https://www.linkedin.com/in/developer-vinod/" target="_blank" rel="noopener noreferrer"
                    className="contact-founder-linkedin-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                      <circle cx="4" cy="4" r="2"/>
                    </svg>
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── AD: After Founder ── */}
        <NativeBanner label="contact-after-founder" />

        {/* ── Response time info ── */}
        <section className="contact-info-section">
          <div className="contact-container">
            <div className="contact-info-grid">
              <div className="contact-info-card">
                <div className="contact-info-icon contact-info-icon-green">⏱️</div>
                <h3>Response Time</h3>
                <p>We reply to all emails within <strong>24 hours</strong> on business days (Mon–Fri, IST).</p>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon contact-info-icon-blue">🐛</div>
                <h3>Bug Reports</h3>
                <p>Found something broken? Email <strong>support@quicktoolify.com</strong> with your browser and the tool name.</p>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon contact-info-icon-purple">💡</div>
                <h3>Feature Requests</h3>
                <p>Got a great tool idea? Email <strong>contact@quicktoolify.com</strong> with subject "Tool Suggestion".</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── AD: After Info ── */}
        <NativeBanner label="contact-after-info" />

        {/* ── FAQ ── */}
        <section className="contact-faq-section">
          <div className="contact-container">
            <h2 className="contact-faq-title">Frequently Asked Questions</h2>
            <div className="contact-faq-grid">
              {faqs.map((f, i) => (
                <div key={i} className="contact-faq-card">
                  <h3 className="contact-faq-q">{f.q}</h3>
                  <p className="contact-faq-a">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AD: After FAQ ── */}
        <NativeBanner label="contact-after-faq" />

        {/* ── Bottom CTA ── */}
        <section className="contact-bottom-cta">
          <div className="contact-container">
            <p className="contact-bottom-flag">🇮🇳 Made in India with ❤️ for the world</p>
            <h2 className="contact-bottom-title">While you&apos;re here — try our free tools</h2>
            <p className="contact-bottom-sub">240+ free tools, no signup, no cost. Always.</p>
            <Link href="/" className="contact-bottom-btn">Browse All 240+ Free Tools →</Link>
          </div>
        </section>

      </main>
    </>
  )
}
