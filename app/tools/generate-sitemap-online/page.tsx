import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
import GenerateSitemapClient from './GenerateSitemapClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/generate-sitemap-online`

export const metadata: Metadata = {
  title: 'Generate XML Sitemap Online Free — Sitemap Generator | QuickToolify',
  description: 'Generate XML sitemap online free. Create a complete sitemap.xml for any website instantly — no signup, no watermark, 100% free. Best sitemap generator.',
  keywords: 'generate xml sitemap online free, xml sitemap generator, sitemap.xml creator, free sitemap generator, sitemap generator online, create sitemap free, website sitemap generator, seo sitemap tool',
  openGraph: {
    title: 'Generate XML Sitemap Online Free — Sitemap Generator | QuickToolify',
    description: 'Generate XML sitemap online free. Create sitemap.xml instantly — no signup, 100% free.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'XML Sitemap Generator Free Online | QuickToolify', description: 'Generate XML sitemap free. No signup required.', images: ['https://www.quicktoolify.com/api/og?title=Generate%20XML%20Sitemap%20Online%20Free&category=SEO%20Tools&color=%2310b981&emoji=%F0%9F%93%88'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'XML Sitemap Generator', url: TOOL,
  description: 'Free online XML sitemap generator. Create a complete sitemap.xml for any domain to improve SEO and search engine indexing.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '9240', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is an XML sitemap?', acceptedAnswer: { '@type': 'Answer', text: 'An XML sitemap is a file that lists all important URLs on your website. It helps search engines like Google and Bing discover and crawl your pages more efficiently, improving SEO and indexing speed.' } },
    { '@type': 'Question', name: 'How do I create an XML sitemap for my website?', acceptedAnswer: { '@type': 'Answer', text: 'Enter your domain URL in the QuickToolify XML Sitemap Generator, click Generate, and copy or download your sitemap.xml. Then upload it to your website root and submit it to Google Search Console.' } },
    { '@type': 'Question', name: 'Where should I put my sitemap.xml file?', acceptedAnswer: { '@type': 'Answer', text: 'Place sitemap.xml in your website root directory, accessible at yourdomain.com/sitemap.xml. Also add the sitemap URL to your robots.txt file using: Sitemap: https://yourdomain.com/sitemap.xml' } },
    { '@type': 'Question', name: 'How do I submit my sitemap to Google?', acceptedAnswer: { '@type': 'Answer', text: 'Go to Google Search Console, select your property, click Sitemaps in the left menu, enter your sitemap URL (e.g., sitemap.xml), and click Submit. Google will begin crawling your URLs.' } },
    { '@type': 'Question', name: 'How often should I update my sitemap?', acceptedAnswer: { '@type': 'Answer', text: 'Update your sitemap whenever you add, remove, or significantly change pages. For active blogs or e-commerce sites, update weekly or generate dynamically via your CMS.' } },
    { '@type': 'Question', name: 'What is the changefreq field in XML sitemap?', acceptedAnswer: { '@type': 'Answer', text: 'The changefreq field hints to crawlers how often a page changes. Valid values are: always, hourly, daily, weekly, monthly, yearly, never. Note that search engines treat this as a hint, not a rule.' } },
    { '@type': 'Question', name: 'What is the priority field in a sitemap?', acceptedAnswer: { '@type': 'Answer', text: 'The priority field (0.0 to 1.0) indicates relative importance of pages on your site. Default is 0.5. Your homepage typically gets 1.0, category pages 0.8, and individual posts 0.6.' } },
    { '@type': 'Question', name: 'Does a sitemap directly improve Google rankings?', acceptedAnswer: { '@type': 'Answer', text: 'A sitemap does not directly boost rankings but ensures all your pages are discovered and indexed by Google. Unindexed pages cannot rank. For new or large sites, a sitemap is essential for SEO.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Generate an XML Sitemap Online Free',
  totalTime: 'PT2M',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', name: 'Enter Your Domain URL', text: 'Type your website domain (e.g., https://yourdomain.com) into the input field. No signup needed.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Generate Sitemap', text: 'Click Generate Sitemap to create a properly formatted XML sitemap with your URLs, priorities, and change frequencies.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Copy or Download', text: 'Copy the XML sitemap to clipboard or download sitemap.xml. Upload to your website root and submit to Google Search Console.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'SEO Tools', item: `${SITE}/category/seo-tools` },
    { '@type': 'ListItem', position: 3, name: 'XML Sitemap Generator', item: TOOL },
  ],
}

export default function GenerateSitemapOnlinePage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="seo-tools">
        <ToolHeader
          title="XML Sitemap Generator"
          subtitle="Generate XML Sitemap Online Free — Create sitemap.xml in Seconds"
          description="Generate a complete XML sitemap for any website. Add your domain, get a ready-to-upload sitemap.xml. No signup, no watermark, 100% free."
          rating={4.9} reviews="9.2K+ Reviews"
          category="SEO Tools" categorySlug="seo-tools" slug="generate-sitemap-online"
          iconBg="#fce7f3" iconColor="#ec4899"
        />
        <SimpleAdSlots position="top" />
        <GenerateSitemapClient />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">9K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All Sites</span><span className="j2p-stat-lbl">Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Generation</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Google</span><span className="j2p-stat-lbl">Ready Format</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Generate XML Sitemap Online Free — Create sitemap.xml for Any Website</h2>
            <p>QuickToolify&apos;s <strong>free XML sitemap generator</strong> creates a perfectly formatted sitemap.xml for your website. Enter your domain, generate, and submit to Google — all in under 2 minutes.</p>
            <h3>Why Does Your Website Need an XML Sitemap?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔍', title: 'Faster Indexing', description: 'Google discovers and indexes your pages faster when you provide a complete sitemap.xml.' },
                { icon: '📄', title: 'New Website SEO', description: 'New sites with few backlinks rely on sitemaps to get pages discovered and indexed by search engines.' },
                { icon: '🏪', title: 'E-commerce Sites', description: 'Submit thousands of product URLs to ensure every product page gets crawled and indexed.' },
                { icon: '📝', title: 'Content Blogs', description: 'Ensure every blog post, category, and tag page is discovered and indexed by Google.' },
                { icon: '🌐', title: 'Multilingual Sites', description: 'Include hreflang annotations in sitemaps to help Google understand language targeting.' },
                { icon: '📈', title: 'Improve Crawl Budget', description: 'Guide Google to your most important pages by organizing your sitemap by priority.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Other XML Sitemap Generators</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Google Sitemap Gen</div>
                <div role="columnheader">Screaming Frog</div>
                <div role="columnheader">Yoast SEO</div>
              </div>
              {[
                ['100% Free',            '✅', '✅', '❌ Paid (500+ URLs)', '⚠️ Plugin required'],
                ['No Signup',            '✅', '❌ Google account', '❌ Required', '❌ WP account'],
                ['Instant Generation',   '✅', '⚠️ Crawl required', '⚠️ Crawl required', '⚠️ CMS only'],
                ['Custom Priority',      '✅', '✅', '✅', '⚠️ Limited'],
                ['Download .xml File',   '✅', '✅', '✅', '✅'],
                ['No Installation',      '✅', '✅', '❌ Desktop app', '❌ WP plugin'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Generate XML Sitemap in 3 Steps" subtitle="Create your sitemap.xml in under 2 minutes"
          steps={[
            { number: '1', title: 'Enter Domain URL', description: 'Type your website domain (e.g., https://yourdomain.com) into the input field.' },
            { number: '2', title: 'Generate Sitemap', description: 'Click Generate Sitemap to create a properly formatted XML sitemap instantly.' },
            { number: '3', title: 'Download & Submit', description: 'Download sitemap.xml, upload to your site root, and submit to Google Search Console.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify XML Sitemap Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free SEO Tools"
          tools={[
            { name: 'Robots.txt Generator', description: 'Create robots.txt file free online', slug: 'robots-txt-generator' },
            { name: 'Meta Tag Analyzer', description: 'Analyze meta tags for SEO', slug: 'meta-tag-analyzer' },
            { name: 'Google SERP Preview', description: 'Preview your Google listing', slug: 'serp-preview' },
            { name: 'Schema Markup Generator', description: 'Generate JSON-LD schema free', slug: 'schema-generator' },
            { name: 'Keyword Density Checker', description: 'Check keyword density free', slug: 'keyword-density-checker' },
            { name: 'Canonical URL Checker', description: 'Check canonical URL issues', slug: 'canonical-url-checker' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — XML Sitemap Generator" subtitle="Everything about creating XML sitemaps for SEO"
          faqs={[
            { question: 'What is an XML sitemap?', answer: 'An XML sitemap lists all important URLs on your website to help search engines discover and crawl your pages efficiently, improving SEO and indexing speed.' },
            { question: 'How do I create a sitemap.xml?', answer: 'Enter your domain URL in the generator, click Generate, then download your sitemap.xml and upload it to your website root directory.' },
            { question: 'Where should I put my sitemap.xml file?', answer: 'Place sitemap.xml in your website root — accessible at yourdomain.com/sitemap.xml. Also add the URL to your robots.txt file.' },
            { question: 'How do I submit my sitemap to Google?', answer: 'Go to Google Search Console, click Sitemaps in the left menu, enter your sitemap URL, and click Submit.' },
            { question: 'How often should I update my sitemap?', answer: 'Update whenever you add or remove pages. For active blogs, update weekly or generate dynamically via your CMS.' },
            { question: 'What is the changefreq field?', answer: 'changefreq hints to crawlers how often a page changes. Values: always, hourly, daily, weekly, monthly, yearly, never. Search engines treat this as a hint.' },
            { question: 'What is the priority field in a sitemap?', answer: 'Priority (0.0 to 1.0) indicates relative importance. Homepage gets 1.0, category pages 0.8, individual posts 0.6.' },
            { question: 'Does a sitemap improve Google rankings?', answer: 'A sitemap ensures all pages are indexed. Unindexed pages cannot rank. For new or large sites, a sitemap is essential for SEO.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered SEO Tools" subtitle="Sitemap generator, robots.txt, meta tag analyzer and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
