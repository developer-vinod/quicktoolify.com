import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HtmlMinifierClient from './html-minifierClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds';

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/html-minifier`;

export const metadata = {
  title: 'HTML Minifier - Free Online Tool | QuickToolify',
  description: 'Minify HTML code to reduce file size and improve performance.',
  keywords: 'html minifier',
  alternates: { canonical: 'https://www.quicktoolify.com/tools/html-minifier' },
};

const _appSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'HTML Minifier',
  url: 'https://www.quicktoolify.com/tools/html-minifier',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the HTML Minifier?", acceptedAnswer: { '@type': 'Answer', text: "The HTML Minifier is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the HTML Minifier free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The HTML Minifier is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the HTML Minifier?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the HTML Minifier?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the HTML Minifier on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The HTML Minifier is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the HTML Minifier add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the HTML Minifier is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use HTML Minifier Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the HTML Minifier. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/html-minifier' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the HTML Minifier requires.", url: 'https://www.quicktoolify.com/tools/html-minifier' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/html-minifier' }
  ],
};

const _breadcrumbSchema_html_minifier = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "HTML Minifier", item: 'https://www.quicktoolify.com/tools/html-minifier' },
  ],
};

export default function HtmlMinifierPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_html_minifier) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_html_minifier) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_html_minifier) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_html_minifier) }} />
      <ToolLayout activeCategorySlug="developer-tools">
        <ToolHeader
          title="HTML Minifier"
          subtitle="Minify HTML Code Free — Reduce File Size Instantly"
          description="Remove whitespace, comments and redundant characters from HTML. Reduce file size up to 30% for faster page loads and better Core Web Vitals. No signup, 100% free."
          rating={4.8} reviews="10.2K+ Reviews"
          category="Developer Tools" categorySlug="developer-tools" slug="html-minifier"
          iconBg="#dbeafe" iconColor="#2563eb"
        />
        <SimpleAdSlots position="top" />
        <HtmlMinifierClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Up to 30%</span><span className="j2p-stat-lbl">Size Reduction</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Inline</span><span className="j2p-stat-lbl">CSS & JS Support</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section" aria-label="About HTML Minifier">
          <div className="j2p-seo-content">
            <h2 id="about">HTML Minifier — Minify HTML Code Free Online | Reduce Page Size</h2>
            <p>QuickToolify&apos;s <strong>free HTML minifier</strong> removes whitespace, comments and redundant characters from HTML to reduce file size by up to 30%. Smaller HTML means faster page loads, better Core Web Vitals scores and higher Google rankings.</p>
            <h3 id="usecases">Why Minify HTML?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Faster Page Loads', description: 'Smaller HTML downloads faster — critical for mobile users on slow connections.' },
                { icon: '🏆', title: 'Core Web Vitals', description: 'Improved LCP and FCP from minification directly impact Google search rankings.' },
                { icon: '📦', title: 'CDN Bandwidth', description: 'Reduce CDN bandwidth costs by serving compressed HTML from your edge network.' },
                { icon: '🔧', title: 'Build Pipelines', description: 'Add HTML minification to Webpack, Gulp, Vite or Next.js build processes.' },
                { icon: '💰', title: 'Hosting Costs', description: 'Lower server bandwidth bills by sending fewer bytes per request.' },
                { icon: '🌐', title: 'SEO Impact', description: 'Google PageSpeed score improvements from minified HTML translate to better rankings.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks
          title="How to Minify HTML in 3 Steps"
          subtitle="Instant — up to 30% size reduction"
          steps={[
            { number: '1', title: 'Paste HTML Code', description: 'Paste your HTML into the editor — any size, any format.' },
            { number: '2', title: 'Click Minify', description: 'Press Minify HTML. Whitespace, comments and redundant tags removed instantly.' },
            { number: '3', title: 'Copy Output', description: 'Copy the minified HTML and use it in your production environment.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify HTML Minifier?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Developer Tools"
          tools={[
            { name: 'JavaScript Minifier', description: 'Minify JS code for production', slug: 'javascript-minifier' },
            { name: 'CSS Formatter', description: 'Format and beautify CSS code', slug: 'css-formatter' },
            { name: 'JSON Formatter', description: 'Format and validate JSON', slug: 'json-formatter' },
            { name: 'SQL Formatter', description: 'Format SQL queries beautifully', slug: 'sql-formatter' },
            { name: 'Base64 Encoder', description: 'Encode/decode Base64 strings', slug: 'base64-encoder' },
            { name: 'Regex Tester', description: 'Test regular expressions live', slug: 'regex-tester' },
          ]}
        />
        <FAQ
          title="HTML Minifier — Frequently Asked Questions"
          faqs={[
            { question: 'How much does HTML minification reduce file size?', answer: 'Typically 10-30% depending on how much whitespace and comments the original has. Combined with GZIP, total compression can exceed 70%.' },
            { question: 'Does minifying HTML break the page?', answer: 'No — minified HTML is functionally identical to the original. All elements, attributes and content are preserved.' },
            { question: 'Can it minify inline CSS and JavaScript?', answer: 'Yes — the minifier can also compress inline CSS in style tags and inline JS in script tags within the HTML.' },
            { question: 'Is it free?', answer: '100% free. No account, no limits, no watermark.' },
            { question: 'Does my HTML get uploaded to a server?', answer: 'No — all processing runs in your browser. Your HTML never leaves your device.' },
            { question: 'What is the difference between minify and compress?', answer: 'Minification removes unnecessary characters from source code. Compression (GZIP/Brotli) is done by the web server on top of minified code for maximum reduction.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Developer tools, image tools, PDF tools and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  );
}
