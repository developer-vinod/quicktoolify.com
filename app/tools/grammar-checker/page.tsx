import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import GrammarClient from './GrammarClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'
import RelatedBlogPosts from '@/components/RelatedBlogPosts'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/grammar-checker`;

export const metadata: Metadata = {
  title: 'AI Grammar Checker   -   Fix Grammar & Spelling Free',
  description: 'Check and fix grammar, spelling, and punctuation instantly. AI-powered grammar tool. 100% free.',
  keywords: 'grammar checker, spell checker, grammar fixer, spelling corrector',
  openGraph: { title: 'AI Grammar Checker   -   Free | QuickToolify', description: 'Fix grammar instantly. 100% free.', url: TOOL },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/grammar-checker' },
};

const _appSchema_grammar_checker = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Grammar Checker',
  url: 'https://www.quicktoolify.com/tools/grammar-checker',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '26',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_grammar_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Grammar Checker?", acceptedAnswer: { '@type': 'Answer', text: "The AI Grammar Checker is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Grammar Checker free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Grammar Checker is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Grammar Checker?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Grammar Checker?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Grammar Checker on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Grammar Checker is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Grammar Checker add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Grammar Checker is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_grammar_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Grammar Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Grammar Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/grammar-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Grammar Checker requires.", url: 'https://www.quicktoolify.com/tools/grammar-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/grammar-checker' }
  ],
};

const _breadcrumbSchema_grammar_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Grammar Checker", item: 'https://www.quicktoolify.com/tools/grammar-checker' },
  ],
};

export default function GrammarPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_grammar_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_grammar_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_grammar_checker) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_grammar_checker) }} />
    <ToolLayout activeCategorySlug='ai-writer-tools'>
      <ToolHeader title='AI Grammar Checker' subtitle='Fix Grammar & Spelling Instantly' description='Check and fix grammar, spelling, punctuation. 100% free.' rating={4.8} reviews='2.6K+ Reviews' category='AI Writer Tools' categorySlug='ai-writer-tools' slug='grammar-checker' iconBg='#f0fdf4' iconColor='#16a34a' />
      <SimpleAdSlots position='top' />
      <GrammarClient />
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.6K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Grammar</span><span className='j2p-stat-lbl'>Check</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Spelling</span><span className='j2p-stat-lbl'>Fix</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>
      <SimpleAdSlots position='between' />
      <HowItWorks title='How to Check Grammar' steps={[{ number: '1', title: 'Paste Text', description: 'Add text to check.' }, { number: '2', title: 'Analyze', description: 'AI checks for errors.' }, { number: '3', title: 'Fix', description: 'Copy corrected text.' }]} />
      <WhyChoose title='Why Use Grammar Checker?' features={[{ title: 'Perfect Writing', description: 'Error-free content.' }, { title: 'Instant Fix', description: 'One-click correction.' }, { title: '100% Free', description: 'No limits.' }]} />
      <SimpleAdSlots position='middle' />
      <FAQ faqs={[{ question: 'What errors does it catch?', answer: 'Grammar, spelling, punctuation, capitalization, and more.' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />
        <RelatedBlogPosts toolSlug="grammar-checker" toolCategory="text-tools" />


      <CTABanner />
    </ToolLayout>
    </>

  );
}
