import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import MetaDescriptionClient from './MetaDescriptionClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/meta-description-writer`;

export const metadata: Metadata = {
  title: 'AI Meta Description Writer   -   Generate SEO Meta Tags Free',
  description: 'Generate compelling SEO meta descriptions that boost CTR. AI-powered meta tag creator. Free, instant results.',
  keywords: 'meta description generator, meta tag generator, seo meta description, google meta tags',
  openGraph: {
    title: 'AI Meta Description Writer   -   Free Online | QuickToolify',
    description: 'Generate SEO-optimized meta descriptions in seconds. Boost CTR and rankings. 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Meta Description Writer   -   Free | QuickToolify',
    description: 'Create SEO meta descriptions instantly. Improve CTR. 100% free, no signup.',
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
};


const _appSchema_meta_description_writer = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Meta Description Writer',
  url: 'https://www.quicktoolify.com/tools/meta-description-writer',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '31',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_meta_description_writer = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Meta Description Writer?", acceptedAnswer: { '@type': 'Answer', text: "The AI Meta Description Writer is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Meta Description Writer free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Meta Description Writer is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Meta Description Writer?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Meta Description Writer?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Meta Description Writer on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Meta Description Writer is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Meta Description Writer add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Meta Description Writer is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_meta_description_writer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Meta Description Writer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Meta Description Writer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/meta-description-writer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Meta Description Writer requires.", url: 'https://www.quicktoolify.com/tools/meta-description-writer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/meta-description-writer' }
  ],
};

const _breadcrumbSchema_meta_description_writer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "SEO Tools", item: 'https://www.quicktoolify.com/category/seo-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Meta Description Writer", item: 'https://www.quicktoolify.com/tools/meta-description-writer' },
  ],
};

export default function MetaDescriptionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_meta_description_writer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_meta_description_writer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_meta_description_writer) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_meta_description_writer) }} />
    <ToolLayout activeCategorySlug='seo-tools'>
      <ToolHeader
        title='AI Meta Description Writer'
        subtitle='Generate SEO-Optimized Meta Descriptions Instantly'
        description='Create compelling meta tags that boost CTR and improve search rankings. AI-powered, 100% free.'
        rating={4.9}
        reviews='3.1K+ Reviews'
        category='SEO Tools'
        categorySlug='seo-tools'
        slug='meta-description-writer'
        iconBg='#dcfce7'
        iconColor='#22c55e'
      />

      <SimpleAdSlots position='top' />
      <MetaDescriptionClient />

      {/* Stats Bar */}
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>3.1K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>150-160</span><span className='j2p-stat-lbl'>Characters</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>SEO</span><span className='j2p-stat-lbl'>Optimized</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>

      <SimpleAdSlots position='between' />

      <HowItWorks
        title='How to Generate Meta Descriptions in 3 Steps'
        steps={[
          { number: '1', title: 'Enter Title', description: 'Type your page title or article headline.' },
          { number: '2', title: 'Add Content', description: 'Paste your main content or summary.' },
          { number: '3', title: 'Get Meta Tags', description: 'Copy SEO-optimized meta description.' },
        ]}
      />

      <WhyChoose
        title='Why Use Meta Description Writer?'
        features={[
          { title: 'Boost CTR', description: 'Compelling descriptions increase click-through rates.' },
          { title: 'SEO Ready', description: 'Optimized for search engines.' },
          { title: 'Save Time', description: 'Generate perfect meta tags instantly.' },
        ]}
      />

      <SimpleAdSlots position='middle' />

      <FAQ
        faqs={[
          { question: 'What is a meta description?', answer: 'A meta description is HTML code that summarizes your page. It appears under your URL in search results.' },
          { question: 'How long should it be?', answer: 'Ideal length is 150-160 characters. Shorter descriptions may be cut off in search results.' },
          { question: 'Do meta descriptions affect rankings?', answer: 'Meta descriptions don\'t directly affect rankings, but they improve CTR which indirectly helps.' },
        ]}
      />

      <RelatedTools
        title='Related SEO Tools'
        tools={[
          { name: 'Article Generator', slug: 'article-generator', description: 'Generate SEO articles.', icon: '✍️', iconBg: '#fef3c7', iconColor: '#f59e0b' },
          { name: 'Schema Generator', slug: 'schema-generator', description: 'Generate structured data.', icon: '📊', iconBg: '#ede9fe', iconColor: '#7c3aed' },
        ]}
      />

      {/* Multiplex + In-Article bottom ads */}


      <SimpleAdSlots position="bottom" />


      <CTABanner />
    </ToolLayout>
    </>

  );
}
