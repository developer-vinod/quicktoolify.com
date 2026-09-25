import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ExcelDuplicateRemoverClient from '@/components/ExcelDuplicateRemoverClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/excel-duplicate-remover`

export const metadata: Metadata = {
  title: 'Excel Duplicate Remover — Remove Duplicate Rows Free Online | QuickToolify',
  description: 'Free Excel Duplicate Remover — Remove duplicate rows from CSV files instantly. Preview duplicates before removing, download clean data. No signup, no watermark, 100% free.',
  keywords: 'excel duplicate remover, remove duplicate rows excel, clean excel data, remove duplicates CSV, excel data cleaner, deduplicate spreadsheet',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Excel Duplicate Remover — Remove Duplicate Rows Free Online',
    description: 'Remove duplicate rows from CSV/Excel files instantly. Preview before removing. Download clean data. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Excel%20Duplicate%20Remover&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81', width: 1200, height: 630, alt: 'Excel Duplicate Remover — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Excel Duplicate Remover Free Online | QuickToolify', description: 'Remove duplicate rows from CSV/Excel free. Preview duplicates, download clean data. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Excel Duplicate Remover', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '7100', bestRating: '5', worstRating: '1' }, description: 'Free Excel duplicate row remover. Upload CSV data, preview duplicate rows highlighted, and download a cleaned deduplicated file instantly.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How does the Excel duplicate remover identify duplicates?', acceptedAnswer: { '@type': 'Answer', text: 'Rows are compared across all columns. If every value in a row matches exactly a previous row, it is marked as a duplicate. The first occurrence is always kept.' } },
    { '@type': 'Question', name: 'Can I preview duplicates before removing them?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — duplicate rows are highlighted before you download the cleaned file. You can review what will be removed before committing to the cleaned dataset.' } },
    { '@type': 'Question', name: 'Will headers be affected?', acceptedAnswer: { '@type': 'Answer', text: 'No — header rows are always preserved and never treated as duplicates. Only data rows are compared and deduplicated.' } },
    { '@type': 'Question', name: 'Is my original file preserved?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — the tool never modifies your original file. You download a new cleaned CSV, keeping your source data untouched.' } },
    { '@type': 'Question', name: 'Is the Excel duplicate remover free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no watermark, no limits. Clean unlimited CSV files.' } },
    { '@type': 'Question', name: 'How large a CSV file can I process?', acceptedAnswer: { '@type': 'Answer', text: 'Files with thousands of rows process instantly. Very large files (100k+ rows) may take a few seconds depending on your browser and device performance.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Remove Duplicate Rows from Excel or CSV Online Free', totalTime: 'PT30S', step: [{ '@type': 'HowToStep', position: 1, name: 'Upload CSV File', text: 'Upload your CSV or Excel-exported CSV file to the duplicate remover.' }, { '@type': 'HowToStep', position: 2, name: 'Preview Duplicates', text: 'Review the highlighted duplicate rows to see what will be removed.' }, { '@type': 'HowToStep', position: 3, name: 'Download Clean Data', text: 'Click remove duplicates and download the deduplicated cleaned CSV file.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` }, { '@type': 'ListItem', position: 3, name: 'Excel Duplicate Remover', item: TOOL }] },
}

export default function ExcelDuplicateRemoverPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="Excel Duplicate Remover"
          subtitle="Remove Duplicate Rows from CSV/Excel Free Online"
          description="Remove duplicate rows from CSV files instantly. Preview duplicates before removing. Download clean, deduplicated data. Free, no signup, no watermark."
          rating={4.8} reviews="7.1K+ Reviews"
          category="File Tools" categorySlug="file-tools" slug="excel-duplicate-remover"
          iconBg="#ede9fe" iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <ExcelDuplicateRemoverClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Remove</span><span className="j2p-stat-lbl">Duplicates</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">CSV</span><span className="j2p-stat-lbl">& Excel</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Keep</span><span className="j2p-stat-lbl">Unique Only</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About excel-duplicate-remover">
          <div className="j2p-seo-content">
            <h2 id="about">Excel Duplicate Remover - Remove Duplicate Rows from CSV Free Online</h2>
            <p>Upload a CSV or Excel file and instantly remove all duplicate rows. Choose which columns to check for duplicates and keep only unique records.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Data Cleaning', description: 'Remove duplicate customer records before importing into a CRM system.' },
                { icon: '⚡', title: 'Finance', description: 'Deduplicate transaction records to prevent double-counting in reports.' },
                { icon: '⚡', title: 'Email Lists', description: 'Remove duplicate email addresses from mailing lists before campaigns.' },
                { icon: '⚡', title: 'E-commerce', description: 'Clean up duplicate product records in inventory management spreadsheets.' },
                { icon: '⚡', title: 'Survey Data', description: 'Remove duplicate responses from survey exports before analysis.' },
                { icon: '⚡', title: 'Data Quality', description: 'Ensure data integrity by removing exact duplicate rows from any dataset.' },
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
          title="How to Remove Duplicate Rows in 3 Steps"
          subtitle="Clean your CSV data in under 30 seconds"
          steps={[
            { number: '1', title: 'Upload Your CSV File', description: 'Upload your CSV or Excel-exported file. Headers are automatically preserved.' },
            { number: '2', title: 'Preview Duplicate Rows', description: 'See duplicate rows highlighted in red before any data is removed.' },
            { number: '3', title: 'Download Clean Data', description: 'Click remove duplicates and download the deduplicated CSV with only unique rows.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Excel Duplicate Remover?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free Excel & Data Tools"
          tools={[
            { name: 'CSV Excel Converter', description: 'Convert between CSV and Excel formats', slug: 'csv-excel-converter' },
            { name: 'Excel to JSON', description: 'Convert Excel data to JSON format', slug: 'excel-to-json' },
            { name: 'Excel Formula Builder', description: 'Build Excel formulas without errors', slug: 'excel-formula-builder' },
            { name: 'Duplicate File Finder', description: 'Find duplicate files on your device', slug: 'duplicate-file-finder' },
            { name: 'Remove Duplicates', description: 'Remove duplicate text lines', slug: 'remove-duplicates' },
            { name: 'Data Validator', description: 'Validate data formats and quality', slug: 'data-validator' },
          ]}
        />
        <FAQ
          title="Excel Duplicate Remover — Frequently Asked Questions"
          faqs={[
            { question: 'How does the Excel duplicate remover identify duplicates?', answer: 'Rows are compared across all columns. If every value matches a previous row exactly, it is marked as a duplicate. First occurrence is always kept.' },
            { question: 'Can I preview duplicates before removing them?', answer: 'Yes — duplicate rows are highlighted before download. Review what will be removed before committing.' },
            { question: 'Will headers be affected?', answer: 'No — header rows are always preserved and never treated as duplicates.' },
            { question: 'Is my original file preserved?', answer: 'Yes — the tool never modifies your original file. You download a new cleaned CSV.' },
            { question: 'Is the Excel duplicate remover free?', answer: '100% free forever. No account, no watermark, no limits.' },
            { question: 'How large a CSV file can I process?', answer: 'Thousands of rows process instantly. Very large files may take a few seconds depending on your browser.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Excel & File Tools" subtitle="Data cleaners, CSV converters, Excel tools and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
