import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import CssFormatterClient from '@/components/cssformatterclient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/css-formatter`

export const metadata: Metadata = {
  title: 'CSS Formatter & Beautifier — Format CSS Code Free Online | QuickToolify',
  description: 'Free CSS Formatter Online — Beautify and format messy CSS code instantly. Auto-indent, add proper spacing, fix formatting. Also minify CSS. No signup, 100% free.',
  keywords: 'css formatter, css beautifier, format css online, css code formatter free, css prettifier, css indenter, beautify css',
  alternates: { canonical: TOOL },
  openGraph: { title: 'CSS Formatter & Beautifier — Format CSS Free Online', description: 'Beautify and format CSS code instantly. Auto-indent, proper spacing. Also minify. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=CSS%20Formatter%20%26%20Beautifier&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'CSS Formatter & Beautifier — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'CSS Formatter Free Online | QuickToolify', description: 'Format and beautify CSS code. Auto-indent, minify. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'CSS Formatter', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '10200', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I format CSS online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your CSS and click Format. The tool auto-indents properties, adds consistent spacing and organizes selectors for readable, maintainable code.' } },
    { '@type': 'Question', name: 'What is CSS beautification?', acceptedAnswer: { '@type': 'Answer', text: 'CSS beautification reformats minified or poorly written CSS into properly indented, readable code with consistent spacing — making it easier to read and maintain.' } },
    { '@type': 'Question', name: 'Can this tool also minify CSS?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — switch to Minify mode to remove all whitespace and comments for the smallest possible CSS file size.' } },
    { '@type': 'Question', name: 'Is the CSS formatter free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no file size limits.' } },
    { '@type': 'Question', name: 'Does it handle CSS3 and custom properties?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — supports CSS3, media queries, custom properties (CSS variables), pseudo-classes and pseudo-elements.' } },
    { '@type': 'Question', name: 'Can I format SCSS or SASS?', acceptedAnswer: { '@type': 'Answer', text: 'The formatter primarily targets standard CSS. SCSS/SASS may partially format but for full SASS support, use a dedicated SCSS formatter.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Format CSS Code Online Free', totalTime: 'PT15S', step: [{ '@type': 'HowToStep', position: 1, name: 'Paste CSS Code', text: 'Paste your CSS code into the editor — minified, messy or unformatted.' }, { '@type': 'HowToStep', position: 2, name: 'Click Format', text: 'Press Format CSS to instantly beautify with proper indentation and spacing.' }, { '@type': 'HowToStep', position: 3, name: 'Copy Formatted CSS', text: 'Copy the clean, formatted CSS and use it in your project.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` }, { '@type': 'ListItem', position: 3, name: 'CSS Formatter', item: TOOL }] },
}

export default function CssFormatterPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader title="CSS Formatter & Beautifier" subtitle="Format & Beautify CSS Code Free Online" description="Beautify minified or messy CSS instantly. Auto-indent, consistent spacing. Also minify CSS for production. No signup, 100% free." rating={4.8} reviews="10.2K+ Reviews" category="Developer Tools" categorySlug="developer-tools" slug="css-formatter" iconBg="#dbeafe" iconColor="#2563eb" />
        <SimpleAdSlots position="top" />
        <CssFormatterClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Format</span><span className="j2p-stat-lbl">& Beautify CSS</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Minify</span><span className="j2p-stat-lbl">For Production</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">CSS3 ✓</span><span className="j2p-stat-lbl">Variables, Media Queries</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, Browser-based</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About CSS Formatter">
          <div className="j2p-seo-content">
            <h2 id="about">CSS Formatter & Beautifier — Format CSS Code Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free CSS formatter</strong> instantly beautifies minified, compressed or
              poorly written CSS into clean, properly indented code. It also works as a
              <strong> CSS minifier</strong> — removing all whitespace and comments for the smallest
              possible production file size. Perfect for front-end developers who need to
              debug minified CSS or prepare clean code for version control.
            </p>
            <h3 id="when">When Should You Format CSS?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Debugging Minified CSS', description: 'Third-party minified CSS is unreadable. Beautify it to find the exact property causing issues.' },
                { icon: '🤝', title: 'Code Reviews', description: 'Properly formatted CSS with consistent indentation makes team code reviews much easier.' },
                { icon: '📦', title: 'Production Build', description: 'Minify CSS before deploying — removes all whitespace to reduce file size by 30–50%.' },
                { icon: '🔄', title: 'Legacy Code Cleanup', description: 'Reformat old CSS files with inconsistent spacing to match modern coding standards.' },
                { icon: '📋', title: 'Copy-Paste Cleanup', description: 'CSS copied from Stack Overflow or tutorials often loses indentation. Fix it instantly.' },
                { icon: '⚡', title: 'Page Speed', description: 'Minified CSS loads faster — fewer bytes for the browser to download and parse.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Format CSS in 3 Steps" subtitle="Instant — clean, readable CSS" steps={[{ number: '1', title: 'Paste Your CSS', description: 'Paste any CSS code — minified, compressed or unformatted.' }, { number: '2', title: 'Click Format', description: 'Press Format CSS. Auto-indents, adds spacing and organizes selectors instantly.' }, { number: '3', title: 'Copy Clean CSS', description: 'Copy the formatted CSS and use it in your development or production environment.' }]} />
        <WhyChoose title="Why Use QuickToolify CSS Formatter?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools" tools={[{ name: 'JavaScript Minifier', description: 'Minify JS for faster loading', slug: 'javascript-minifier' }, { name: 'HTML Minifier', description: 'Minify HTML for production', slug: 'html-minifier' }, { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' }, { name: 'SQL Formatter', description: 'Format SQL queries beautifully', slug: 'sql-formatter' }, { name: 'Code Generator', description: 'Generate code boilerplate', slug: 'code-generator' }, { name: 'Regex Tester', description: 'Test regular expressions', slug: 'regex-tester' }]} />
        <FAQ title="CSS Formatter — Frequently Asked Questions" faqs={[{ question: 'How do I format CSS online?', answer: 'Paste CSS, click Format. Auto-indents, adds consistent spacing, organizes for readable code.' }, { question: 'What is CSS beautification?', answer: 'Reformats minified CSS into properly indented, readable code with consistent spacing.' }, { question: 'Can it also minify CSS?', answer: 'Yes — switch to Minify mode to remove all whitespace for smallest production CSS.' }, { question: 'Is it free?', answer: '100% free. No account, no size limits.' }, { question: 'Does it support CSS3?', answer: 'Yes — CSS3, media queries, custom properties, pseudo-classes and pseudo-elements.' }, { question: 'Can I format SCSS?', answer: 'Primarily for standard CSS. SCSS may partially work — for full SCSS support use a dedicated SCSS formatter.' }]} />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Developer tools, code formatters, image tools and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
