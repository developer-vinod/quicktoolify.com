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


const _faqSchema_remove_empty_rows = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Remove Empty Rows?", acceptedAnswer: { '@type': 'Answer', text: "The Remove Empty Rows is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Remove Empty Rows free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Remove Empty Rows is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Remove Empty Rows?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Remove Empty Rows?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Remove Empty Rows on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Remove Empty Rows is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Remove Empty Rows add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Remove Empty Rows is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_remove_empty_rows = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Remove Empty Rows Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Remove Empty Rows. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/remove-empty-rows' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Remove Empty Rows requires.", url: 'https://www.quicktoolify.com/tools/remove-empty-rows' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/remove-empty-rows' }
  ],
};

const _breadcrumbSchema_remove_empty_rows = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Excel Tools", item: 'https://www.quicktoolify.com/category/excel-tools' },
    { '@type': 'ListItem', position: 3, name: "Remove Empty Rows", item: 'https://www.quicktoolify.com/tools/remove-empty-rows' },
  ],
};

export default function RemoveEmptyRowsPage() {
  return (
    <>>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <ToolLayout activeCategorySlug="excel-tools">
        <ToolHeader title="Remove Empty Rows" subtitle="Clean CSV & Excel files by removing blank rows" description="Quickly remove empty rows so your data is analysis-ready." category="Excel Tools" categorySlug="excel-tools" slug="remove-empty-rows" iconBg="#dcfce7" iconColor="#16a34a" />
        <SimpleAdSlots position="top" />
        <RemoveEmptyRowsClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">CSV</span><span className="j2p-stat-lbl">& Text</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Remove</span><span className="j2p-stat-lbl">Blank Lines</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Clean</span><span className="j2p-stat-lbl">Output</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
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
