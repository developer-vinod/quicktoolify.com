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

export default function ExcelFormulaBuilderPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <ToolLayout activeCategorySlug="excel-tools">
        <ToolHeader title="Excel Formula Builder" subtitle="Generate Excel formulas from plain English" description="Turn natural language into Excel formulas for faster spreadsheets." category="Excel Tools" categorySlug="excel-tools" slug="excel-formula-builder" iconBg="#dcfce7" iconColor="#16a34a" />
        <SimpleAdSlots position="top" />
        <ExcelFormulaClient />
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
