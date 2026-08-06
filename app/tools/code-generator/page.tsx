import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import CodeGeneratorClient from './CodeGeneratorClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/code-generator`;

export const metadata: Metadata = {
  title: 'AI Code Generator   -   Generate TypeScript, React & Java... | QuickToolify',
  description: 'Generate TypeScript, React, JavaScript & SQL code instantly using AI. No API keys needed. Free code generation powered by Qwen, Kiro & Gemini. 100% free.',
  keywords: 'code generator, ai code generator, typescript code generator, react code generator, free code generator',
  openGraph: {
    title: 'AI Code Generator   -   Free Online | QuickToolify',
    description: 'Generate React, TypeScript, JavaScript code with AI. No credits, no API keys. Powered by Qwen, Kiro & Gemini.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630, alt: 'QuickToolify Code Generator' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Code Generator   -   Free | QuickToolify',
    description: 'Generate code instantly. React, TypeScript, JavaScript. 100% free, no signup.',
    images: [`https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Code Generator',
  description: 'Free AI-powered code generator. Generate TypeScript, React, JavaScript & SQL code instantly.',
  url: TOOL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '3200', bestRating: '5', worstRating: '1' },
};

export default function CodeGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug='developer-tools'>
        <ToolHeader
          title='AI Code Generator'
          subtitle='Generate TypeScript, React & JavaScript Code Instantly'
          description='Generate React components, TypeScript functions, API routes & more with AI. No API keys, no signup, 100% free.'
          rating={4.9}
          reviews='3.2K+ Reviews'
          category='Developer Tools'
          categorySlug='developer-tools'
          slug='code-generator'
          iconBg='#e0e7ff'
          iconColor='#4f46e5'
        />

        <SimpleAdSlots position='top' />
        <CodeGeneratorClient />

        {/* Stats Bar */}
        <div className='j2p-stats-bar'>
          <div className='j2p-stat'><span className='j2p-stat-num'>3K+</span><span className='j2p-stat-lbl'>5-Star Reviews</span></div>
          <div className='j2p-stat-div' />
          <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Generation</span></div>
          <div className='j2p-stat-div' />
          <div className='j2p-stat'><span className='j2p-stat-num'>3 AI Models</span><span className='j2p-stat-lbl'>Qwen, Kiro, Gemini</span></div>
          <div className='j2p-stat-div' />
          <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free · No Limits</span></div>
        </div>

        <SimpleAdSlots position='between' />

        <HowItWorks
          title='How to Generate Code in 3 Steps'
          steps={[
            { number: '1', title: 'Describe Your Code', description: 'Type what code you need in plain English.' },
            { number: '2', title: 'AI Generates', description: 'Click Generate and our AI instantly creates code.' },
            { number: '3', title: 'Copy & Use', description: 'Click Copy and paste into your project.' },
          ]}
        />

        <WhyChoose
          title='Why Use QuickToolify Code Generator?'
          features={[
            { title: 'AI-Powered', description: 'Qwen, Kiro & Gemini automatically select the best model.' },
            { title: '100% Free', description: 'No API keys, no credits, no signup. Unlimited generation.' },
            { title: 'Production Ready', description: 'Clean, optimized code following best practices.' },
          ]}
        />

        <SimpleAdSlots position='middle' />

        <FAQ
          faqs={[
            { question: 'Is the code generator really free?', answer: 'Yes, 100% free forever. No API keys, no signup required.' },
            { question: 'Can I use generated code in production?', answer: 'Yes. All generated code is production-ready. Test before deployment.' },
            { question: 'How does AI model selection work?', answer: 'Our AI automatically selects Qwen for code, Kiro for debugging, or Gemini for content.' },
          ]}
        />

        <RelatedTools
          title='Related Developer Tools'
          tools={[
            { name: 'JSON Formatter', slug: 'json-formatter', description: 'Format and validate JSON instantly.', icon: '{}', iconBg: '#e0e7ff', iconColor: '#4f46e5' },
            { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens instantly.', icon: '🔑', iconBg: '#ede9fe', iconColor: '#7c3aed' },
          ]}
        />

        {/* Multiplex + In-Article bottom ads */}


        <SimpleAdSlots position="bottom" />


        <CTABanner />
      </ToolLayout>
    </>
  );
}
