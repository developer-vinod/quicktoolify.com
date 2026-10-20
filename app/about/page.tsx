import { Metadata } from 'next'
import Link from 'next/link'
import { NativeBanner } from '@/components/AdSlots'

const SITE = 'https://www.quicktoolify.com'


export const metadata: Metadata = {
  title: 'About QuickToolify — Free AI Tools Platform Made in India',
  description: 'QuickToolify is a free online tools platform built in India, serving users worldwide. 240+ tools across 15 categories — no signup, no cost, no limits. Built by Vinod Goswami.',
  alternates: { canonical: `${SITE}/about` },
  openGraph: {
    title: 'About QuickToolify — Free AI Tools Platform Made in India',
    description: '240+ free online tools. No signup, no cost, no limits. Built in India by Vinod Goswami.',
    type: 'website',
    url: `${SITE}/about`,
    siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify About' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About QuickToolify — Free AI Tools Platform',
    description: '240+ free tools. No signup. Made in India.',
    images: [`https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE}/about` },
  ],
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vinod Goswami',
  jobTitle: 'Senior Full Stack Developer & Founder',
  nationality: 'Indian',
  url: `${SITE}/about`,
  sameAs: ['https://www.linkedin.com/in/vinodgoswami'],
  worksFor: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  knowsAbout: ['PHP', 'React', 'Node.js', 'REST APIs', 'E-Commerce', 'Web Security'],
}

const stats = [
  { value: '240+', label: 'Free Tools' },
  { value: '15', label: 'Categories' },
  { value: '0', label: 'Signup Required' },
  { value: '100%', label: 'Free Forever' },
]

const principles = [
  {
    emoji: '🇮🇳',
    title: 'Proudly Made in India',
    desc: 'QuickToolify is built and maintained by an Indian developer with a mission to provide world-class free tools to everyone — from students in small towns to professionals in big cities.',
    badge: 'Indian startup',
  },
  {
    emoji: '🆓',
    title: 'Free Forever Promise',
    desc: 'All 240+ tools on QuickToolify are completely free. No hidden charges, no premium tiers, no subscription traps. We sustain through non-intrusive ads.',
    badge: 'No paywalls ever',
  },
  {
    emoji: '🛡️',
    title: 'Privacy First',
    desc: 'No account needed. No email collection. Files you upload are processed and not retained after your session. We use analytics to understand aggregate usage and improve the platform.',
    badge: 'Files deleted after use',
  },
  {
    emoji: '📱',
    title: 'Works Everywhere',
    desc: 'Whether you are on a phone in Mumbai or a laptop in New York, QuickToolify works perfectly on all devices and browsers.',
    badge: 'Fully responsive',
  },
]

const whyCards = [
  {
    emoji: '⚡',
    title: 'Lightning Fast Processing',
    desc: 'Our tools are optimized for speed. Most operations complete in under a second directly in your browser — no waiting, no queues.',
    badge: 'Browser-based processing',
  },
  {
    emoji: '🔒',
    title: 'Privacy by Design',
    desc: 'We do not retain uploaded files after processing — files are deleted after use. We use privacy-respecting analytics to measure aggregate site performance, not individual user behaviour.',
    badge: 'Files deleted after processing',
  },
  {
    emoji: '🌍',
    title: 'Built for Everyone',
    desc: 'Works on any device, any browser, anywhere in the world. No downloads, no registration, no limitations.',
    badge: 'Mobile & desktop friendly',
  },
]

const useCases = [
  {
    emoji: '🎓',
    title: 'Students & Academic',
    desc: 'Complete toolkit for academic success. Research, write, format, and present like a professional scholar.',
    users: 'Great for students worldwide',
    tools: [
      { name: 'PDF to Word Converter', slug: 'pdf-to-word-converter', label: 'Convert research papers instantly' },
      { name: 'AI Text Summarizer', slug: 'ai-summarizer', label: 'Condense long articles quickly' },
      { name: 'Grammar Checker', slug: 'grammar-checker', label: 'Perfect your assignments' },
      { name: 'Word Counter', slug: 'word-counter', label: 'Track your writing progress' },
    ],
  },
  {
    emoji: '✍️',
    title: 'Content Creators',
    desc: 'Scale your content production with professional-grade tools. From ideation to publishing, we have you covered.',
    users: 'Great for content creators',
    tools: [
      { name: 'Background Remover', slug: 'background-remover', label: 'Create stunning visuals' },
      { name: 'AI Blog Generator', slug: 'article-generate', label: 'Never run out of ideas' },
      { name: 'AI Image Generator', slug: 'ai-image-generator', label: 'Generate images with AI' },
      { name: 'Image Resizer', slug: 'image-resizer', label: 'Optimize for all platforms' },
    ],
  },
  {
    emoji: '👨‍💻',
    title: 'Developers & IT',
    desc: 'Essential utilities that every developer needs. From code formatting to security testing, streamline your workflow.',
    users: 'Great for developers & IT teams',
    tools: [
      { name: 'JSON Formatter', slug: 'json-formatter', label: 'Clean up API responses' },
      { name: 'Base64 Encoder', slug: 'base64-encoder-decoder', label: 'Encode/decode data securely' },
      { name: 'JWT Decoder', slug: 'jwt-decoder', label: 'Decode JWT tokens instantly' },
      { name: 'Random String Generator', slug: 'random-string-generator', label: 'Generate passwords & tokens' },
    ],
  },
]

const categories = [
  { emoji: '📄', name: 'PDF Tools', count: '15+', slug: 'pdf-tools' },
  { emoji: '🖼️', name: 'Image Tools', count: '20+', slug: 'image-tools' },
  { emoji: '🎬', name: 'Video Tools', count: '10+', slug: 'video-tools' },
  { emoji: '📝', name: 'Text Tools', count: '25+', slug: 'text-tools' },
  { emoji: '👨‍💻', name: 'Developer Tools', count: '35+', slug: 'developer-tools' },
  { emoji: '🧮', name: 'Calculators', count: '20+', slug: 'calculator-tools' },
  { emoji: '🔐', name: 'Security Tools', count: '10+', slug: 'security-tools' },
  { emoji: '🚀', name: 'SEO Tools', count: '15+', slug: 'seo-tools' },
  { emoji: '📂', name: 'File Tools', count: '10+', slug: 'file-tools' },
]

const skills = ['Full-Stack Development', 'React', 'Node.js', 'PHP', 'REST API', 'E-Commerce', 'Web Security', 'Google Analytics']

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <main className="about-page">

        {/* ── Hero ── */}
        <section className="about-hero">
          <div className="about-hero-inner">
            <span className="about-made-badge">🇮🇳 Proudly Made in India</span>
            <h1 className="about-hero-title">About QuickToolify</h1>
            <p className="about-hero-sub">
              A free online tools platform built in India, serving users worldwide.<br />
              240+ tools across 15 categories — no signup, no cost, no limits.
            </p>

            {/* Stats */}
            <div className="about-stats">
              {stats.map((s, i) => (
                <div key={i} className="about-stat-card">
                  <span className="about-stat-value">{s.value}</span>
                  <span className="about-stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AD: After Hero ── */}
        <NativeBanner label="about-after-hero" />

        {/* ── Our Story ── */}
        <section className="about-section about-story">
          <div className="about-container">
            <h2 className="about-section-title">Our Story</h2>            <div className="about-story-card">
              <p>
                QuickToolify was created with one simple goal — to give everyone access to powerful online tools for free.
                I saw how people struggled with expensive software subscriptions just to do basic tasks like converting a PDF,
                resizing an image, or calculating an EMI.
              </p>
              <p>
                So I built QuickToolify — a platform where anyone, anywhere in the world can use 240+ professional-grade tools
                without paying a single rupee or creating an account. Whether you are a student, a freelancer, a small business
                owner, or a developer — these tools are for you.
              </p>
              <p className="about-story-tagline">
                Built in India. Used by the world. Free forever. 🇮🇳❤️
              </p>
            </div>
          </div>
        </section>

        {/* ── AD: After Story ── */}
        <NativeBanner label="about-after-story" />

        {/* ── Meet the Founder ── */}
        <section className="about-section about-founder">          <div className="about-container">
            <h2 className="about-section-title">Meet the Founder</h2>
            <div className="about-founder-card">
              <div className="about-founder-avatar">V</div>
              <div className="about-founder-info">
                <div className="about-founder-name-row">
                  <h3 className="about-founder-name">Vinod Goswami</h3>
                  <span className="about-founder-badge">Solo Founder</span>
                </div>
                <p className="about-founder-location">🇮🇳 India</p>
                <p className="about-founder-role">Senior Full Stack Developer — PHP, React, Node.js, E-Commerce &amp; Business Systems</p>
                <p className="about-founder-bio">
                  I&apos;m a Senior Full Stack Developer with expertise in PHP, React, Node.js, REST APIs, and E-Commerce systems.
                  I built QuickToolify entirely solo — from design to deployment — with the mission of making professional tools
                  accessible to everyone for free. Every tool, every feature, every line of code is crafted with care.
                </p>
                <div className="about-skills">
                  {skills.map((s, i) => (
                    <span key={i} className="about-skill-tag">{s}</span>
                  ))}
                </div>
                <a href="https://www.linkedin.com/in/vinodgoswami" target="_blank" rel="noopener noreferrer"
                  className="about-linkedin-btn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── AD: After Founder ── */}
        <NativeBanner label="about-after-founder" />

        {/* ── What We Stand For ── */}
        <section className="about-section about-principles">
          <div className="about-container">
            <h2 className="about-section-title">What We Stand For</h2>
            <p className="about-section-sub">Every decision we make is guided by these core principles.</p>
            <div className="about-principles-grid">
              {principles.map((p, i) => (
                <div key={i} className="about-principle-card">
                  <div className="about-principle-emoji">{p.emoji}</div>
                  <h3 className="about-principle-title">{p.title}</h3>
                  <p className="about-principle-desc">{p.desc}</p>
                  <span className="about-principle-badge">{p.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AD: After Principles ── */}
        <NativeBanner label="about-after-principles" />

        {/* ── Why People Love QuickToolify ── */}
        <section className="about-section about-why">
          <div className="about-container">
            <h2 className="about-section-title">Why People Love QuickToolify</h2>
            <div className="about-why-grid">
              {whyCards.map((c, i) => (
                <div key={i} className="about-why-card">
                  <div className="about-why-emoji">{c.emoji}</div>
                  <h3 className="about-why-title">{c.title}</h3>
                  <p className="about-why-desc">{c.desc}</p>
                  <span className="about-why-badge">{c.badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AD: After Why ── */}
        <NativeBanner label="about-after-why" />

        {/* ── Use Cases ── */}
        <section className="about-section about-usecases">
          <div className="about-container">
            <h2 className="about-section-title">Built for Every User</h2>
            <p className="about-section-sub">QuickToolify serves millions across different use cases.</p>
            <div className="about-usecase-grid">
              {useCases.map((u, i) => (
                <div key={i} className="about-usecase-card">
                  <div className="about-usecase-head">
                    <span className="about-usecase-emoji">{u.emoji}</span>
                    <div>
                      <h3 className="about-usecase-title">{u.title}</h3>
                      <p className="about-usecase-users">{u.users}</p>
                    </div>
                  </div>
                  <p className="about-usecase-desc">{u.desc}</p>
                  <ul className="about-usecase-tools">
                    {u.tools.map((t, j) => (
                      <li key={j}>
                        <Link href={`/tools/${t.slug}`} className="about-usecase-tool-link">
                          <span className="about-tool-name">{t.name}</span>
                          <span className="about-tool-label">{t.label} →</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AD: After Use Cases ── */}
        <NativeBanner label="about-after-usecases" />

        {/* ── Explore Categories ── */}
        <section className="about-section about-categories">
          <div className="about-container">
            <h2 className="about-section-title">Explore Our 240+ Free Tools</h2>
            <p className="about-section-sub">Organized into 15 categories for easy access.</p>
            <div className="about-cat-grid">
              {categories.map((c, i) => (
                <Link key={i} href={`/category/${c.slug}`} className="about-cat-card">
                  <span className="about-cat-emoji">{c.emoji}</span>
                  <span className="about-cat-name">{c.name}</span>
                  <span className="about-cat-count">{c.count} tools</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── AD: After Categories ── */}
        <NativeBanner label="about-after-categories" />

        {/* ── CTA ── */}
        <section className="about-cta">
          <div className="about-container">
            <h2 className="about-cta-title">Start Using Free Tools Now</h2>
            <p className="about-cta-sub">No registration. No credit card. No limits. Just 240+ free tools ready to use right now.</p>
            <div className="about-cta-btns">
              <Link href="/" className="about-cta-primary">Browse All Tools</Link>
              <Link href="/contact" className="about-cta-secondary">Contact Us</Link>
            </div>
            <p className="about-cta-flag">🇮🇳 Made in India with ❤️ for the world</p>
          </div>
        </section>

      </main>
    </>
  )
}
