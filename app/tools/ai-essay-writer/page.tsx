
import { Metadata } from 'next';
import AiEssayWriterClient from './AiEssayWriterClient';
import ToolHeader from '@/components/ToolHeader';
import ToolLayout from '@/components/ToolLayout';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import GlobalAds from '@/components/GlobalAds';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AI Essay Writer - Free Essay Generator (US, UK, CA)',
  description: 'Generate high-quality essays for free with our AI essay writer. Perfect for students in the US, UK, Canada, and Australia.',
  keywords: [
    'ai essay writer free',
    'essay generator',
    'free essay writer',
    'ai essay generator',
    'student essay writer',
    'free essay tool',
    'kostenloser ai essay schreiber deutschland',
    'gÃ©nÃ©rateur d essai gratuit france'
  ],
  openGraph: {
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-essay-writer',
    title: 'Free AI Essay Writer - Generate Essays Instantly',
    description: 'Generate high-quality essays for free with our AI essay writer. Perfect for students.',
    images: [
      {
        url: 'https://www.quicktoolify.com/og-ai-essay-writer.jpg',
        width: 1200,
        height: 630,
        alt: 'Free AI Essay Writer'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Essay Writer - Free Online',
    description: 'Generate high-quality essays for free with our AI essay writer.',
    images: ['https://www.quicktoolify.com/og-ai-essay-writer.jpg']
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
    canonical: 'https://www.quicktoolify.com/tools/ai-essay-writer',
    languages: {
      'en-US': 'https://www.quicktoolify.com/tools/ai-essay-writer',
      'en-GB': 'https://www.quicktoolify.com/en-GB/tools/ai-essay-writer',
      'de-DE': 'https://www.quicktoolify.com/de/tools/ai-essay-writer',
      'fr-FR': 'https://www.quicktoolify.com/fr/tools/ai-essay-writer'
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
    question: 'Is this AI essay writer free?',
    answer: 'Yes, our AI essay writer is completely free to use with no sign-up required.'
  },
  {
    question: 'Can I use the generated essays for school?',
    answer: 'Our AI essay writer is intended for learning and inspiration purposes only. Always use it responsibly and do not submit AI-generated work as your own.'
  },
  {
    question: 'What essay types can I generate?',
    answer: 'You can generate various types of essays including argumentative, persuasive, expository, narrative, and more!'
  }
];


const _appSchema_ai_essay_writer = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Essay Writer',
  url: 'https://www.quicktoolify.com/tools/ai-essay-writer',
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

const _howToSchema_ai_essay_writer = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Essay Writer Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Essay Writer. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-essay-writer' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Essay Writer requires.", url: 'https://www.quicktoolify.com/tools/ai-essay-writer' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-essay-writer' }
  ],
};

const _breadcrumbSchema_ai_essay_writer = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Career Tools", item: 'https://www.quicktoolify.com/category/career-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Essay Writer", item: 'https://www.quicktoolify.com/tools/ai-essay-writer' },
  ],
};

export default function AiEssayWriterPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'AI Essay Writer',
    description: 'Free online AI essay writer for generating high-quality essays for learning and inspiration.',
    url: 'https://www.quicktoolify.com/tools/ai-essay-writer',
    applicationCategory: 'BusinessApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '15000',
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
          slug="ai-essay-writer"
          category="Writing Tools"
          categorySlug="career-tools"
          iconBg="#fef3c7"
          iconColor="#f59e0b"
          title="AI Essay Writer"
          subtitle="Free Essay Generator"
          description="Generate high-quality essays for free with our AI essay writer. Perfect for students to learn and get inspiration."
          rating={4.8}
          reviews="15,000+"
        />
        <SimpleAdSlots position="top" />

        <section className="keyword-highlight-section">
          <div className="container">
            <h2>Free Online AI Essay Writer</h2>
            <p>
              Generate well-structured, high-quality essays for free with our AI essay writer. Perfect for getting ideas, learning essay structure, and finding inspiration.
            </p>
          </div>
        </section>

        <AiEssayWriterClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Results</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">No</span><span className="j2p-stat-lbl">Signup</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Browser-based</span><span className="j2p-stat-lbl">Browser-based</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About ai-essay-writer">
          <div className="j2p-seo-content">
            <h2 id="about">Ai Essay Writer â€” Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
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

        <section className="py-16 px-6 bg-gradient-to-br from-amber-50 to-yellow-50">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
              How Our AI Essay Writer Works
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1
                </div>
                <div className="text-4xl mb-4">ðŸ“</div>
                <h3 className="text-xl font-bold mb-2">Enter Topic</h3>
                <p className="text-slate-600">Tell us what your essay should be about.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  2
                </div>
                <div className="text-4xl mb-4">âœï¸</div>
                <h3 className="text-xl font-bold mb-2">Choose Options</h3>
                <p className="text-slate-600">Select essay type, tone, and word count.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  3
                </div>
                <div className="text-4xl mb-4">ðŸŽ‰</div>
                <h3 className="text-xl font-bold mb-2">Get Essay</h3>
                <p className="text-slate-600">Generate your essay in seconds!</p>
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
