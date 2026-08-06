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

export default function ContentOptimizerPage() {
  return (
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
  );
}
