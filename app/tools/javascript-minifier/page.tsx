import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import JavascriptMinifierClient from '@/components/javascriptminifierclient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/javascript-minifier`

export const metadata: Metadata = {
  title: 'JavaScript Minifier — Minify JS Code Free Online | QuickToolify',
  description: 'Free JavaScript Minifier Online — Minify and compress JS files to reduce file size. Remove whitespace, comments, shorten variable names. Faster page loads. No signup, 100% free.',
  keywords: 'javascript minifier, js minifier online, minify javascript free, compress js online, javascript compressor, uglify js online',
  alternates: { canonical: TOOL },
  openGraph: { title: 'JavaScript Minifier — Minify JS Free Online', description: 'Minify and compress JavaScript code instantly. Smaller files, faster page loads. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=JavaScript%20Minifier&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'JavaScript Minifier — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'JavaScript Minifier Free Online | QuickToolify', description: 'Minify JS code instantly. Smaller files, faster loading. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'JavaScript Minifier', url: TOOL, applicationCategory: 'DeveloperApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '12400', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I minify JavaScript online?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your JavaScript code and click Minify. The tool removes whitespace, comments and shortens variable names to produce the smallest possible JS file.' } },
    { '@type': 'Question', name: 'What is JavaScript minification?', acceptedAnswer: { '@type': 'Answer', text: 'Minification removes all unnecessary characters from JS code — whitespace, newlines, comments — without changing functionality. Reduces file size by 30–70%.' } },
    { '@type': 'Question', name: 'Does minification break JavaScript?', acceptedAnswer: { '@type': 'Answer', text: 'No — minified JS is functionally identical to the original. Always test minified code in your environment before deploying.' } },
    { '@type': 'Question', name: 'How much can JavaScript be compressed?', acceptedAnswer: { '@type': 'Answer', text: 'Typically 30–70% size reduction. A 100KB JS file can become 30–70KB. Combined with GZIP compression, savings can exceed 80%.' } },
    { '@type': 'Question', name: 'Is this JavaScript minifier free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no file size limits, no watermark.' } },
    { '@type': 'Question', name: 'What is the difference between minification and uglification?', acceptedAnswer: { '@type': 'Answer', text: 'Minification removes whitespace/comments. Uglification also renames variables to single characters for maximum compression. Both are done by tools like UglifyJS.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Minify JavaScript Online Free', totalTime: 'PT15S', step: [{ '@type': 'HowToStep', position: 1, name: 'Paste JS Code', text: 'Paste your JavaScript code into the editor.' }, { '@type': 'HowToStep', position: 2, name: 'Click Minify', text: 'Press Minify JS to compress the code instantly.' }, { '@type': 'HowToStep', position: 3, name: 'Copy Minified Code', text: 'Copy the minified output and use it in your production environment.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Developer Tools', item: `${SITE}/category/developer-tools` }, { '@type': 'ListItem', position: 3, name: 'JavaScript Minifier', item: TOOL }] },
}

export default function JavaScriptMinifierPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader title="JavaScript Minifier" subtitle="Minify & Compress JS Code Free Online" description="Remove whitespace, comments and minify JavaScript instantly. Reduce JS file size by up to 70% for faster page loads. No signup, 100% free." rating={4.8} reviews="12.4K+ Reviews" category="Developer Tools" categorySlug="developer-tools" slug="javascript-minifier" iconBg="#dbeafe" iconColor="#2563eb" />
        <SimpleAdSlots position="top" />
        <JavascriptMinifierClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">30–70%</span><span className="j2p-stat-lbl">Size Reduction</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">ES5/ES6+</span><span className="j2p-stat-lbl">All JS Versions</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About JavaScript Minifier">
          <div className="j2p-seo-content">
            <h2 id="about">JavaScript Minifier — Compress JS Code Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free JavaScript minifier</strong> removes all unnecessary characters from
              your JS code — whitespace, newlines, comments — without changing functionality.
              A typical JS file minifies by <strong>30–70%</strong>. Combined with GZIP compression
              on your server, total savings often exceed <strong>80%</strong>. Faster JS means faster
              page loads, better Core Web Vitals scores and higher Google rankings.
            </p>
            <h3 id="why">Why Minify JavaScript?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Faster Page Loads', description: 'Smaller JS files download faster — especially critical on mobile and slow connections.' },
                { icon: '📊', title: 'Better Core Web Vitals', description: 'LCP and FID improve with smaller JS. Google uses CWV as a direct ranking signal.' },
                { icon: '💰', title: 'Lower Bandwidth Costs', description: 'Reduced file sizes mean lower CDN and hosting costs at scale.' },
                { icon: '🔒', title: 'Basic Obfuscation', description: 'Minified code is harder to read — provides minimal protection against casual copying.' },
                { icon: '📦', title: 'Smaller Bundle Size', description: 'Webpack, Vite and other bundlers benefit from pre-minified vendor scripts.' },
                { icon: '🏆', title: 'SEO Impact', description: 'Google PageSpeed scores improve with minified JS — directly affecting search ranking.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Minify JavaScript in 3 Steps" subtitle="Instant — up to 70% size reduction" steps={[{ number: '1', title: 'Paste Your JS Code', description: 'Paste your JavaScript into the editor. Works for any ES5/ES6+ code.' }, { number: '2', title: 'Click Minify', description: 'Press Minify JS. The tool instantly removes whitespace, comments and optimizes code.' }, { number: '3', title: 'Copy Minified Output', description: 'Copy the minified JS and deploy it to your production environment for faster loads.' }]} />
        <WhyChoose title="Why Minify JavaScript with QuickToolify?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Developer Tools" tools={[{ name: 'CSS Formatter', description: 'Format and beautify CSS code', slug: 'css-formatter' }, { name: 'HTML Minifier', description: 'Minify HTML for faster loading', slug: 'html-minifier' }, { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' }, { name: 'SQL Formatter', description: 'Format SQL queries beautifully', slug: 'sql-formatter' }, { name: 'Code Generator', description: 'Generate boilerplate code', slug: 'code-generator' }, { name: 'Base64 Encoder', description: 'Encode/decode Base64 strings', slug: 'base64-encoder' }]} />
        <FAQ title="JavaScript Minifier — Frequently Asked Questions" faqs={[{ question: 'How do I minify JavaScript online?', answer: 'Paste JS code, click Minify. Removes whitespace, comments and produces the smallest valid JS.' }, { question: 'What is JavaScript minification?', answer: 'Removing all unnecessary characters — whitespace, newlines, comments — without changing functionality. Reduces size 30–70%.' }, { question: 'Does minification break JavaScript?', answer: 'No — functionally identical. Always test in your environment before deploying.' }, { question: 'How much compression is achievable?', answer: 'Typically 30–70%. A 100KB file becomes 30–70KB. With GZIP, savings exceed 80%.' }, { question: 'Is it free?', answer: '100% free. No account, no size limits, no watermark.' }, { question: 'Minification vs uglification?', answer: 'Minification removes whitespace/comments. Uglification also renames variables for maximum compression.' }]} />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Developer tools, code tools, image tools and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
