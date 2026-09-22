import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import ExcelFormulaClient from './excelformulaclient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/excel-formula-builder`

export const metadata: Metadata = {
  title: 'Excel Formula Builder   -   Create Excel Formulas Fast | QuickToolify',
  description: 'Generate Excel formulas from plain English. SUM, AVERAGE, IF, VLOOKUP, CONCAT and more. Free tool for power users.',
  keywords: 'excel formula builder, generate excel formula, create formula from text, excel formula generator',
  alternates: { canonical: TOOL },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Excel Formula Builder', url: TOOL, description: 'Generate Excel formulas from plain English.' }


const _faqSchema_excel_formula_builder = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Excel Formula Builder?", acceptedAnswer: { '@type': 'Answer', text: "The Excel Formula Builder is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Excel Formula Builder free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Excel Formula Builder is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Excel Formula Builder?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Excel Formula Builder?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Excel Formula Builder on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Excel Formula Builder is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Excel Formula Builder add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Excel Formula Builder is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_excel_formula_builder = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Excel Formula Builder Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Excel Formula Builder. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/excel-formula-builder' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Excel Formula Builder requires.", url: 'https://www.quicktoolify.com/tools/excel-formula-builder' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/excel-formula-builder' }
  ],
};

const _breadcrumbSchema_excel_formula_builder = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Excel Tools", item: 'https://www.quicktoolify.com/category/excel-tools' },
    { '@type': 'ListItem', position: 3, name: "Excel Formula Builder", item: 'https://www.quicktoolify.com/tools/excel-formula-builder' },
  ],
};

export default function ExcelFormulaBuilderPage() {
  return (
    <>>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <ToolLayout activeCategorySlug="excel-tools">
        <ToolHeader title="Excel Formula Builder" subtitle="Generate Excel formulas from plain English" description="Turn natural language into Excel formulas for faster spreadsheets." category="Excel Tools" categorySlug="excel-tools" slug="excel-formula-builder" iconBg="#dcfce7" iconColor="#16a34a" />
        <SimpleAdSlots position="top" />
        <ExcelFormulaClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">50+</span><span className="j2p-stat-lbl">Formulas</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Step-by-Step</span><span className="j2p-stat-lbl">Guide</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Copy-Ready</span><span className="j2p-stat-lbl">Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Excel Formula Builder   –   Save Time Building Formulas</h2>
            <p>Describe the calculation or condition you need and the builder suggests a ready-to-use Excel formula.</p>
          </div>
        </section>
        <HowItWorks title="How to Use the Excel Formula Builder" subtitle="Three quick steps" steps={[{ number: '1', title: 'Describe', description: 'Write a short description of the calculation.' }, { number: '2', title: 'Generate', description: 'Click generate to see the formula.' }, { number: '3', title: 'Paste', description: 'Copy the generated formula into your spreadsheet.' }]} />
        <SimpleAdSlots position="middle" />

        <WhyChoose title="Why Use QuickToolify Formula Builder" />
        <RelatedTools title="Related Tools" tools={[{ name: 'Remove Empty Rows', description: 'Clean Excel files', slug: 'remove-empty-rows' }, { name: 'CSV to Excel', description: 'CSV ↔ Excel conversions', slug: 'csv-excel-converter' }]} />
        <FAQ title="Formula Builder   –   FAQ" subtitle="Helpful tips" faqs={[{ question: 'What kinds of formulas can it build?', answer: 'Common functions like SUM, AVERAGE, IF, VLOOKUP and CONCAT are supported. Complex tasks may require manual adjustment.' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore More Excel Tools" subtitle="Converters, cleaners and builders" ctaText="See All Excel Tools" ctaHref="/category/excel-tools" />
      </ToolLayout>
    </>
  )
}
