import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import PlagiarismClient from './PlagiarismClient'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/plagiarism-detector-pro`

export const metadata: Metadata = {
  title: 'Plagiarism Checker Advanced â€” Detect Duplicate Content Free | QuickToolify',
  description: 'Check text for plagiarism and duplicate content instantly. Advanced plagiarism detector for SEO, students, and writers. Free, no signup required.',
  keywords: 'plagiarism checker advanced free, duplicate content checker, plagiarism detector online, check plagiarism free',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Plagiarism Checker Advanced â€” Detect Duplicate Content Free',
    description: 'Detect plagiarism and duplicate content instantly. Free, no signup required.',
    type: 'website', url: TOOL, siteName: 'QuickToolify',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Plagiarism%20Checker%20Advanced&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F', width: 1200, height: 630, alt: 'Plagiarism Checker Advanced â€” Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Plagiarism Checker â€” Free Online', description: 'Detect duplicate content instantly. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Plagiarism%20Checker%20Advanced&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const faqs = [
  { question: 'How does the plagiarism checker work?', answer: 'The tool analyzes your text for sentence patterns, n-gram overlaps, and checks against publicly searchable web content to estimate similarity scores and flag potentially duplicate passages.' },
  { question: 'Is this plagiarism checker free?', answer: 'Yes â€” completely free with no signup, no word limits, and no account required.' },
  { question: 'What is a safe plagiarism score?', answer: 'For academic work, under 10% is generally considered acceptable. For SEO content, aim for 0% duplicate content to avoid Google penalties.' },
  { question: 'Can I check content for SEO duplicate issues?', answer: 'Yes. The tool is designed for both academic plagiarism checking and SEO duplicate content detection to protect your search rankings.' },
  { question: 'What file formats are supported?', answer: 'You can paste text directly or upload .txt and .docx files for checking.' },
  { question: 'How long can the text be?', answer: 'You can check up to 2000 words at once. For longer documents, split into sections.' },
  { question: 'Is my text stored or shared?', answer: 'No. Text is processed in real time and never stored on any server. Your content stays private.' },
  { question: 'Can I use this for student essays?', answer: 'Yes. Students, teachers, and content writers all use this tool to check for accidental plagiarism before submission.' },
]

const steps = [
  { number: '01', title: 'Paste or Upload Text', description: 'Paste your text directly into the editor or upload a .txt or .docx file.' },
  { number: '02', title: 'Run Plagiarism Check', description: 'Click the Check Plagiarism button. The tool analyzes the text and highlights suspicious passages.' },
  { number: '03', title: 'Review Results', description: 'See your overall similarity score and review highlighted duplicate sentences with source suggestions.' },
]

const features = [
  { title: 'SEO & Academic Use', description: 'Designed for both content writers avoiding Google penalties and students checking essays.' },
  { title: 'Sentence-Level Highlights', description: 'Highlights individual sentences that are flagged as potentially duplicate.' },
  { title: 'Similarity Score', description: 'Shows a clear percentage score so you know exactly how much needs rewriting.' },
  { title: 'No Word Limit', description: 'Check up to 2000 words at once â€” no artificial restrictions.' },
  { title: '100% Private', description: 'Text is never stored or shared. Fully private analysis.' },
  { title: 'Free Forever', description: 'No signup, no credit card, unlimited checks at zero cost.' },
]

const relatedTools = [
  { name: 'Grammar Checker', slug: 'grammar-checker', description: 'Fix grammar errors instantly.', category: 'Text Tools' },
  { name: 'Paraphrase Tool', slug: 'paraphrase', description: 'Rewrite content to avoid plagiarism.', category: 'Text Tools' },
  { name: 'AI Article Generator', slug: 'article-generate', description: 'Generate unique articles with AI.', category: 'AI Tools' },
  { name: 'Content Optimizer', slug: 'content-optimize', description: 'Optimize content for SEO.', category: 'SEO Tools' },
  { name: 'Meta Description Generator', slug: 'meta-description', description: 'Generate SEO meta descriptions.', category: 'SEO Tools' },
  { name: 'Text Summarizer Pro', slug: 'text-summarizer-pro', description: 'Summarize long text instantly.', category: 'Text Tools' },
]

const schemas = {
  app: {
    '@context': 'https://schema.org', '@type': 'SoftwareApplication',
    name: 'Plagiarism Checker - Advanced', url: TOOL, applicationCategory: 'EducationApplication', operatingSystem: 'Web Browser',
    description: 'Free advanced plagiarism checker. Detect duplicate content for SEO and academic writing. Highlights suspicious passages with similarity scores.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '8300', bestRating: '5', worstRating: '1' },
    creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
  },
  faq: {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
  },
  howTo: {
    '@context': 'https://schema.org', '@type': 'HowTo',
    name: 'How to Check for Plagiarism Free Online', totalTime: 'PT30S',
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.description })),
  },
  breadcrumb: {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Text Tools', item: `${SITE}/category/text-tools` },
      { '@type': 'ListItem', position: 3, name: 'Plagiarism Checker', item: TOOL },
    ],
  },
}

export default function PlagiarismDetectorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          title="Plagiarism Checker Advanced â€” Detect Duplicate Content Free"
          subtitle="Check text for plagiarism and duplicate content instantly"
          description="Advanced plagiarism detection for SEO and academic writing. Highlights duplicate sentences with similarity scores. Free, no signup."
          rating={4.7} reviews="8.3K+ Reviews"
          category="Text Tools" categorySlug="text-tools"
          slug="plagiarism-detector-pro" iconBg="#fff7ed" iconColor="#ea580c"
        />
        <SimpleAdSlots position="top" />
        <PlagiarismClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About plagiarism-detector-pro">
          <div className="j2p-seo-content">
            <h2 id="about">Plagiarism Detector Pro â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

                <HowItWorks steps={steps} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Choose Plagiarism Checker" features={features} />
        <FAQ faqs={faqs} />
        <RelatedTools title="Related Tools" tools={relatedTools} />
        <CTABanner />
        <SimpleAdSlots position="bottom" />
      </ToolLayout>
    </>
  )
}
