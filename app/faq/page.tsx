import { Metadata } from 'next'
import Link from 'next/link'
import { HOMEPAGE_FAQS } from '@/lib/homepage-content'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | QuickToolify',
  description: 'Answers about QuickToolify tools, usage requirements, supported devices and data handling.',
  alternates: { canonical: `${SITE}/faq` },
  openGraph: {
    title: 'Frequently Asked Questions | QuickToolify',
    description: 'Answers about QuickToolify tools, usage requirements, supported devices and data handling.',
    type: 'website', url: `${SITE}/faq`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'FAQ QuickToolify' }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOMEPAGE_FAQS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
}
export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="faq-main-page">
        {/* Hero */}
        <section className="faq-page-hero">
          <div className="faq-page-hero-inner">
            <h1 className="faq-page-title">Frequently Asked Questions</h1>
            <p className="faq-page-sub">
              Answers about QuickToolify tools, usage requirements, supported devices and data handling.
            </p>
            <div className="faq-page-stats">
              <span>📋 {HOMEPAGE_FAQS.length} Questions Answered</span>
            </div>
          </div>
        </section>

        {/* FAQ categories */}
        <section className="faq-page-body">
          <div className="faq-page-container">
            <div className="faq-page-category">
              <h2 className="faq-page-cat-title">QuickToolify</h2>
              <div className="faq-page-cat-grid">
                {HOMEPAGE_FAQS.map((faq) => (
                  <div key={faq.question} className="faq-page-item">
                    <h3 className="faq-page-q">{faq.question}</h3>
                    <p className="faq-page-a">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Still have questions */}
        <section className="faq-page-cta">
          <div className="faq-page-container">
            <div className="faq-page-cta-card">
              <h2>Still have questions?</h2>
              <p>Our team is happy to help. Reach us via email or LinkedIn.</p>
              <div className="faq-page-cta-btns">
                <a href="mailto:support@quicktoolify.com" className="faq-cta-email">
                  📧 support@quicktoolify.com
                </a>
                <Link href="/contact" className="faq-cta-contact">Visit Contact Page →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Related links */}
        <div className="faq-related-links">
          <div className="faq-page-container">
            <div className="faq-related-grid">
              <Link href="/privacy" className="faq-related-card">
                <span>🛡️</span><div><strong>Privacy Policy</strong><span>How we handle your data</span></div>
              </Link>
              <Link href="/terms" className="faq-related-card">
                <span>📋</span><div><strong>Terms of Service</strong><span>Rules for using QuickToolify</span></div>
              </Link>
              <Link href="/about" className="faq-related-card">
                <span>👨‍💻</span><div><strong>About Us</strong><span>Our story and mission</span></div>
              </Link>
              <Link href="/contact" className="faq-related-card">
                <span>✉️</span><div><strong>Contact Us</strong><span>Get help or give feedback</span></div>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
