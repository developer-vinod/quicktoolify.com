'use client'
import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  title?: string
  subtitle?: string
  faqs?: FAQItem[]
  faqList?: FAQItem[]
}

export default function FAQ({
  title = 'Frequently Asked Questions',
  subtitle,
  faqs,
  faqList,
}: FAQProps) {
  const faqItems = faqs ?? faqList ?? []
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  // Split into two equal columns
  const half = Math.ceil(faqItems.length / 2)
  const col1 = faqItems.slice(0, half)
  const col2 = faqItems.slice(half)

  return (
    <section className="faq-tool-section">
      {/* Header */}
      <div className="faq-tool-header">
        <h2 className="faq-tool-title">{title}</h2>
        {subtitle && <p className="faq-tool-subtitle">{subtitle}</p>}
      </div>

      {/* Two-column accordion grid */}
      <div className="faq-tool-grid">
        {/* Column 1 */}
        <div className="faq-tool-col">
          {col1.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i} className={`faq-tool-item ${isOpen ? 'faq-tool-item-open' : ''}`}>
                <button className="faq-tool-q" onClick={() => toggle(i)} aria-expanded={isOpen}>
                  <span>{faq.question}</span>
                  <span className={`faq-tool-chevron ${isOpen ? 'faq-tool-chevron-open' : ''}`} aria-hidden="true">
                    {isOpen
                      ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg>
                      : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
                    }
                  </span>
                </button>
                {isOpen && <div className="faq-tool-a"><p>{faq.answer}</p></div>}
              </div>
            )
          })}
        </div>

        {/* Shield illustration in the middle (only on desktop) */}
        <div className="faq-tool-shield" aria-hidden="true">
          <div className="faq-shield-wrap">
            <svg width="90" height="100" viewBox="0 0 90 100" fill="none">
              <path d="M45 5L10 20v28c0 22 15 38 35 47 20-9 35-25 35-47V20L45 5z"
                fill="url(#shieldGrad)" stroke="rgba(99,102,241,0.3)" strokeWidth="1.5"/>
              <defs>
                <linearGradient id="shieldGrad" x1="10" y1="5" x2="80" y2="100" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.15"/>
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.25"/>
                </linearGradient>
              </defs>
            </svg>
            <div className="faq-shield-check">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="faq-tool-col">
          {col2.map((faq, i) => {
            const idx = half + i
            const isOpen = openIndex === idx
            return (
              <div key={idx} className={`faq-tool-item ${isOpen ? 'faq-tool-item-open' : ''}`}>
                <button className="faq-tool-q" onClick={() => toggle(idx)} aria-expanded={isOpen}>
                  <span>{faq.question}</span>
                  <span className={`faq-tool-chevron ${isOpen ? 'faq-tool-chevron-open' : ''}`} aria-hidden="true">
                    {isOpen
                      ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg>
                      : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
                    }
                  </span>
                </button>
                {isOpen && <div className="faq-tool-a"><p>{faq.answer}</p></div>}
              </div>
            )
          })}
        </div>
      </div>

      {/* Privacy note */}
      <div className="faq-tool-privacy">
        <div className="ftp-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
              fill="rgba(99,102,241,0.1)" stroke="#4f46e5" strokeWidth="1.5"/>
            <polyline points="9 12 11 14 15 10" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div className="ftp-text">
          <h4>Your Privacy, Our Priority</h4>
          <p>We don't store any of your data or files. All files are instantly deleted after your use completes.</p>
          <div className="ftp-badges">
            <span><span className="ftp-check">✓</span> 100% Safe &amp; Secure</span>
            <span><span className="ftp-check">✓</span> Made with ❤️ for productivity</span>
          </div>
        </div>
      </div>
    </section>
  )
}
