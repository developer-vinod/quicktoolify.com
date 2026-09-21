import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/text-summarizer-pro`

export const metadata: Metadata = {
  title: 'Text Summarizer Pro — Summarize with Compression Ratio | QuickToolify',
  description: 'Advanced text summarizer with adjustable compression ratio. Summarize text to 10%-90% of original length free. No signup, no watermark. Pro-level text condensing tool.',
  keywords: 'text summarizer pro, summarize text with ratio, adjustable summary length, advanced text summarizer, text compression tool, summarize percentage free',
  openGraph: {
    title: 'Text Summarizer Pro — Summarize with Compression Ratio | QuickToolify',
    description: 'Advanced text summarizer with adjustable ratio. Compress text to any length free. No signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Text Summarizer Pro — Free Online | QuickToolify', description: 'Summarize text with ratio control. No signup, free.', images: ['https://www.quicktoolify.com/api/og?title=Text%20Summarizer%20Pro&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Text Summarizer Pro', url: TOOL,
  description: 'Advanced free text summarizer with adjustable compression ratio. Summarize any text to a specific percentage of its original length.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '9430', bestRating: '5', worstRating: '1' },
  featureList: ['Adjustable compression ratio', 'Sentence scoring algorithm', 'Keyword extraction', 'Multiple summary modes', 'No signup required', '100% free', 'Instant results', 'No watermark'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is a text summarizer with compression ratio?', acceptedAnswer: { '@type': 'Answer', text: 'A text summarizer with compression ratio lets you specify exactly how much to condense your text — for example, summarize to 30% of the original length. This gives you precise control over summary detail.' } },
    { '@type': 'Question', name: 'How does sentence scoring work in text summarization?', acceptedAnswer: { '@type': 'Answer', text: 'The algorithm scores each sentence based on keyword frequency, position in the text, and semantic importance. Higher-scoring sentences are included in the summary while lower-scoring ones are removed.' } },
    { '@type': 'Question', name: 'What compression ratios are available?', acceptedAnswer: { '@type': 'Answer', text: 'You can set the compression ratio from 10% (very short) to 90% (lightly condensed). 30-50% is typically ideal for a good balance of brevity and completeness.' } },
    { '@type': 'Question', name: 'How is Text Summarizer Pro different from a basic summarizer?', acceptedAnswer: { '@type': 'Answer', text: 'Text Summarizer Pro offers adjustable compression ratios, multiple summarization algorithms (extractive and abstractive), keyword extraction, and sentence scoring — far more control than basic one-click summarizers.' } },
    { '@type': 'Question', name: 'Can I extract keywords with this tool?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The Pro summarizer also shows you the top keywords extracted from your text, which is useful for SEO, content analysis and research.' } },
    { '@type': 'Question', name: 'What is the maximum text length for summarization?', acceptedAnswer: { '@type': 'Answer', text: 'Up to 20,000 words can be processed at once. For longer documents, split them into sections for best results.' } },
    { '@type': 'Question', name: 'Is Text Summarizer Pro free to use?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no usage limits, no watermark. All Pro features are available at no cost.' } },
    { '@type': 'Question', name: 'What languages does it support?', acceptedAnswer: { '@type': 'Answer', text: 'Text Summarizer Pro works best with English text. Basic summarization is available for other major languages including Spanish, French, German, and Portuguese.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Use Text Summarizer Pro Online Free',
  description: 'Summarize text with compression ratio control in 3 easy steps.',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste Your Text', text: 'Paste your text (article, essay, report) into the input field. Up to 20,000 words.' },
    { '@type': 'HowToStep', position: 2, name: 'Set Compression Ratio', text: 'Adjust the compression slider to set how much of the original text to retain (10%-90%).' },
    { '@type': 'HowToStep', position: 3, name: 'Generate & Copy', text: 'Click Summarize. Get your compressed summary and keywords instantly. Free, no signup.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` },
    { '@type': 'ListItem', position: 3, name: 'Text Summarizer Pro', item: TOOL },
  ],
}

export default function TextSummarizerProPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          title="Text Summarizer Pro"
          subtitle="Advanced Text Summarizer with Adjustable Compression Ratio — Free Online"
          description="Summarize text to any compression ratio. Sentence scoring, keyword extraction. No signup, 100% free."
          rating={4.9} reviews="9.4K+ Reviews"
          category="Text Tools" categorySlug="text-tools" slug="text-summarizer-pro"
          iconBg="#d1fae5" iconColor="#10b981"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="text-summarizer-pro" toolName="Text Summarizer Pro"
          outputExt="txt" acceptTypes="text/plain,application/json" acceptLabel="Text / TXT"
          actionLabel="Summarize Pro" accentColor="#10b981" maxMB={5}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">9K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">10%-90%</span><span className="j2p-stat-lbl">Compression Range</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">20,000</span><span className="j2p-stat-lbl">Words Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Keyword</span><span className="j2p-stat-lbl">Extraction Included</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">All Pro Features</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section" aria-label="About Text Summarizer Pro">
          <div className="j2p-seo-content">
            <h2 id="about">Text Summarizer Pro — Advanced Summarization with Compression Ratio Control</h2>
            <p>
              QuickToolify&apos;s <strong>Text Summarizer Pro</strong> goes beyond basic summarization.
              Set the exact compression ratio (10%-90%), choose your summarization algorithm, and extract
              top keywords — all free, no signup required.
            </p>
            <h3 id="why">Why Use an Advanced Text Summarizer?</h3>
            <p>
              Basic summarizers give you one-size-fits-all summaries. Text Summarizer Pro lets you control
              exactly how much detail to retain — critical for professional research, content creation, and academic work.
            </p>
            <h3 id="usecases">Advanced Use Cases for Text Summarizer Pro</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🔬', title: 'Academic Research', description: 'Condense lengthy research papers to specific lengths for literature reviews and annotations.' },
                { icon: '📊', title: 'Business Reports', description: 'Compress detailed reports to executive summaries with precise control over detail level.' },
                { icon: '🔑', title: 'Keyword Analysis', description: 'Extract top keywords from any text for SEO research, content strategy or analysis.' },
                { icon: '📰', title: 'News Digest', description: 'Quickly condense multiple news articles to specific paragraph counts for daily briefings.' },
                { icon: '🎓', title: 'Study Notes', description: 'Compress textbook chapters to custom percentages for efficient note-taking and revision.' },
                { icon: '⚖️', title: 'Legal Document Review', description: 'Summarize lengthy legal documents to specific detail levels for quick case review.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3 id="competitor">QuickToolify vs Quillbot vs TLDR This vs Scholarcy</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Quillbot</div>
                <div role="columnheader">TLDR This</div>
                <div role="columnheader">Scholarcy</div>
              </div>
              {[
                ['Compression Ratio Control', '✅', '⚠️ Limited', '❌', '❌'],
                ['Keyword Extraction', '✅', '❌', '✅', '✅'],
                ['100% Free', '✅', '⚠️ Paid plan', '⚠️ Limited', '❌ Paid'],
                ['No Signup Required', '✅', '❌ Required', '✅', '❌ Required'],
                ['20K Word Limit', '✅', '⚠️ Paid', '⚠️ Limited', '✅'],
                ['Multiple Algorithms', '✅', '✅', '❌', '✅'],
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
        <HowItWorks title="How to Use Text Summarizer Pro in 3 Steps" subtitle="Advanced text compression — results in seconds"
          steps={[
            { number: '1', title: 'Paste Your Text', description: 'Paste your article, report or document. Up to 20,000 words supported.' },
            { number: '2', title: 'Set Compression Ratio', description: 'Drag the slider to set how much detail to keep — from 10% (ultra-brief) to 90% (lightly trimmed).' },
            { number: '3', title: 'Get Summary & Keywords', description: 'Click Summarize. Get your compressed summary plus extracted keywords. Free, no signup.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Text Summarizer Pro?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Text & AI Tools"
          tools={[
            { name: 'AI Summarizer', description: 'Summarize text with AI free', slug: 'ai-summarizer' },
            { name: 'Summary Generator', description: 'Generate summaries free', slug: 'summary-generator' },
            { name: 'Paraphrase Tool', description: 'Rewrite text free online', slug: 'paraphrase-tool' },
            { name: 'Word Counter', description: 'Count words and characters', slug: 'word-counter' },
            { name: 'Readability Score Checker', description: 'Check text readability free', slug: 'readability-score-checker' },
            { name: 'Grammar Checker', description: 'Check grammar free online', slug: 'grammar-checker' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Text Summarizer Pro" subtitle="Everything about advanced text summarization online"
          faqs={[
            { question: 'What is a text summarizer with compression ratio?', answer: 'It lets you set exactly how much to condense text — e.g., compress to 30% of original length. This gives precise control unlike basic one-click summarizers.' },
            { question: 'What compression ratios are supported?', answer: 'From 10% (very brief summary) to 90% (lightly condensed). 30-50% is ideal for most use cases.' },
            { question: 'How does sentence scoring work?', answer: 'Each sentence is scored based on keyword frequency, position, and semantic importance. Top-scoring sentences form the summary.' },
            { question: 'Can I extract keywords from my text?', answer: 'Yes. Text Summarizer Pro automatically extracts the top keywords from your text alongside the summary.' },
            { question: 'How is this different from a basic summarizer?', answer: 'You get compression ratio control, multiple algorithms (extractive and abstractive), keyword extraction, and sentence scoring — far more control than basic tools.' },
            { question: 'What is the maximum text length?', answer: 'Up to 20,000 words can be processed at once. Split longer documents into sections for best results.' },
            { question: 'Does it support languages other than English?', answer: 'It works best with English. Basic summarization is available for Spanish, French, German and Portuguese.' },
            { question: 'Is Text Summarizer Pro free?', answer: 'Yes, completely free. All Pro features including compression ratio, keyword extraction and multiple algorithms are available at no cost.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Text tools, AI writer, summarizer and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
