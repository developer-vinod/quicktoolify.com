
import { Metadata } from 'next';
import TaxCalculatorClient from './TaxCalculatorClient';
import ToolHeader from '@/components/ToolHeader';
import ToolLayout from '@/components/ToolLayout';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import GlobalAds from '@/components/GlobalAds';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Tax Calculator - Free Online Income Tax Estimator (US, UK, CA)',
  description: 'Calculate your estimated income tax for free with our online tax calculator. Supports US, UK, and Canadian tax systems for 2026.',
  keywords: [
    'tax calculator free',
    'income tax estimator',
    'tax calculator 2026',
    'uk tax calculator',
    'us tax calculator',
    'canada tax calculator',
    'online tax estimator',
    'steuerrechner deutschland',
    'calculateur d impots france'
  ],
  openGraph: {
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/tax-calculator',
    title: 'Free Online Tax Calculator - US, UK, Canada',
    description: 'Calculate your estimated income tax with our free tax calculator. Supports US, UK, and Canadian tax systems for 2026.',
    images: [
      {
        url: 'https://www.quicktoolify.com/og-tax-calculator.jpg',
        width: 1200,
        height: 630,
        alt: 'Free Tax Calculator'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tax Calculator - Free Online',
    description: 'Calculate your estimated income tax with our free tax calculator.',
    images: ['https://www.quicktoolify.com/og-tax-calculator.jpg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  alternates: {
    canonical: 'https://www.quicktoolify.com/tools/tax-calculator',
    languages: {
      'en-US': 'https://www.quicktoolify.com/tools/tax-calculator',
      'en-GB': 'https://www.quicktoolify.com/en-GB/tools/tax-calculator',
      'de-DE': 'https://www.quicktoolify.com/de/tools/tax-calculator',
      'fr-FR': 'https://www.quicktoolify.com/fr/tools/tax-calculator'
    }
  }
};

const relatedTools = [
  {
    slug: 'resume-builder',
    name: 'Resume Builder & CV Maker',
    description: 'Build a professional resume in minutes',
    iconBg: '#dbeafe',
    iconColor: '#3b82f6'
  },
  {
    slug: 'youtube-tools-hub',
    name: 'YouTube Tools Hub',
    description: 'All your YouTube tools in one place',
    iconBg: '#fee2e2',
    iconColor: '#ef4444'
  }
];

const faqItems = [
  {
    question: 'Is this tax calculator accurate?',
    answer: 'Our tax calculator provides estimates based on current tax brackets and should not be used as financial advice. Always consult a tax professional for accurate calculations.'
  },
  {
    question: 'Which countries does this support?',
    answer: 'Currently we support tax calculations for the United States, United Kingdom, and Canada with 2026 tax brackets.'
  },
  {
    question: 'Do I need to enter personal information?',
    answer: 'No, all calculations are done entirely in your browser. We do not collect or store any of your personal information.'
  }
];


const _appSchema_tax_calculator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Tax Calculator',
  url: 'https://www.quicktoolify.com/tools/tax-calculator',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _howToSchema_tax_calculator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Tax Calculator Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Tax Calculator. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/tax-calculator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Tax Calculator requires.", url: 'https://www.quicktoolify.com/tools/tax-calculator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/tax-calculator' }
  ],
};

const _breadcrumbSchema_tax_calculator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Career Tools", item: 'https://www.quicktoolify.com/category/career-tools' },
    { '@type': 'ListItem', position: 3, name: "Tax Calculator", item: 'https://www.quicktoolify.com/tools/tax-calculator' },
  ],
};

export default function TaxCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Tax Calculator',
    description: 'Free online tax calculator for estimating income tax for US, UK, and Canada in 2026.',
    url: 'https://www.quicktoolify.com/tools/tax-calculator',
    applicationCategory: 'FinanceApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.7',
      ratingCount: '8000',
      bestRating: '5',
      worstRating: '1'
    }
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <GlobalAds />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ToolLayout>
        <ToolHeader
          slug="tax-calculator"
          category="Finance Tools"
          categorySlug="career-tools"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
          title="Tax Calculator"
          subtitle="Free Online Income Tax Estimator"
          description="Calculate your estimated income tax for 2026 with support for US, UK, and Canadian tax systems."
          rating={4.7}
          reviews="8,000+"
        />
        <SimpleAdSlots position="top" />

        <section className="keyword-highlight-section">
          <div className="container">
            <h2>Free Online Tax Calculator</h2>
            <p>
              Estimate your income tax liability for 2026 with our free online tax calculator. Choose from our supported countries (US, UK, Canada) and get an instant estimate.
            </p>
          </div>
        </section>

        <TaxCalculatorClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">India</span><span className="j2p-stat-lbl">Tax Slabs</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Old</span><span className="j2p-stat-lbl">& New Regime</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Calc</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About tax-calculator">
          <div className="j2p-seo-content">
            <h2 id="about">Tax Calculator â€” Calculate Income Tax Free Online | India 2024-25</h2>
            <p>Calculate income tax under old and new tax regimes for India. Updated for 2024-25 tax slabs. Get exact tax liability and savings.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
              How Our Tax Calculator Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1
                </div>
                <div className="text-4xl mb-4">ðŸŒ</div>
                <h3 className="text-xl font-bold mb-2">Select Country</h3>
                <p className="text-slate-600">Choose which country you want to calculate taxes for.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  2
                </div>
                <div className="text-4xl mb-4">ðŸ’µ</div>
                <h3 className="text-xl font-bold mb-2">Enter Income</h3>
                <p className="text-slate-600">Enter your gross annual income for the year 2026.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  3
                </div>
                <div className="text-4xl mb-4">ðŸ“Š</div>
                <h3 className="text-xl font-bold mb-2">Get Estimate</h3>
                <p className="text-slate-600">Instantly see your estimated tax liability and effective rate.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-slate-50">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
              Frequently Asked Questions
            </h2>
            <FAQ faqs={faqItems} />
          </div>
        </section>

        <RelatedTools title="Explore More Tools" tools={relatedTools} />
        <SimpleAdSlots position="bottom" />

      </ToolLayout>
    </>
  );
}
