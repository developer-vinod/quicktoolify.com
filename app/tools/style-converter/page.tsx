import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import StyleClient from './StyleClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/style-converter`;

export const metadata: Metadata = {
  title: 'AI Style Converter   -   Change Writing Style Online Free',
  description: 'Convert text to different writing styles. Professional, casual, formal, creative. AI-powered. 100% free.',
  keywords: 'style converter, writing style changer, tone converter, text transformer',
  openGraph: { title: 'AI Style Converter   -   Free | QuickToolify', description: 'Change writing style instantly. 100% free.', url: TOOL },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/style-converter' },
};

const _appSchema_style_converter = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Style Converter',
  url: 'https://www.quicktoolify.com/tools/style-converter',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '23',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_style_converter = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Style Converter?", acceptedAnswer: { '@type': 'Answer', text: "The AI Style Converter is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Style Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Style Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Style Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Style Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Style Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Style Converter is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Style Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Style Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_style_converter = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Style Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Style Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/style-converter' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Style Converter requires.", url: 'https://www.quicktoolify.com/tools/style-converter' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/style-converter' }
  ],
};

const _breadcrumbSchema_style_converter = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Text Tools", item: 'https://www.quicktoolify.com/category/text-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Style Converter", item: 'https://www.quicktoolify.com/tools/style-converter' },
  ],
};

export default function StylePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_style_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_style_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_style_converter) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_style_converter) }} />
    <ToolLayout activeCategorySlug='text-tools'>
      <ToolHeader title='AI Style Converter' subtitle='Convert Writing Style Instantly' description='Change text to different writing styles. Professional, casual, formal, creative. 100% free.' rating={4.7} reviews='2.3K+ Reviews' category='Text Tools' categorySlug='text-tools' slug='style-converter' iconBg='#fecaca' iconColor='#dc2626' />
      <SimpleAdSlots position='top' />
      <StyleClient />
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.3K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Multiple</span><span className='j2p-stat-lbl'>Styles</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Conversion</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>
      <SimpleAdSlots position='between' />
      <HowItWorks title='How to Convert Style' steps={[{ number: '1', title: 'Paste Text', description: 'Add text you want to convert.' }, { number: '2', title: 'Pick Style', description: 'Choose target writing style.' }, { number: '3', title: 'Convert', description: 'Get converted text instantly.' }]} />
      <WhyChoose title='Why Use Style Converter?' features={[{ title: 'Multiple Styles', description: 'Professional, casual, formal, creative.' }, { title: 'Instant', description: 'One-click conversion.' }, { title: '100% Free', description: 'No limits.' }]} />
      <SimpleAdSlots position='middle' />
      <FAQ faqs={[{ question: 'What styles are available?', answer: 'Professional, casual, formal, creative, academic, and more.' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
    </>

  );
}
