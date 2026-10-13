import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import ContrastCheckerClient from './contrastcheckerclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free WCAG Color Contrast Checker - Accessibility Complian... | QuickToolify',
  description: 'Check color contrast ratio for WCAG compliance. Ensure your website meets AA and AAA accessibility standards instantly.',
  keywords: 'color contrast checker, wcag compliance, accessibility checker, color contrast ratio, wcag aa aaa',
  openGraph: {
    title: 'Free Color Contrast Checker',
    description: 'Check WCAG color contrast compliance for accessible web design.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/contrast-checker',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/contrast-checker' },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Color Contrast Checker',
  description: 'Free online tool to check color contrast ratios and ensure WCAG accessibility compliance.',
  url: 'https://www.quicktoolify.com/tools/contrast-checker',
  applicationCategory: 'DesignApplication',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '5280',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Select Colors',
    description: 'Choose your background and text colors using the color pickers.',
  },
  {
    number: '2',
    title: 'Check Ratio',
    description: 'The contrast ratio is calculated automatically in real-time.',
  },
  {
    number: '3',
    title: 'Verify Compliance',
    description: 'Check if colors meet WCAG AA and AAA accessibility standards.',
  },
]

const faqItems = [
  {
    question: 'What is WCAG contrast compliance?',
    answer:
      'WCAG (Web Content Accessibility Guidelines) defines minimum contrast ratios to ensure text is readable for people with low vision or color blindness.',
  },
  {
    question: 'What is the difference between AA and AAA?',
    answer:
      'AA requires a contrast ratio of 4.5:1 for normal text (minimum standard). AAA requires 7:1 for enhanced accessibility. A Large text needs only 3:1.',
  },
  {
    question: 'Why is color contrast important?',
    answer:
      'Proper contrast ensures website content is readable for everyone, including people with visual impairments, color blindness, and users on mobile devices.',
  },
  {
    question: 'Is this tool free?',
    answer:
      'Yes, absolutely free! No sign-up, no login, no hidden costs. Check unlimited color combinations.',
  },
  {
    question: 'Does it work for all color types?',
    answer:
      'Yes, our tool supports HEX color codes. You can paste any hex color or use the color picker to select colors.',
  },
]


const _faqSchema_contrast_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Free WCAG Color Contrast Checker?", acceptedAnswer: { '@type': 'Answer', text: "The Free WCAG Color Contrast Checker is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Free WCAG Color Contrast Checker free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Free WCAG Color Contrast Checker is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Free WCAG Color Contrast Checker?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Free WCAG Color Contrast Checker?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Free WCAG Color Contrast Checker on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Free WCAG Color Contrast Checker is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Free WCAG Color Contrast Checker add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Free WCAG Color Contrast Checker is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_contrast_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Free WCAG Color Contrast Checker Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Free WCAG Color Contrast Checker. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/contrast-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Free WCAG Color Contrast Checker requires.", url: 'https://www.quicktoolify.com/tools/contrast-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/contrast-checker' }
  ],
};

const _breadcrumbSchema_contrast_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Color Tools", item: 'https://www.quicktoolify.com/category/color-tools' },
    { '@type': 'ListItem', position: 3, name: "Free WCAG Color Contrast Checker", item: 'https://www.quicktoolify.com/tools/contrast-checker' },
  ],
};

export default function Page() {
  return (
    <>
      <ToolLayout activeCategorySlug="color-tools">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema),
        }}
      />
      <ToolHeader
        title="Color Contrast Checker"
        subtitle="Verify WCAG AA and AAA accessibility compliance instantly"
        description="Check color contrast ratios to ensure your website meets WCAG accessibility standards for inclusive design."
        rating={4.8}
        reviews="5280"
        category="Color Tools"
        categorySlug="color-tools"
        slug="contrast-checker"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
      <SimpleAdSlots position="top" />
      <ContrastCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">WCAG</span><span className="j2p-stat-lbl">AA/AAA</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Ratio</span><span className="j2p-stat-lbl">Checker</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Pass/Fail</span><span className="j2p-stat-lbl">Pass/Fail</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About contrast-checker">
          <div className="j2p-seo-content">
            <h2 id="about">Contrast Checker â€” WCAG Color Contrast Ratio Checker Free Online</h2>
            <p>Check color contrast ratios against WCAG 2.1 AA (4.5:1) and AAA (7:1) standards. Ensure accessible color combinations for all users.</p>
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

              <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Check Color Contrast?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>â™¿ Accessibility</h3>
            <p>Ensure your website is usable by people with low vision and color blindness.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>âš–ï¸ Legal Compliance</h3>
            <p>Meet WCAG 2.1 standards required by law in many jurisdictions.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸŽ¨ Better Design</h3>
            <p>Improve readability and user experience for all visitors.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Color Contrast   â€“   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Color Picker', description: 'Pick and analyze colors', slug: 'color-picker' }, { name: 'RGB to Hex', description: 'Convert RGB to HEX', slug: 'rgb-to-hex' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Make Your Website Accessible" subtitle="Check color contrast and ensure WCAG compliance instantly!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  </>
  )
}
