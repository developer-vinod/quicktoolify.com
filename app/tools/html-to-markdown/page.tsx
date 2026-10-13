import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import HtmlToMarkdownClient from './HtmlToMarkdownClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/html-to-markdown`;

export const metadata: Metadata = {
  title: 'HTML to Markdown Converter   -   Free Online Tool',
  description: 'Convert HTML code to Markdown instantly. Free online HTML to Markdown converter for developers, writers, and content editors.',
  keywords: 'html to markdown converter, convert html to markdown, html markdown tool, markdown generator, free html converter',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'HTML to Markdown Converter   -   Free Online | QuickToolify',
    description: 'Convert HTML code to Markdown format instantly with a free online converter.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=HTML%20to%20Markdown%20Converter&category=Converter+Tools&color=%2306b6d4&emoji=%F0%9F%94%84`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HTML to Markdown Converter   -   Free',
    description: 'Instantly convert HTML to Markdown with a free online tool. No signup required.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  { question: 'What does HTML to Markdown conversion do?', answer: 'HTML to Markdown conversion transforms HTML elements like headings, links, lists, and formatting into Markdown syntax that is easy to read and edit.' },
  { question: 'Is this tool free?', answer: 'Yes, it is completely free and works entirely in your browser without signup or installation.' },
  { question: 'Can I use this for documentation or blog posts?', answer: 'Absolutely. Converting HTML to Markdown is ideal for documentation, blog content, and static site generators like Jekyll or Hugo.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'HTML to Markdown Converter',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Convert HTML code to Markdown syntax instantly online for free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
  },
];

const relatedTools = [
  { name: 'Base64 Encoder/Decoder', slug: 'base64-encoder', description: 'Encode and decode Base64 strings instantly.', icon: '64', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
  { name: 'Binary to Text', slug: 'binary-to-text', description: 'Convert binary code to text and vice versa.', icon: '01', iconBg: '#dbeafe', iconColor: '#3b82f6' },
  { name: 'URL Encoder/Decoder', slug: 'url-encoder', description: 'Encode and decode URL strings.', icon: 'ðŸ”—', iconBg: '#fef3c7', iconColor: '#f59e0b' },
];


const _howToSchema_html_to_markdown = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use HTML to Markdown Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the HTML to Markdown Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/html-to-markdown' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the HTML to Markdown Converter requires.", url: 'https://www.quicktoolify.com/tools/html-to-markdown' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/html-to-markdown' }
  ],
};

const _breadcrumbSchema_html_to_markdown = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Converter Tools", item: 'https://www.quicktoolify.com/category/converter-tools' },
    { '@type': 'ListItem', position: 3, name: "HTML to Markdown Converter", item: 'https://www.quicktoolify.com/tools/html-to-markdown' },
  ],
};

export default function HtmlToMarkdownPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <ToolLayout activeCategorySlug="converter-tools">
        <ToolHeader
          title="HTML to Markdown Converter"
          subtitle="Convert HTML Code to Markdown Instantly"
          description="Turn HTML into Markdown quickly for documentation, blogs, and static site content. Free online conversion tool."
          rating={4.8}
          reviews="1.1K+ Reviews"
          category="Converter Tools"
          categorySlug="converter-tools"
          slug="html-to-markdown"
          iconBg="#f5f3ff"
          iconColor="#7c3aed"
        />

        <SimpleAdSlots position="top" />
        <HtmlToMarkdownClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">HTML</span><span className="j2p-stat-lbl">â†’ Markdown</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Clean</span><span className="j2p-stat-lbl">Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About html-to-markdown">
          <div className="j2p-seo-content">
            <h2 id="about">HTML to Markdown Converter â€” Convert HTML to Markdown Free Online</h2>
            <p>Convert HTML code to clean Markdown syntax instantly. Perfect for migrating content to GitHub, Jekyll, Hugo or Markdown-based CMS.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Convert HTML to Markdown Fast</h2>
            <p>Use this free tool to convert HTML code to clean Markdown format. It supports headings, paragraphs, links, lists, bold, italic, and inline code so you can reuse content in Markdown editors and static site generators.</p>

            <h3>Why use HTML to Markdown?</h3>
            <p>Markdown is easier to read and edit than HTML, especially in documentation, README files, and blog posts. This tool helps you migrate HTML content into Markdown without manually rewriting tags.</p>

            <h3>Perfect for developers and content writers</h3>
            <ul>
              <li>Convert HTML templates into Markdown snippets</li>
              <li>Move web content to Markdown-based CMS systems</li>
              <li>Create documentation from HTML source quickly</li>
            </ul>
          </div>
        </section>

        <SimpleAdSlots position="middle" />
        <HowItWorks
          steps={[
            { number: '1', title: 'Paste your HTML', description: 'Add your HTML code into the editor.' },
            { number: '2', title: 'Convert to Markdown', description: 'The tool automatically converts HTML to Markdown syntax.' },
            { number: '3', title: 'Copy and use', description: 'Copy your Markdown output and paste it into your editor or CMS.' },
          ]}
        />
        <WhyChoose
          title="Why Use HTML to Markdown Converter?"
          features={[
            { title: 'Quick conversion', description: 'Instantly turn HTML code into Markdown format.' },
            { title: 'No signup needed', description: 'Use the tool for free immediately in your browser.' },
            { title: 'Supports common HTML tags', description: 'Handles headings, links, lists, bold, italic, and code blocks.' },
          ]}
        />

        <SimpleAdSlots position="between" />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Converter Tools" tools={relatedTools} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
