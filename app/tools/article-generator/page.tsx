import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import ArticleGeneratorClient from './ArticleGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/article-generator`;

export const metadata: Metadata = {
  title: 'AI Article Generator   -   Write SEO-Optimized Blog Posts... | QuickToolify',
  description: 'Generate high-quality, SEO-optimized articles instantly. AI-powered article writer for blogs, content, and more. Free forever, no signup needed.',
  keywords: 'article generator, ai article writer, blog post generator, content generator, seo article writer',
  openGraph: {
    title: 'AI Article Generator   -   Free Online | QuickToolify',
    description: 'Generate SEO-optimized articles instantly with AI. Blog posts, content, stories and more. 100% free.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify Article Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Article Generator   -   Free | QuickToolify',
    description: 'Generate articles in seconds. SEO-optimized, ready to publish. 100% free, no signup.',
    images: [`https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

export default function ArticleGeneratorPage() {
  return (
    <ToolLayout activeCategorySlug='text-tools'>
      <ToolHeader
        title='AI Article Generator'
        subtitle='Create SEO-Optimized Blog Posts & Articles Instantly'
        description='Generate high-quality, engaging articles powered by AI. Perfect for blogs, content marketing, and more. No signup, 100% free.'
        rating={4.8}
        reviews='2.8K+ Reviews'
        category='Text Tools'
        categorySlug='text-tools'
        slug='article-generator'
        iconBg='#fef3c7'
        iconColor='#f59e0b'
      />

      <SimpleAdSlots position='top' />
      <ArticleGeneratorClient />

      {/* Stats Bar */}
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.8K+</span><span className='j2p-stat-lbl'>5-Star Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Generation</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>SEO Ready</span><span className='j2p-stat-lbl'>Optimized Content</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free Forever</span></div>
      </div>

      <SimpleAdSlots position='between' />

      <HowItWorks
        title='How to Generate Articles in 3 Steps'
        steps={[
          { number: '1', title: 'Enter Topic', description: 'Type the article topic or subject you want to write about.' },
          { number: '2', title: 'Customize Options', description: 'Choose tone, length, keywords, and style for your article.' },
          { number: '3', title: 'Get Your Article', description: 'Download or copy your SEO-optimized article instantly.' },
        ]}
      />

      <WhyChoose
        title='Why Use QuickToolify Article Generator?'
        features={[
          { title: 'AI-Powered', description: 'Powered by Gemini for high-quality content.' },
          { title: '100% Free', description: 'No credits, no limits, generate unlimited articles.' },
          { title: 'SEO Optimized', description: 'Articles are optimized for search engines.' },
        ]}
      />

      <SimpleAdSlots position='middle' />

      <FAQ
        faqs={[
          { question: 'Can I use generated articles on my blog?', answer: 'Yes. All generated articles are original and ready to publish. You have full rights to use them.' },
          { question: 'Are the articles SEO optimized?', answer: 'Yes. Articles are generated with SEO best practices and keyword optimization.' },
          { question: 'Can I edit the generated article?', answer: 'Yes. Copy the article and edit it as needed in your preferred editor.' },
        ]}
      />

      <RelatedTools
        title='Related Writing Tools'
        tools={[
          { name: 'Content Optimizer', slug: 'content-optimizer', description: 'Optimize your content for better engagement.', icon: '📄', iconBg: '#fef3c7', iconColor: '#f59e0b' },
          { name: 'Meta Description Writer', slug: 'meta-description-writer', description: 'Generate SEO meta descriptions.', icon: '🏷️', iconBg: '#dbeafe', iconColor: '#3b82f6' },
        ]}
      />

      {/* Multiplex + In-Article bottom ads */}


      <SimpleAdSlots position="bottom" />


      <CTABanner />
    </ToolLayout>
  );
}
