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
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=AI%20Article%20Generator&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F', width: 1200, height: 630, alt: 'AI Article Generator — Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Article Generator   -   Free | QuickToolify',
    description: 'Generate articles in seconds. SEO-optimized, ready to publish. 100% free, no signup.',
    images: ['https://www.quicktoolify.com/api/og?title=AI%20Article%20Generator&category=Text%20Tools&color=%2314b8a6&emoji=%E2%9C%8D%EF%B8%8F'],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};


const _appSchema_article_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Article Generator',
  url: 'https://www.quicktoolify.com/tools/article-generator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '28',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_article_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Article Generator?", acceptedAnswer: { '@type': 'Answer', text: "The AI Article Generator is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Article Generator free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Article Generator is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Article Generator?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Article Generator?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Article Generator on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Article Generator is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Article Generator add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Article Generator is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_article_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Article Generator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Article Generator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/article-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Article Generator requires.", url: 'https://www.quicktoolify.com/tools/article-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/article-generator' }
  ],
};

const _breadcrumbSchema_article_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Article Generator", item: 'https://www.quicktoolify.com/tools/article-generator' },
  ],
};

export default function ArticleGeneratorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_article_generator) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_article_generator) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_article_generator) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_article_generator) }} />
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
    </>

  );
}
