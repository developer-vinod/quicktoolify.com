import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import RemoveEmptyRowsClient from './removeemptyrowsclient'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/remove-empty-rows`

export const metadata: Metadata = {
  title: 'Remove Empty Rows   -   Clean CSV & Excel Files Free | QuickToolify',
  description: 'Remove empty rows from CSV or Excel files. Clean datasets for analysis and processing. Browser-first, private.' ,
  keywords: 'remove empty rows excel, delete blank rows csv, clean excel file, remove blank rows xlsx',
  alternates: { canonical: TOOL },
}

const appSchema = { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Remove Empty Rows', url: TOOL, description: 'Remove empty rows from CSV and Excel files in your browser.', applicationCategory: 'DeveloperTool', operatingSystem: 'Web Browser' }

export default function RemoveEmptyRowsPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <ToolLayout activeCategorySlug="excel-tools">
        <ToolHeader title="Remove Empty Rows" subtitle="Clean CSV & Excel files by removing blank rows" description="Quickly remove empty rows so your data is analysis-ready." category="Excel Tools" categorySlug="excel-tools" slug="remove-empty-rows" iconBg="#dcfce7" iconColor="#16a34a" />
        <SimpleAdSlots position="top" />
        <RemoveEmptyRowsClient />
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Remove Empty Rows from CSV or Excel   –   Fast & Private</h2>
            <p>Remove empty rows from large CSV or Excel files with a single click. Keep headers and data intact.</p>
          </div>
        </section>
        <HowItWorks title="How to Clean Empty Rows" subtitle="Simple steps" steps={[{ number: '1', title: 'Upload', description: 'Upload CSV or Excel file.' }, { number: '2', title: 'Download', description: 'Download the cleaned file.' }]} />
        <FAQ title="Remove Empty Rows   –   FAQ" subtitle="Questions and answers" faqs={[{ question: 'Will my file be uploaded to a server?', answer: 'No. CSV processing is done in browser. Excel processing requires SheetJS and runs in the browser when available.' }]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="More Free Data Tools" subtitle="Convert, clean and analyze" ctaText="Explore Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
