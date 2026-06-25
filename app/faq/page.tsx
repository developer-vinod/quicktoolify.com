import { Metadata } from 'next'
import Link from 'next/link'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'FAQ — Frequently Asked Questions | QuickToolify',
  description: 'Frequently asked questions about QuickToolify. Learn about our free tools, privacy, file safety, supported formats, and more. No signup, no watermark, 100% free.',
  alternates: { canonical: `${SITE}/faq` },
  openGraph: {
    title: 'FAQ — Frequently Asked Questions | QuickToolify',
    description: 'Everything you need to know about QuickToolify — free tools, privacy, and more.',
    type: 'website', url: `${SITE}/faq`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'FAQ QuickToolify' }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Is QuickToolify really free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every single tool on QuickToolify is 100% free to use — forever. No subscriptions, no hidden charges, no premium tiers. We sustain through non-intrusive advertisements.' } },
    { '@type': 'Question', name: 'Do I need to create an account?', acceptedAnswer: { '@type': 'Answer', text: 'No account is required. Open any tool, use it instantly, and leave. No signup, no email, no password.' } },
    { '@type': 'Question', name: 'Are my uploaded files safe and private?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Most tools process files entirely in your browser — files never leave your device. For server-side tools, files are automatically deleted immediately after processing.' } },
    { '@type': 'Question', name: 'How many tools does QuickToolify have?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify has 240+ free tools across 15 categories including PDF, Image, Video, Audio, SEO, Developer tools, Calculators, and more.' } },
    { '@type': 'Question', name: 'Is there a watermark on output files?', acceptedAnswer: { '@type': 'Answer', text: 'No. QuickToolify never adds a watermark to any file you process or download. Your output is completely clean.' } },
    { '@type': 'Question', name: 'What browsers does QuickToolify support?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify works on all modern browsers including Chrome, Firefox, Edge, Safari, and Opera — on both desktop and mobile.' } },
  ],
}

const categories = [
  {
    title: '🔓 Free & Access',
    faqs: [
      { q: 'Is QuickToolify really free?', a: 'Yes — every tool is 100% free forever. No subscriptions, no hidden charges, no premium tiers. We sustain through non-intrusive ads.' },
      { q: 'Do I need to create an account?', a: 'No. Open any tool and use it instantly. No signup, no email, no password required — ever.' },
      { q: 'Is there a file size limit?', a: 'Most browser-based tools handle files up to 50–100MB. Some server-side tools may have specific limits shown on the tool page.' },
      { q: 'How many tools does QuickToolify have?', a: 'QuickToolify has 240+ free tools across 15 categories: PDF, Image, Video, Audio, Text, SEO, Developer, Calculator, Security, File, and more.' },
    ],
  },
  {
    title: '🛡️ Privacy & Security',
    faqs: [
      { q: 'Are my uploaded files safe?', a: 'Yes. Most tools process files entirely in your browser — files never leave your device. For server-side processing, files are auto-deleted immediately after use.' },
      { q: 'Does QuickToolify store my files?', a: 'No. We never store files permanently. Browser-based tools keep everything on your device; server-side tools delete files within minutes of processing.' },
      { q: 'Does QuickToolify collect my personal data?', a: 'No. We don\'t collect names, emails, or personal information. We use anonymous analytics (Google Analytics) to understand usage patterns. See our Privacy Policy for full details.' },
      { q: 'Is the connection to QuickToolify secure?', a: 'Yes. All connections use HTTPS (TLS encryption), so your data is protected in transit.' },
    ],
  },
  {
    title: '🖼️ Image & PDF Tools',
    faqs: [
      { q: 'Will there be a watermark on my output?', a: 'Never. QuickToolify adds zero watermarks to any file you process. Your output is completely clean and commercial-use ready.' },
      { q: 'What image formats are supported?', a: 'We support JPG, PNG, WebP, GIF, BMP, SVG, AVIF, and HEIC across various tools. Specific format support is shown on each tool\'s page.' },
      { q: 'How do I compress a PDF without losing quality?', a: 'Use our PDF Compressor tool. It reduces file size while maintaining readability. For best results, choose "Medium" compression which typically reduces size by 40–60%.' },
      { q: 'Can I remove a background from any image?', a: 'Yes. Our AI Background Remover works on photos, product images, and portraits. It\'s powered by AI and processes in seconds.' },
    ],
  },
  {
    title: '🎵 Audio & Video Tools',
    faqs: [
      { q: 'How do I convert a video to MP3?', a: 'Go to the Video to MP3 Converter tool, upload your video file, choose audio quality (64–320kbps), and click Convert. The audio extracts directly in your browser.' },
      { q: 'Can I trim an MP3 online?', a: 'Yes. Our MP3 Cutter tool lets you set a start and end time, preview the clip, add fade effects, and download the trimmed audio with no quality loss.' },
      { q: 'Is there a time limit on audio/video processing?', a: 'No hard time limit. Very long files (over 1 hour) may take longer to process in the browser, but there is no cutoff.' },
    ],
  },
  {
    title: '🔧 Technical & Developer Tools',
    faqs: [
      { q: 'What developer tools does QuickToolify offer?', a: 'We have 35+ developer tools including JSON Formatter, JWT Decoder, Base64 Encoder, Number Base Converter, Epoch Converter, GraphQL Tester, Robots.txt Generator, Schema Generator, and more.' },
      { q: 'How do I generate a QR code?', a: 'Go to the QR Code Generator, enter your URL or text, customize the color and size, then click Download PNG. Your QR code is ready in seconds.' },
      { q: 'Can I use QuickToolify tools in my applications?', a: 'The tools are for end-user use. API access is not currently available. Email contact@quicktoolify.com if you\'re interested in an API.' },
    ],
  },
  {
    title: '📊 SEO Tools',
    faqs: [
      { q: 'What SEO tools are available?', a: 'QuickToolify has 15+ SEO tools including H1 Tag Analyzer, Canonical URL Checker, Internal Link Analyzer, Schema Generator, Schema Validator, Robots.txt Generator, Sitemap Generator, and Meta Description Generator.' },
      { q: 'Are the SEO tools accurate?', a: 'Yes. Our SEO tools fetch and analyze real page data live. Results reflect the current state of the target URL at the time of the check.' },
    ],
  },
  {
    title: '💬 General',
    faqs: [
      { q: 'What browsers are supported?', a: 'All modern browsers: Chrome, Firefox, Edge, Safari, and Opera — on desktop and mobile. We recommend Chrome or Edge for best performance with browser-based tools.' },
      { q: 'How do I report a bug or broken tool?', a: 'Email support@quicktoolify.com with the tool name, your browser/OS, and what you were trying to do. We fix issues fast.' },
      { q: 'How do I suggest a new tool?', a: 'Email contact@quicktoolify.com with the subject "Tool Suggestion". We review every request and add the most popular ones.' },
      { q: 'Who built QuickToolify?', a: 'QuickToolify was built solo by Vinod Goswami, a Senior Full Stack Developer from India. It\'s built with Next.js, TypeScript, and a lot of care. Connect on LinkedIn: linkedin.com/in/developer-vinod' },
    ],
  },
]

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
              Everything you need to know about QuickToolify — free tools, privacy, formats, and more.
            </p>
            <div className="faq-page-stats">
              <span>📋 {categories.reduce((acc, c) => acc + c.faqs.length, 0)} Questions Answered</span>
              <span>🗂️ {categories.length} Categories</span>
              <span>⚡ Updated June 2026</span>
            </div>
          </div>
        </section>

        {/* FAQ categories */}
        <section className="faq-page-body">
          <div className="faq-page-container">
            {categories.map((cat, ci) => (
              <div key={ci} className="faq-page-category">
                <h2 className="faq-page-cat-title">{cat.title}</h2>
                <div className="faq-page-cat-grid">
                  {cat.faqs.map((faq, fi) => (
                    <div key={fi} className="faq-page-item">
                      <h3 className="faq-page-q">{faq.q}</h3>
                      <p className="faq-page-a">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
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
