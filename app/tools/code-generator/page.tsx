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
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=AI%20Code%20Generator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'AI Code Generator â€” Free Online Tool at QuickToolify' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Code Generator   -   Free | QuickToolify',
    description: 'Generate code instantly. React, TypeScript, JavaScript. 100% free, no signup.',
    images: ['https://www.quicktoolify.com/api/og?title=AI%20Code%20Generator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F'],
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


const _faqSchema_code_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Code Generator?", acceptedAnswer: { '@type': 'Answer', text: "The AI Code Generator is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Code Generator free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Code Generator is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Code Generator?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Code Generator?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Code Generator on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Code Generator is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Code Generator add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Code Generator is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_code_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Code Generator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Code Generator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/code-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Code Generator requires.", url: 'https://www.quicktoolify.com/tools/code-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/code-generator' }
  ],
};

const _breadcrumbSchema_code_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Developer Tools", item: 'https://www.quicktoolify.com/category/developer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Code Generator", item: 'https://www.quicktoolify.com/tools/code-generator' },
  ],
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
          <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free Â· No Limits</span></div>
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
            { name: 'JWT Decoder', slug: 'jwt-decoder', description: 'Decode JWT tokens instantly.', icon: 'ðŸ”‘', iconBg: '#ede9fe', iconColor: '#7c3aed' },
          ]}
        />

        {/* Multiplex + In-Article bottom ads */}


        <SimpleAdSlots position="bottom" />


        <CTABanner />
      </ToolLayout>
    </>
  );
}
