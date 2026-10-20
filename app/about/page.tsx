import { Metadata } from 'next'
import Link from 'next/link'
import { NativeBanner } from '@/components/AdSlots'
import { LIVE_TOOL_COUNT, LIVE_CATEGORY_COUNT } from '@/lib/homepage-content'
import { categories } from '@/lib/categories'
import { LIVE_TOOL_SLUGS } from '@/lib/sitemap-urls'

const liveToolSlugs = new Set(LIVE_TOOL_SLUGS)

const SITE = 'https://www.quicktoolify.com'


export const metadata: Metadata = {
  title: 'About QuickToolify — Free AI Tools Platform Made in India',
  description: 'QuickToolify is an online tools platform built in India, with tools for common file, image, text, code and web tasks.',
  alternates: { canonical: `${SITE}/about` },
  openGraph: {
    title: 'About QuickToolify — Free AI Tools Platform Made in India',
    description: 'Online tools for common file, image, text, code and web tasks. Built in India by Vinod Goswami.',
    type: 'website',
    url: `${SITE}/about`,
    siteName: 'QuickToolify',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify About' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About QuickToolify — Free AI Tools Platform',
    description: 'Online tools for everyday tasks. Made in India.',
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
  { value: String(LIVE_TOOL_COUNT), label: 'Listed Tool Pages' },
  { value: String(LIVE_CATEGORY_COUNT), label: 'Categories' },
  { value: 'Varies', label: 'Account requirements' },
  { value: 'Per tool', label: 'Usage terms' },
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
    title: 'Tool availability and usage',
    desc: 'Many tools are available without charge. Availability, usage limits and any third-party requirements can vary by tool; check its page for details.',
    badge: 'Check each tool page',
  },
  {
    emoji: '🛡️',
    title: 'Privacy First',
    desc: 'QuickToolify uses analytics and advertising services. File and input processing varies by tool and may involve QuickToolify servers or external providers; review the relevant tool page and Privacy Policy.',
    badge: 'Data handling varies by tool',
  },
  {
    emoji: '📱',
    title: 'Built for common tasks',
    desc: 'The website is designed for mobile and desktop browsers. Individual tools may have specific device, browser or regional requirements.',
    badge: 'Check tool requirements',
  },
]

const whyCards = [
  {
    emoji: '⚡',
    title: 'Lightning Fast Processing',
    desc: 'Processing time depends on the task, input size, device, network and any external provider used by the tool.',
    badge: 'Processing varies by tool',
  },
  {
    emoji: '🔒',
    title: 'Tool-specific data handling',
    desc: 'QuickToolify uses analytics and advertising services. Processing varies by tool and may involve QuickToolify servers or external providers; read the tool page and Privacy Policy before submitting data.',
    badge: 'Review before submitting data',
  },
  {
    emoji: '🌍',
    title: 'Built for Everyone',
    desc: 'The website is designed for mobile and desktop browsers. Individual tools may have specific device, browser or regional requirements.',
    badge: 'Check tool requirements',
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
      { name: 'Background Remover', slug: 'image-background-remover', label: 'Create transparent images' },
      { name: 'Article Generator', slug: 'article-generator', label: 'Draft structured articles' },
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
      { name: 'Base64 Encoder', slug: 'base64-encoder', label: 'Encode or decode Base64 text' },
      { name: 'JWT Decoder', slug: 'jwt-decoder', label: 'Decode JWT tokens instantly' },
      { name: 'Random String Generator', slug: 'random-string-generator', label: 'Generate passwords & tokens' },
    ],
  },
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
              {LIVE_TOOL_COUNT} listed tool pages across {LIVE_CATEGORY_COUNT} categories. Requirements and limits can vary by tool.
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
                QuickToolify was created to bring online utilities for everyday tasks together in one place.
                I saw how people struggled with expensive software subscriptions just to do basic tasks like converting a PDF,
                resizing an image, or calculating an EMI.
              </p>
              <p>
                So I built QuickToolify — a platform where visitors can browse {LIVE_TOOL_COUNT} listed tool pages for common tasks.
                Whether you are a student, a freelancer, a small business
                owner, or a developer — these tools are for you.
              </p>
              <p className="about-story-tagline">
                Built in India. Tool features and requirements are explained on their individual pages. 🇮🇳❤️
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
            <p className="about-section-sub">QuickToolify organises tools for different use cases.</p>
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
            <h2 className="about-section-title">Explore Our Tools</h2>
            <p className="about-section-sub">Browse {LIVE_TOOL_COUNT} listed tool pages across {LIVE_CATEGORY_COUNT} categories.</p>
            <div className="about-cat-grid">
              {categories.map((c, i) => (
                <Link key={i} href={`/category/${c.slug}`} className="about-cat-card">
                  <span className="about-cat-emoji">📂</span>
                  <span className="about-cat-name">{c.name}</span>
                  <span className="about-cat-count">{new Set(c.tools.filter((tool) => tool.isLive && liveToolSlugs.has(tool.slug)).map((tool) => tool.slug)).size} listed tools</span>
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
            <h2 className="about-cta-title">Browse QuickToolify Tools</h2>
            <p className="about-cta-sub">Browse the directory and check each tool page for its requirements, limits and data handling.</p>
            <div className="about-cta-btns">
              <Link href="/tools" className="about-cta-primary">Browse All Tools</Link>
              <Link href="/contact" className="about-cta-secondary">Contact Us</Link>
            </div>
            <p className="about-cta-flag">🇮🇳 Made in India with ❤️ for the world</p>
          </div>
        </section>

      </main>
    </>
  )
}
