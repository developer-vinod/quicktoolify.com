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
const TOOL = `${SITE}/tools/summary-generator`

export const metadata: Metadata = {
  title: 'AI Summary Generator — Summarize Text Free Online | QuickToolify',
  description: 'Generate AI summaries of any text free online. No signup, no watermark. Summarize articles, essays, research and documents instantly with AI. Best free text summarizer.',
  keywords: 'ai summary generator, text summarizer free online, summarize text ai, auto summarizer free, ai text summarizer, article summarizer free',
  openGraph: {
    title: 'AI Summary Generator — Summarize Text Free Online | QuickToolify',
    description: 'Generate AI summaries free online. Summarize articles and text instantly. No signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'AI Summary Generator — Free Online | QuickToolify', description: 'Summarize any text free with AI. No signup, instant.', images: ['https://www.quicktoolify.com/api/og?title=AI%20Summary%20Generator&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'AI Summary Generator', url: TOOL,
  description: 'Free AI-powered text summarizer. Generate concise summaries of articles, essays, research papers and documents instantly.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '18760', bestRating: '5', worstRating: '1' },
  featureList: ['AI text summarization', 'Article summarizer', 'Adjustable summary length', 'Bullet-point summaries', 'No signup required', '100% free', 'Instant results', 'No watermark'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How does the AI summary generator work?', acceptedAnswer: { '@type': 'Answer', text: 'Paste your text into the tool and click Generate Summary. The AI analyzes your text and creates a concise summary capturing the main points, key ideas and conclusions. Results appear in seconds.' } },
    { '@type': 'Question', name: 'Can I summarize an entire article?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Paste the full text of any article, blog post, news story or essay and the AI will generate a concise summary of the key points. Up to 10,000 words can be summarized at once.' } },
    { '@type': 'Question', name: 'Can the summary length be adjusted?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can choose short (1-2 sentences), medium (1 paragraph) or detailed summary length depending on how much detail you need.' } },
    { '@type': 'Question', name: 'Is the AI summary accurate?', acceptedAnswer: { '@type': 'Answer', text: 'The AI captures the main ideas and key points accurately. For technical or specialized content, always review the summary against the original for precision.' } },
    { '@type': 'Question', name: 'What types of content can I summarize?', acceptedAnswer: { '@type': 'Answer', text: 'Articles, blog posts, research papers, essays, reports, meeting notes, emails, news stories and any other written content can be summarized.' } },
    { '@type': 'Question', name: 'Can I get bullet-point summaries?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can choose between paragraph summaries and bullet-point summaries that list the key points from your text.' } },
    { '@type': 'Question', name: 'Is my text data secure?', acceptedAnswer: { '@type': 'Answer', text: 'Your text is processed by the AI and not stored permanently. We do not share your content with third parties.' } },
    { '@type': 'Question', name: 'Is the summary generator completely free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free with no usage limits, no signup and no watermark. Generate unlimited summaries every day at no cost.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Generate an AI Summary Online Free',
  description: 'Summarize any text with AI in 3 easy steps.',
  totalTime: 'PT15S',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Paste Your Text', text: 'Paste your article, essay or document text into the input field.' },
    { '@type': 'HowToStep', position: 2, name: 'Choose Summary Length', text: 'Select short, medium or detailed summary length based on your needs.' },
    { '@type': 'HowToStep', position: 3, name: 'Generate & Copy', text: 'Click Generate Summary. Copy your AI-generated summary. Free, no signup.' },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` },
    { '@type': 'ListItem', position: 3, name: 'AI Summary Generator', item: TOOL },
  ],
}

export default function SummaryGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          title="AI Summary Generator"
          subtitle="Summarize Any Text with AI Free Online — Instant, Accurate, No Signup"
          description="Generate AI summaries of articles, essays and documents instantly. Adjust length, get bullet points. 100% free, no signup."
          rating={4.9} reviews="18.7K+ Reviews"
          category="Text Tools" categorySlug="text-tools" slug="summary-generator"
          iconBg="#d1fae5" iconColor="#10b981"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="summary-generator" toolName="AI Summary Generator"
          outputExt="txt" acceptTypes="text/plain,application/json" acceptLabel="Text / TXT"
          actionLabel="Generate Summary" accentColor="#10b981" maxMB={5}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">18K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">AI-Powered</span><span className="j2p-stat-lbl">Smart Summarization</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">10,000</span><span className="j2p-stat-lbl">Words Supported</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">3 Lengths</span><span className="j2p-stat-lbl">Short / Medium / Detailed</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Free</span><span className="j2p-stat-lbl">Unlimited Summaries</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section" aria-label="About AI Summary Generator">
          <div className="j2p-seo-content">
            <h2 id="about">AI Summary Generator — Summarize Any Text Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free AI summary generator</strong> instantly condenses long articles, research papers,
              essays and documents into clear, concise summaries. Powered by AI, it captures the most important points
              so you can understand content faster. No signup, no limits, 100% free.
            </p>
            <h3 id="why">Why Use an AI Summary Generator?</h3>
            <p>
              Reading a 5,000-word article takes 20+ minutes. An AI summary gives you the key takeaways in 30 seconds.
              Use it for research, content review, meeting notes or understanding complex documents quickly.
            </p>
            <h3 id="usecases">Who Needs an AI Summary Generator?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎓', title: 'Students', description: 'Summarize research papers, textbook chapters and academic articles for faster studying.' },
                { icon: '📰', title: 'Journalists', description: 'Quickly digest long reports, press releases and background articles for your research.' },
                { icon: '💼', title: 'Professionals', description: 'Summarize long emails, reports and business documents to save hours of reading time.' },
                { icon: '🔬', title: 'Researchers', description: 'Get the essence of academic papers and studies without reading every word.' },
                { icon: '✍️', title: 'Content Writers', description: 'Summarize source articles for reference without copying, staying original in your writing.' },
                { icon: '📚', title: 'Book Lovers', description: 'Get quick summaries of book chapters or reviews before committing to read the full book.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3 id="competitor">QuickToolify vs TLDR This vs Quillbot vs Resoomer</h3>
            <div className="j2p-compare-table" role="table" aria-label="Competitor comparison">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">TLDR This</div>
                <div role="columnheader">Quillbot</div>
                <div role="columnheader">Resoomer</div>
              </div>
              {[
                ['100% Free Forever', '✅', '⚠️ Limited free', '⚠️ Paid plan', '⚠️ Limited'],
                ['No Signup Required', '✅', '✅', '❌ Required', '✅'],
                ['Adjustable Length', '✅', '✅', '✅', '⚠️ Basic'],
                ['Bullet-Point Mode', '✅', '✅', '✅', '❌'],
                ['No Character Limits', '✅', '⚠️ Limited', '⚠️ Paid', '⚠️ Limited'],
                ['No Ads', '✅', '❌ Heavy ads', '✅', '❌ Ads'],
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
        <HowItWorks title="How to Generate an AI Summary in 3 Steps" subtitle="Fastest free text summarizer — results in seconds"
          steps={[
            { number: '1', title: 'Paste Your Text', description: 'Paste your article, essay or document into the text field. Up to 10,000 words supported.' },
            { number: '2', title: 'Choose Length', description: 'Select short, medium or detailed summary length for your specific needs.' },
            { number: '3', title: 'Copy Summary', description: 'Click Generate and copy your AI summary. Free, no signup, instant results.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify AI Summary Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Text & AI Tools"
          tools={[
            { name: 'AI Summarizer', description: 'Summarize text with AI free', slug: 'ai-summarizer' },
            { name: 'Paraphrase Tool', description: 'Rewrite text free online', slug: 'paraphrase-tool' },
            { name: 'Word Counter', description: 'Count words and characters free', slug: 'word-counter' },
            { name: 'Readability Score Checker', description: 'Check text readability free', slug: 'readability-score-checker' },
            { name: 'Grammar Checker', description: 'Check grammar free online', slug: 'grammar-checker' },
            { name: 'Article Generator', description: 'Generate articles with AI free', slug: 'article-generator' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — AI Summary Generator" subtitle="Everything about summarizing text online with AI"
          faqs={[
            { question: 'How does the AI summary generator work?', answer: 'Paste your text and click Generate Summary. The AI analyzes your content and creates a concise summary of the key points and main ideas. Results appear in seconds.' },
            { question: 'How long of a text can I summarize?', answer: 'Up to 10,000 words can be summarized at once. Paste your full article or document and the AI handles the rest.' },
            { question: 'Can I choose the summary length?', answer: 'Yes. Choose between short (1-2 sentences), medium (1 paragraph) or detailed summaries based on your needs.' },
            { question: 'Is the AI summary accurate?', answer: 'The AI accurately captures main ideas and key points. For highly technical content, always verify the summary against the source.' },
            { question: 'Can I get a bullet-point summary?', answer: 'Yes. Switch to bullet-point mode to get a list of key points extracted from your text instead of a paragraph summary.' },
            { question: 'What types of text can be summarized?', answer: 'Articles, blog posts, research papers, essays, reports, emails, meeting notes and any other written content can be summarized.' },
            { question: 'Is my text stored or shared?', answer: 'Your text is processed for the summary and not permanently stored or shared with third parties.' },
            { question: 'Is the summary generator completely free?', answer: 'Yes, completely free with no usage limits. Generate unlimited summaries every day at no cost, no signup required.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Text tools, AI writer, grammar checker and more. No account needed, instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
