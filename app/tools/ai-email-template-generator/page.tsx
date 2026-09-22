import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import AIEmailTemplateClient from './aiemailtemplateClient'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'AI Email Template Generator - Professional Emails',
  description: 'Generate professional email templates for marketing, newsletters, and customer communication. Create engaging emails that convert.',
  keywords: 'email template generator, professional email, marketing email, newsletter template, AI email',
  openGraph: {
    title: 'AI Email Template Generator',
    description: 'Create professional email templates instantly with AI',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/ai-email-template-generator',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/ai-email-template-generator' },
}

const faqs = [
  {
    question: 'What types of emails can I generate?',
    answer: 'Marketing emails, newsletters, welcome sequences, promotional campaigns, customer support, feedback requests, and more.',
  },
  {
    question: 'Are the templates mobile-responsive?',
    answer: 'The generated templates follow best practices for responsiveness and can be customized to your needs.',
  },
  {
    question: 'Can I use these with email platforms?',
    answer: 'Yes, copy the template code into Mailchimp, Constant Contact, ConvertKit, or any email platform.',
  },
]


const _appSchema_ai_email_template_generator = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Email Template Generator - Professional Emails',
  url: 'https://www.quicktoolify.com/tools/ai-email-template-generator',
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

const _faqSchema_ai_email_template_generator = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the AI Email Template Generator - Professional Emails?", acceptedAnswer: { '@type': 'Answer', text: "The AI Email Template Generator - Professional Emails is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the AI Email Template Generator - Professional Emails free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The AI Email Template Generator - Professional Emails is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the AI Email Template Generator - Professional Emails?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the AI Email Template Generator - Professional Emails?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the AI Email Template Generator - Professional Emails on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The AI Email Template Generator - Professional Emails is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the AI Email Template Generator - Professional Emails add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the AI Email Template Generator - Professional Emails is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_ai_email_template_generator = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use AI Email Template Generator - Professional Emails Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the AI Email Template Generator - Professional Emails. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/ai-email-template-generator' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the AI Email Template Generator - Professional Emails requires.", url: 'https://www.quicktoolify.com/tools/ai-email-template-generator' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/ai-email-template-generator' }
  ],
};

const _breadcrumbSchema_ai_email_template_generator = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "AI Writing Tools", item: 'https://www.quicktoolify.com/category/ai-writer-tools' },
    { '@type': 'ListItem', position: 3, name: "AI Email Template Generator - Professional Emails", item: 'https://www.quicktoolify.com/tools/ai-email-template-generator' },
  ],
};

export default function AIEmailTemplatePage() {
  return (
    <>
      <ToolLayout>
      <ToolHeader
        title="AI Email Template Generator"
        subtitle="Create professional email templates instantly"
        description="Generate engaging, conversion-focused email templates for marketing, newsletters, and customer communication."
        category="AI Writer Tools"
        categorySlug="ai-writer-tools"
        slug="ai-email-template-generator"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <AIEmailTemplateClient />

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

        <section className="j2p-seo-section" aria-label="About ai-email-template-generator">
          <div className="j2p-seo-content">
            <h2 id="about">Ai Email Template Generator — Free Online Tool</h2>
            <p>Use this free online tool instantly. No signup, no watermark, 100% free forever. Works on all devices.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

              <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
