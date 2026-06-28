import { Metadata } from 'next'
import Link from 'next/link'

const SITE = 'https://www.quicktoolify.com'

export const metadata: Metadata = {
  title: 'FAQ — Frequently Asked Questions | QuickToolify — Free Tools No Signup',
  description: '✅ QuickToolify FAQ: 240+ free online tools, no signup, no watermark. PDF tools, image tools, SEO tools, AI tools, and more. USA, UK, Canada, Australia supported.',
  keywords: [
    'quicktoolify faq', 'free online tools faq', 'free pdf tools', 'free image tools', 
    'image compressor online', 'background remover free', 'pdf to word converter free',
    'pdf compressor free', 'merge pdf online free', 'free seo tools', 'developer tools online',
    'free tools no signup', 'quicktoolify tools', 'quicktoolify ai', 'quicktoolify pdf',
    'quicktoolify image', 'free tools usa', 'free tools uk', 'free tools canada', 'free tools australia',
    'no signup tools'
  ],
  alternates: { canonical: `${SITE}/faq` },
  openGraph: {
    title: 'FAQ — Frequently Asked Questions | QuickToolify — Free Tools No Signup',
    description: '✅ QuickToolify FAQ: 240+ free online tools, no signup, no watermark. PDF tools, image tools, SEO tools, AI tools, and more.',
    type: 'website', url: `${SITE}/faq`, siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'FAQ QuickToolify' }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Is QuickToolify really free?', acceptedAnswer: { '@type': 'Answer', text: '✅ Yes — every single tool on QuickToolify is 100% free to use, forever. No subscriptions, no hidden charges, no premium tiers. We sustain through non-intrusive advertisements while keeping all tools completely free for everyone.' } },
    { '@type': 'Question', name: 'Do I need to create an account to use QuickToolify tools?', acceptedAnswer: { '@type': 'Answer', text: 'No — no signup, no email, no password required. Open any tool, use it instantly, and leave. QuickToolify is designed for instant access with no barriers.' } },
    { '@type': 'Question', name: 'Are my uploaded files safe and private?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — most tools process files entirely in your browser so files never leave your device. For server-side tools, files are automatically deleted immediately after processing, usually within minutes.' } },
    { '@type': 'Question', name: 'How many free tools does QuickToolify offer?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify has 240+ free tools across 15 categories including PDF tools, image tools, video tools, audio tools, text tools, SEO tools, developer tools, calculator tools, security tools, file tools, converter tools, AI tools, color tools, and more.' } },
    { '@type': 'Question', name: 'Does QuickToolify add watermarks to output files?', acceptedAnswer: { '@type': 'Answer', text: 'No — QuickToolify never adds any watermark to files you process or download. Your output is completely clean, ready for personal or commercial use with no branding.' } },
    { '@type': 'Question', name: 'What are the best free PDF tools on QuickToolify?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify offers free PDF tools including PDF to Word converter, PDF compressor, merge PDF online, PDF splitter, PDF editor, and more — all with no signup or watermark.' } },
    { '@type': 'Question', name: 'What are the best free image tools on QuickToolify?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify offers free image tools including image compressor online, background remover free, image resizer, image converter, and more — all instant and browser-based.' } },
    { '@type': 'Question', name: 'What browsers and devices does QuickToolify support?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify works on all modern browsers including Chrome, Firefox, Edge, Safari, and Opera — on both desktop and mobile devices. Access from anywhere in the world.' } },
    { '@type': 'Question', name: 'Is QuickToolify available in the USA, UK, Canada, and Australia?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — QuickToolify is available worldwide, including the USA, UK, Canada, Australia, and every other country. All tools are accessible with no geographic restrictions.' } },
    { '@type': 'Question', name: 'What AI tools does QuickToolify offer?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify offers AI tools including AI image generator, AI content generator, AI summarizer, AI meta description generator, and more — all free to use with no signup.' } },
    { '@type': 'Question', name: 'What SEO tools are available on QuickToolify?', acceptedAnswer: { '@type': 'Answer', text: 'QuickToolify has 15+ free SEO tools including H1 tag analyzer, canonical URL checker, internal link analyzer, schema generator, robots.txt generator, sitemap generator, and more.' } },
  ],
}

const categories = [
  {
    title: '🔓 Free & Access',
    faqs: [
      { q: 'Is QuickToolify really free?', a: '✅ Yes — every single tool on QuickToolify is 100% free to use, forever. No subscriptions, no hidden charges, no premium tiers. We sustain through non-intrusive advertisements while keeping all tools completely free for everyone.' },
      { q: 'Do I need to create an account to use QuickToolify tools?', a: 'No — no signup, no email, no password required. Open any tool, use it instantly, and leave. QuickToolify is designed for instant access with no barriers.' },
      { q: 'Is there a file size limit on QuickToolify?', a: 'Most browser-based tools handle files up to 50–100MB. Some server-side tools may have specific limits shown on the tool page, but there are no arbitrary restrictions.' },
      { q: 'How many free tools does QuickToolify offer?', a: 'QuickToolify has 240+ free tools across 15 categories including PDF tools, image tools, video tools, audio tools, text tools, SEO tools, developer tools, calculator tools, security tools, file tools, converter tools, AI tools, color tools, and more.' },
      { q: 'Can I use QuickToolify in the USA, UK, Canada, and Australia?', a: 'Yes — QuickToolify is available worldwide, including the USA, UK, Canada, Australia, and every other country. All tools are accessible with no geographic restrictions.' },
    ],
  },
  {
    title: '🛡️ Privacy & Security',
    faqs: [
      { q: 'Are my uploaded files safe and private?', a: 'Yes — most tools process files entirely in your browser so files never leave your device. For server-side tools, files are automatically deleted immediately after processing, usually within minutes.' },
      { q: 'Does QuickToolify store my files permanently?', a: 'No — we never store files permanently. Browser-based tools keep everything on your device; server-side tools delete files within minutes of processing.' },
      { q: 'Does QuickToolify collect my personal data?', a: 'No — we don\'t collect names, emails, or personal information. We use anonymous analytics (Google Analytics) to understand usage patterns. See our Privacy Policy for full details.' },
      { q: 'Is the connection to QuickToolify secure?', a: 'Yes — all connections use HTTPS (TLS encryption), so your data is protected in transit from your device to our servers.' },
    ],
  },
  {
    title: '🖼️ Image Tools',
    faqs: [
      { q: 'What are the best free image tools on QuickToolify?', a: 'QuickToolify offers free image tools including image compressor online, background remover free, image resizer, image converter, and more — all instant and browser-based with no signup or watermark.' },
      { q: 'Will there be a watermark on my image output?', a: 'Never — QuickToolify adds zero watermarks to any file you process. Your output is completely clean and ready for personal or commercial use.' },
      { q: 'What image formats are supported?', a: 'We support JPG, PNG, WebP, GIF, BMP, SVG, AVIF, and HEIC across various tools. Specific format support is shown on each individual tool page.' },
      { q: 'Can I remove a background from any image for free?', a: 'Yes — our AI Background Remover works on photos, product images, and portraits. It\'s powered by AI and processes in seconds, completely free with no signup required.' },
      { q: 'How do I compress images online for free?', a: 'Use our Image Compressor tool. Upload your image, choose compression level, and download the optimized version instantly in your browser with no signup required.' },
    ],
  },
  {
    title: '📄 PDF Tools',
    faqs: [
      { q: 'What are the best free PDF tools on QuickToolify?', a: 'QuickToolify offers free PDF tools including PDF to Word converter, PDF compressor, merge PDF online, PDF splitter, PDF editor, PDF to JPG, and more — all with no signup or watermark.' },
      { q: 'How do I compress a PDF without losing quality?', a: 'Use our PDF Compressor tool. It reduces file size while maintaining readability. For best results, choose "Medium" compression which typically reduces size by 40–60%.' },
      { q: 'How do I merge PDF files online for free?', a: 'Use our Merge PDF tool. Upload your PDF files, rearrange if needed, then click Merge. Download the combined PDF instantly with no signup required.' },
      { q: 'Can I convert PDF to Word for free?', a: 'Yes — our PDF to Word Converter lets you upload a PDF and convert it to an editable Word document directly in your browser, completely free with no watermark.' },
    ],
  },
  {
    title: '🎵 Audio & Video Tools',
    faqs: [
      { q: 'How do I convert a video to MP3 for free?', a: 'Go to the Video to MP3 Converter tool, upload your video file, choose audio quality (64–320kbps), and click Convert. The audio extracts directly in your browser with no signup required.' },
      { q: 'Can I trim an MP3 online for free?', a: 'Yes — our MP3 Cutter tool lets you set a start and end time, preview the clip, add fade effects, and download the trimmed audio with no quality loss, completely free.' },
      { q: 'Is there a time limit on audio/video processing?', a: 'No hard time limit. Very long files (over 1 hour) may take longer to process in the browser, but there is no arbitrary cutoff or restriction.' },
    ],
  },
  {
    title: '🤖 AI Tools',
    faqs: [
      { q: 'What AI tools does QuickToolify offer?', a: 'QuickToolify offers AI tools including AI image generator, AI content generator, AI summarizer, AI meta description generator, AI FAQ generator, and more — all free to use with no signup required.' },
      { q: 'Are the AI tools free to use?', a: 'Yes — all AI tools on QuickToolify are completely free. No API keys, no subscriptions, no hidden costs. Just instant access to powerful AI tools in your browser.' },
    ],
  },
  {
    title: '🔧 Technical & Developer Tools',
    faqs: [
      { q: 'What developer tools does QuickToolify offer?', a: 'We have 35+ developer tools including JSON Formatter, JWT Decoder, Base64 Encoder, Number Base Converter, Epoch Converter, GraphQL Tester, Robots.txt Generator, Schema Generator, and more.' },
      { q: 'How do I generate a QR code for free?', a: 'Go to the QR Code Generator, enter your URL or text, customize the color and size, then click Download PNG. Your QR code is ready in seconds with no signup required.' },
      { q: 'Can I use QuickToolify tools in my applications?', a: 'The tools are for end-user use. API access is not currently available. Email contact@quicktoolify.com if you\'re interested in an API or integration.' },
    ],
  },
  {
    title: '📊 SEO Tools',
    faqs: [
      { q: 'What SEO tools are available on QuickToolify?', a: 'QuickToolify has 15+ free SEO tools including H1 Tag Analyzer, Canonical URL Checker, Internal Link Analyzer, Schema Generator, Schema Validator, Robots.txt Generator, Sitemap Generator, and Meta Description Generator.' },
      { q: 'Are the SEO tools accurate and up-to-date?', a: 'Yes — our SEO tools fetch and analyze real page data live. Results reflect the current state of the target URL at the time of the check, providing accurate insights.' },
    ],
  },
  {
    title: '💬 General',
    faqs: [
      { q: 'What browsers and devices does QuickToolify support?', a: 'All modern browsers: Chrome, Firefox, Edge, Safari, and Opera — on desktop and mobile devices. We recommend Chrome or Edge for best performance with browser-based tools.' },
      { q: 'How do I report a bug or broken tool?', a: 'Email support@quicktoolify.com with the tool name, your browser/OS, and what you were trying to do. We review and fix issues as quickly as possible.' },
      { q: 'How do I suggest a new tool?', a: 'Email contact@quicktoolify.com with the subject "Tool Suggestion". We review every request and add the most popular and useful tools regularly.' },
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
