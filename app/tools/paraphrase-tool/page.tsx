import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import ParaphraseClient from './ParaphraseClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/paraphrase-tool`;

export const metadata: Metadata = {
  title: 'AI Paraphrase Tool   -   Rewrite Text Online Free',
  description: 'Rewrite and rephrase text instantly. AI paraphrasing tool for better writing. 100% free.',
  keywords: 'paraphrase tool, rewrite text, rephrase generator, text rewriter',
  openGraph: { title: 'AI Paraphrase Tool   -   Free | QuickToolify', description: 'Rewrite text with AI. 100% free, instant results.', url: TOOL },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/paraphrase-tool' },
};

const _appSchema_paraphrase_tool = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Paraphrase Tool',
  url: 'https://www.quicktoolify.com/tools/paraphrase-tool',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '22',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_paraphrase_tool = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Paraphrase Tool?", acceptedAnswer: { '@type': 'Answer', text: "The AI Paraphrase Tool is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Paraphrase Tool free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Paraphrase Tool is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Paraphrase Tool?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Paraphrase Tool?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Paraphrase Tool on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Paraphrase Tool is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Paraphrase Tool add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Paraphrase Tool is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_paraphrase_tool = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Paraphrase Tool Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Paraphrase Tool. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/paraphrase-tool' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Paraphrase Tool requires.", url: 'https://www.quicktoolify.com/tools/paraphrase-tool' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/paraphrase-tool' }
  ],
};

const _breadcrumbSchema_paraphrase_tool = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Paraphrase Tool", item: 'https://www.quicktoolify.com/tools/paraphrase-tool' },
  ],
};

export default function ParaphrasePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_paraphrase_tool) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_paraphrase_tool) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_paraphrase_tool) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_paraphrase_tool) }} />
    <ToolLayout activeCategorySlug='text-tools'>
      <ToolHeader title='AI Paraphrase Tool' subtitle='Rewrite & Rephrase Text Instantly' description='Rewrite text while maintaining meaning. 100% free.' rating={4.6} reviews='2.2K+ Reviews' category='Text Tools' categorySlug='text-tools' slug='paraphrase-tool' iconBg='#fce7f3' iconColor='#ec4899' />
      <SimpleAdSlots position='top' />
      <ParaphraseClient />
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.2K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Multiple</span><span className='j2p-stat-lbl'>Styles</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Results</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>
      <SimpleAdSlots position='between' />
      <HowItWorks title='How to Paraphrase in 3 Steps' steps={[{ number: '1', title: 'Paste Text', description: 'Add text you want to paraphrase.' }, { number: '2', title: 'Choose Style', description: 'Select rewriting style (professional, casual, etc).' }, { number: '3', title: 'Get Result', description: 'Copy paraphrased text instantly.' }]} />
      <WhyChoose title='Why Use Paraphrase Tool?' features={[{ title: 'Maintains Meaning', description: 'Original message preserved.' }, { title: 'Multiple Styles', description: 'Different writing tones.' }, { title: '100% Free', description: 'No limits ever.' }]} />
      <SimpleAdSlots position='middle' />
      <FAQ faqs={[{ question: 'Will the meaning change?', answer: 'No. Paraphrasing preserves meaning while changing wording.' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
    </>

  );
}
