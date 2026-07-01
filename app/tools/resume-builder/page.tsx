
import { Metadata } from 'next';
import ResumeBuilderClient from './ResumeBuilderClient';
import ToolHeader from '@/components/ToolHeader';
import ToolLayout from '@/components/ToolLayout';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import GlobalAds from '@/components/GlobalAds';
import SimpleAdSlots from '@/components/SimpleAdSlots';

export const metadata: Metadata = {
  title: 'Resume Builder — Free Online Resume/CV Maker (US, UK, CA, AU)',
  description: 'Create a professional resume or CV in minutes with our free online resume builder, optimized for job seekers in the United States, United Kingdom, Canada, and Australia.',
  keywords: [
    'resume builder free',
    'cv maker online',
    'free resume builder',
    'professional resume template',
    'resume builder usa',
    'cv maker uk',
    'resume builder canada',
    'resume builder australia',
    'online resume maker'
  ],
  openGraph: {
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/resume-builder',
    title: 'Free Online Resume Builder & CV Maker — US, UK, CA, AU',
    description: 'Create professional resumes and CVs for free with our online builder, optimized for job seekers in tier-one countries.',
    images: [
      {
        url: 'https://www.quicktoolify.com/og-resume-builder.jpg',
        width: 1200,
        height: 630,
        alt: 'Resume Builder Tool'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Resume Builder — Free Online CV Maker',
    description: 'Free professional resume and CV maker for US, UK, Canada, Australia.',
    images: ['https://www.quicktoolify.com/og-resume-builder.jpg']
  },
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: 'https://www.quicktoolify.com/tools/resume-builder'
  }
};

const relatedTools = [
  {
    slug: 'pdf-tools',
    name: 'PDF Tools',
    description: 'Save your resume as PDF with our free PDF tools',
    iconBg: '#ede9fe',
    iconColor: '#8b5cf6'
  },
  {
    slug: 'youtube-tools-hub',
    name: 'YouTube Tools Hub',
    description: 'Check out our YouTube tools',
    iconBg: '#fee2e2',
    iconColor: '#ef4444'
  }
];

const faqItems = [
  {
    question: 'Is this resume builder free to use?',
    answer: 'Yes! Our resume builder is completely free to use, with no signup required, optimized for job seekers in the US, UK, Canada, and Australia.'
  },
  {
    question: 'Can I download my resume as a PDF?',
    answer: 'Absolutely! You can download your finished resume as a high-quality PDF file for free.'
  },
  {
    question: 'Is this resume builder optimized for US and UK job applications?',
    answer: 'Yes! Our resume builder templates are specifically designed to meet the standards and expectations of employers in the United States, United Kingdom, Canada, and Australia.'
  }
];

export default function ResumeBuilderPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Resume Builder & CV Maker',
    description: 'Free online resume builder and CV maker for US, UK, Canada, Australia users',
    url: 'https://www.quicktoolify.com/tools/resume-builder',
    applicationCategory: 'BusinessApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '5,000',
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
          slug="resume-builder"
          category="Career Tools"
          categorySlug="pdf-tools"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
          title="Resume Builder & CV Maker"
          subtitle="Professional Resumes & CVs in Minutes"
          description="Create professional resumes and CVs for free with our online builder, optimized for job seekers in the United States, United Kingdom, Canada, and Australia."
          rating={4.9}
          reviews="5,000+"
        />
        <SimpleAdSlots position="top" />

        <section className="keyword-highlight-section">
          <div className="container">
            <h2>Free Professional Resume Builder</h2>
            <p>
              Build a professional resume or CV in minutes with our free online tool, designed specifically for job seekers in the US, UK, Canada, and Australia.
            </p>
          </div>
        </section>

        <ResumeBuilderClient />

        {/* How it Works Section */}
        <section className="py-16 px-6 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
              How to Build Your Resume in 3 Simple Steps
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1
                </div>
                <div className="text-4xl mb-4">📝</div>
                <h3 className="text-xl font-bold mb-2">Enter Your Info</h3>
                <p className="text-slate-600">Add your personal details, work experience, education, and skills.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  2
                </div>
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="text-xl font-bold mb-2">Choose a Template</h3>
                <p className="text-slate-600">Pick from professional resume templates designed for US/UK/CA/AU employers.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  3
                </div>
                <div className="text-4xl mb-4">💾</div>
                <h3 className="text-xl font-bold mb-2">Download & Apply</h3>
                <p className="text-slate-600">Download your resume as a PDF and start applying for jobs today!</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-6 bg-white">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
              Why Choose Our Resume Builder?
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="p-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl border border-blue-100">
                <div className="text-3xl mb-4">🇺🇸</div>
                <h3 className="text-xl font-bold mb-2 text-slate-800">Optimized for Tier-One</h3>
                <p className="text-slate-600">Templates designed specifically for job markets in the US, UK, Canada, and Australia.</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl border border-blue-100">
                <div className="text-3xl mb-4">🔒</div>
                <h3 className="text-xl font-bold mb-2 text-slate-800">100% Private</h3>
                <p className="text-slate-600">Your data stays on your device. No signup, no account, no data collection.</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl border border-blue-100">
                <div className="text-3xl mb-4">🆓</div>
                <h3 className="text-xl font-bold mb-2 text-slate-800">Absolutely Free</h3>
                <p className="text-slate-600">Build and download unlimited professional resumes without paying a cent.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-6 bg-slate-50">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
              Frequently Asked Questions
            </h2>
            <FAQ faqs={faqItems} />
          </div>
        </section>

        <RelatedTools title="Explore More Tools" tools={relatedTools} />
      </ToolLayout>
    </>
  );
}
