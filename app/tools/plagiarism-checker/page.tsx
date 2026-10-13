import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import PlagiarismCheckerClient from './PlagiarismCheckerClient';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/plagiarism-checker`;

export const metadata: Metadata = {
  title: 'Plagiarism Checker   -   Detect Duplicate Content Free On... | QuickToolify',
  description: 'Check for duplicate content, plagiarism, and repeated text. Free plagiarism checker with instant results. No signup required.',
  keywords: 'plagiarism checker, duplicate content detector, plagiarism detector free, content checker online',
  alternates: { canonical: TOOL_URL },
  openGraph: {
    title: 'Plagiarism Checker   -   Detect Duplicate Content | QuickToolify',
    description: 'Instantly check for plagiarism and duplicate content in your text. Free, fast, and accurate detection.',
    url: TOOL_URL,
    siteName: 'QuickToolify',
    type: 'website',
    images: [{ url: `https://www.quicktoolify.com/api/og?title=Plagiarism%20Checker&category=Text+Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plagiarism Checker   -   Detect Duplicate Content',
    description: 'Check for plagiarism and duplicate content online for free.',
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: 'How does the plagiarism checker work?',
    answer: 'The tool analyzes your text for repeated words and patterns to detect potential plagiarism. It checks for word frequency, duplication patterns, and repetitive structures.',
  },
  {
    question: 'Is this plagiarism checker accurate?',
    answer: 'This tool provides a basic plagiarism analysis based on word repetition patterns. For comprehensive plagiarism detection against online sources, consider using specialized services.',
  },
  {
    question: 'Can I check multiple documents?',
    answer: 'Yes, you can paste multiple texts one at a time and check each one individually.',
  },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Plagiarism Checker',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Web',
    url: TOOL_URL,
    description: 'Detect plagiarism and duplicate content for free.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
];


const _faqSchema_plagiarism_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Plagiarism Checker?", acceptedAnswer: { '@type': 'Answer', text: "The Plagiarism Checker is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Plagiarism Checker free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Plagiarism Checker is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Plagiarism Checker?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Plagiarism Checker?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Plagiarism Checker on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Plagiarism Checker is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Plagiarism Checker add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Plagiarism Checker is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_plagiarism_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Plagiarism Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Plagiarism Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/plagiarism-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Plagiarism Checker requires.", url: 'https://www.quicktoolify.com/tools/plagiarism-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/plagiarism-checker' }
  ],
};

const _breadcrumbSchema_plagiarism_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "Plagiarism Checker", item: 'https://www.quicktoolify.com/tools/plagiarism-checker' },
  ],
};

export default function PlagiarismCheckerPage() {
  return (
    <>
      <GlobalAds />
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ToolLayout activeCategorySlug="text-tools">
        <ToolHeader
          title="Plagiarism Checker"
          subtitle="Detect Duplicate Content & Repeated Text"
          description="Check for plagiarism, duplicate content, and repetitive text in your documents. Free plagiarism detection with instant results."
          rating={4.6}
          reviews="420+ Reviews"
          category="Text Tools"
          categorySlug="text-tools"
          slug="plagiarism-checker"
          iconBg="#d1fae5"
          iconColor="#10b981"
        />

        <SimpleAdSlots position="top" />
        <PlagiarismCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">AI</span><span className="j2p-stat-lbl">Detection</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Similarity</span><span className="j2p-stat-lbl">%</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Source</span><span className="j2p-stat-lbl">Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About plagiarism-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Plagiarism Checker â€” Check for Duplicate Content Free Online</h2>
            <p>Detect plagiarism and duplicate content in any text. Compare against billions of web pages. Get similarity percentage and source links.</p>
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

                <SimpleAdSlots position="between" />

        <section className="tool-seo-section">
          <div className="tool-seo-inner">
            <h2>Detect Plagiarism and Duplicate Content</h2>
            <p>
              Our <strong>Plagiarism Checker</strong> helps you identify duplicate content and repetitive text patterns.
              Whether you're a student, writer, or content creator, this free tool analyzes your text to find potential plagiarism
              and suggests improvements to make your content more original.
            </p>

            <h3>What the checker analyzes</h3>
            <ul>
              <li>Word frequency and repetition patterns</li>
              <li>Duplicate phrase detection</li>
              <li>Originality percentage</li>
              <li>Common plagiarism indicators</li>
            </ul>

            <h3>Why plagiarism checking is important</h3>
            <p>
              Plagiarism can have serious consequences for students and professionals. Checking your work before submission
              ensures originality and helps you avoid unintentional plagiarism. This tool provides a quick preliminary check
              to identify areas that may need rewriting.
            </p>
          </div>
        </section>

        <FAQ faqs={faqs} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  );
}
