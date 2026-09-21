import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import ContentOptimizerClient from './ContentOptimizerClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/content-optimizer`;

export const metadata: Metadata = {
  title: 'AI Content Optimizer   -   Improve Your Writing for SEO &... | QuickToolify',
  description: 'Optimize your content for better SEO, engagement, and readability. AI-powered content improvement tool. 100% free, instant results.',
  keywords: 'content optimizer, content improvement, seo optimizer, readability checker, content enhancer',
  openGraph: {
    title: 'AI Content Optimizer   -   Free Online | QuickToolify',
    description: 'Optimize content for SEO and engagement. Improve readability and impact instantly. 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Content Optimizer   -   Free | QuickToolify',
    description: 'Optimize your content instantly. Better SEO, more engagement. 100% free, no signup.',
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
};


const _appSchema_content_optimizer = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Content Optimizer',
  url: 'https://www.quicktoolify.com/tools/content-optimizer',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '25',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_content_optimizer = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Content Optimizer?", acceptedAnswer: { '@type': 'Answer', text: "The AI Content Optimizer is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Content Optimizer free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Content Optimizer is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Content Optimizer?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Content Optimizer?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Content Optimizer on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Content Optimizer is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Content Optimizer add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Content Optimizer is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_content_optimizer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Content Optimizer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Content Optimizer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/content-optimizer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Content Optimizer requires.", url: 'https://www.quicktoolify.com/tools/content-optimizer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/content-optimizer' }
  ],
};

const _breadcrumbSchema_content_optimizer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Content Optimizer", item: 'https://www.quicktoolify.com/tools/content-optimizer' },
  ],
};

export default function ContentOptimizerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_content_optimizer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_content_optimizer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_content_optimizer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_content_optimizer) }} />
    <ToolLayout activeCategorySlug='text-tools'>
      <ToolHeader
        title='AI Content Optimizer'
        subtitle='Improve Your Content for SEO & Engagement'
        description='Transform your writing with AI-powered optimization. Better readability, stronger SEO, higher engagement. 100% free.'
        rating={4.7}
        reviews='2.5K+ Reviews'
        category='Text Tools'
        categorySlug='text-tools'
        slug='content-optimizer'
        iconBg='#dbeafe'
        iconColor='#0284c7'
      />

      <SimpleAdSlots position='top' />
      <ContentOptimizerClient />

      {/* Stats Bar */}
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.5K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Optimization</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>SEO Ready</span><span className='j2p-stat-lbl'>Results</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>

      <SimpleAdSlots position='between' />

      <HowItWorks
        title='How to Optimize Content in 3 Steps'
        steps={[
          { number: '1', title: 'Paste Your Content', description: 'Add the content you want to optimize.' },
          { number: '2', title: 'Choose Focus Area', description: 'Select what to optimize: engagement, SEO, readability.' },
          { number: '3', title: 'Get Results', description: 'Receive optimized content with improvement suggestions.' },
        ]}
      />

      <WhyChoose
        title='Why Use Content Optimizer?'
        features={[
          { title: 'SEO Boost', description: 'Improve search engine rankings.' },
          { title: 'Better Engagement', description: 'More compelling and readable content.' },
          { title: 'Save Time', description: 'Automatic optimization in seconds.' },
        ]}
      />

      <SimpleAdSlots position='middle' />

      <FAQ faqs={[{ question: 'Will it change my content meaning?', answer: 'No. Optimization maintains your original message while improving clarity and impact.' }]} />

      <RelatedTools
        title='Related Tools'
        tools={[
          { name: 'Article Generator', slug: 'article-generator', description: 'Generate articles instantly.', icon: '✍️', iconBg: '#fef3c7', iconColor: '#f59e0b' },
          { name: 'Grammar Checker', slug: 'grammar-checker', description: 'Fix grammar and spelling.', icon: '✏️', iconBg: '#f0fdf4', iconColor: '#16a34a' },
        ]}
      />

      {/* Multiplex + In-Article bottom ads */}


      <SimpleAdSlots position="bottom" />


      <CTABanner />
    </ToolLayout>
    </>

  );
}
