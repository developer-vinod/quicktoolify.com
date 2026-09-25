import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ColumnCalculatorClient from '@/components/ColumnCalculatorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/column-calculator`

export const metadata: Metadata = {
  title: 'Column Calculator — Sum Column Online Free | Spreadsheet Column Total | QuickToolify',
  description: 'Free Column Calculator — Calculate sum, average, min, max and count for any column of numbers online. Paste spreadsheet data and get instant column totals. No signup, 100% free.',
  keywords: 'column calculator, sum column online, calculate column total, spreadsheet column calculator, column sum average, paste and calculate numbers',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Column Calculator — Sum Column Online Free',
    description: 'Paste any column of numbers and instantly get sum, average, min, max, and count. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Column%20Calculator&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F', width: 1200, height: 630, alt: 'Column Calculator — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Column Calculator Free Online | QuickToolify', description: 'Paste a column of numbers and get sum, average, min, max instantly. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Column Calculator', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '5100', bestRating: '5', worstRating: '1' }, description: 'Free column calculator. Paste any list of numbers to calculate sum, average, minimum, maximum, and count instantly. Perfect for spreadsheet data analysis.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I calculate the sum of a column online?', acceptedAnswer: { '@type': 'Answer', text: 'Copy your column of numbers from Excel or any spreadsheet, paste them into the calculator (one number per line), and instantly see the sum along with average, min, max, and count.' } },
    { '@type': 'Question', name: 'Does the column calculator handle negative numbers?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, negative numbers are fully supported. All calculations — sum, average, min, max — work correctly with both positive and negative values.' } },
    { '@type': 'Question', name: 'What happens to non-numeric values?', acceptedAnswer: { '@type': 'Answer', text: 'Non-numeric values, text, and empty lines are automatically skipped. Only valid numbers are included in the calculations.' } },
    { '@type': 'Question', name: 'Can I calculate a column from Excel or Google Sheets?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — select a column in Excel or Google Sheets, copy it (Ctrl+C), paste into the column calculator, and get instant statistics without opening the spreadsheet.' } },
    { '@type': 'Question', name: 'Is the column calculator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no limits. Calculate any column of numbers instantly.' } },
    { '@type': 'Question', name: 'How many numbers can I calculate at once?', acceptedAnswer: { '@type': 'Answer', text: 'There is no strict limit. Most datasets with thousands of rows process instantly. Very large datasets may take a moment depending on your device.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Calculate Column Sum and Statistics Online Free', totalTime: 'PT15S', step: [{ '@type': 'HowToStep', position: 1, name: 'Paste Your Numbers', text: 'Paste a list of numbers from your spreadsheet, one per line, into the input field.' }, { '@type': 'HowToStep', position: 2, name: 'Get Instant Results', text: 'The calculator instantly computes sum, average, minimum, maximum, and count.' }, { '@type': 'HowToStep', position: 3, name: 'Copy Results', text: 'Copy the calculated statistics for use in your reports, spreadsheets, or documents.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Calculator Tools', item: `${SITE}/category/calculator-tools` }, { '@type': 'ListItem', position: 3, name: 'Column Calculator', item: TOOL }] },
}

export default function ColumnCalculatorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="calculator-tools">
        <ToolHeader
          title="Column Calculator"
          subtitle="Sum Column Online Free — Instant Spreadsheet Statistics"
          description="Paste any column of numbers and instantly get sum, average, min, max and count. Works with Excel and Google Sheets data. Free, no signup."
          rating={4.7} reviews="5.1K+ Reviews"
          category="Calculator Tools" categorySlug="calculator-tools" slug="column-calculator"
          iconBg="#fee2e2" iconColor="#ef4444"
        />
        <SimpleAdSlots position="top" />
        <ColumnCalculatorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Sum/Avg/Min/Max</span><span className="j2p-stat-lbl">Sum/Avg/Min/Max</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Paste</span><span className="j2p-stat-lbl">from Excel</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Stats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About column-calculator">
          <div className="j2p-seo-content">
            <h2 id="about">Column Calculator - Sum Average and Analyze Column Data Free Online</h2>
            <p>Paste a column of numbers and instantly get sum, average, minimum, maximum, count and more. Works with data copied from Excel, Google Sheets or CSV files.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Quick Stats', description: 'Get instant sum and average of any list of numbers without opening Excel.' },
                { icon: '⚡', title: 'Finance', description: 'Quickly total columns of expenses, revenues or transaction amounts.' },
                { icon: '⚡', title: 'Data Review', description: 'Verify totals and averages in spreadsheet data before presentations.' },
                { icon: '⚡', title: 'Inventory', description: 'Sum up quantity columns for quick stock count verification.' },
                { icon: '⚡', title: 'Sales Reports', description: 'Calculate total sales, average deal size and max/min values instantly.' },
                { icon: '⚡', title: 'Student Grades', description: 'Sum scores and calculate averages for grade tracking.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
                <HowItWorks
          title="How to Calculate Column Statistics in 3 Steps"
          subtitle="Get column totals in under 15 seconds"
          steps={[
            { number: '1', title: 'Paste Your Numbers', description: 'Copy a column from Excel or Google Sheets and paste it in, one number per line.' },
            { number: '2', title: 'Instant Calculation', description: 'The calculator immediately computes sum, average, minimum, maximum, and total count.' },
            { number: '3', title: 'Copy Results', description: 'Copy the calculated statistics for your reports, presentations, or further analysis.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Column Calculator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Excel & Data Tools"
          tools={[
            { name: 'Excel Formula Builder', description: 'Build Excel formulas without syntax errors', slug: 'excel-formula-builder' },
            { name: 'Excel to JSON', description: 'Convert Excel data to JSON format', slug: 'excel-to-json' },
            { name: 'CSV Excel Converter', description: 'Convert between CSV and Excel', slug: 'csv-excel-converter' },
            { name: 'Tax Calculator', description: 'Calculate income tax and deductions', slug: 'tax-calculator' },
            { name: 'Currency Converter', description: 'Convert currencies in real-time', slug: 'currency-converter' },
            { name: 'Unit Converter', description: 'Convert between measurement units', slug: 'unit-converter' },
          ]}
        />
        <FAQ
          title="Column Calculator — Frequently Asked Questions"
          faqs={[
            { question: 'How do I calculate the sum of a column online?', answer: 'Copy your column from Excel or any spreadsheet, paste it in (one number per line), and instantly see sum, average, min, max, and count.' },
            { question: 'Does the column calculator handle negative numbers?', answer: 'Yes, negative numbers are fully supported. All calculations work correctly with both positive and negative values.' },
            { question: 'What happens to non-numeric values?', answer: 'Non-numeric values and empty lines are automatically skipped. Only valid numbers are included in the calculations.' },
            { question: 'Can I calculate a column from Excel or Google Sheets?', answer: 'Yes — select a column in Excel or Sheets, copy it, paste into the calculator, and get instant statistics.' },
            { question: 'Is the column calculator free?', answer: '100% free forever. No account, no limits. Calculate any column of numbers instantly.' },
            { question: 'How many numbers can I calculate at once?', answer: 'No strict limit. Thousands of rows process instantly. Very large datasets may take a moment.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Calculator & Data Tools" subtitle="Column calculators, Excel tools, data analyzers and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
