import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import DuplicateFileFinderClient from '@/components/DuplicateFileFinderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/duplicate-file-finder`

export const metadata: Metadata = {
  title: 'Duplicate File Finder — Find & Remove Duplicate Files Free Online | QuickToolify',
  description: 'Free Duplicate File Finder — Find duplicate files by name, size, or hash online. Calculate wasted space and identify exact duplicates instantly. No signup, 100% free.',
  keywords: 'duplicate file finder online, find duplicate files, remove duplicates, file cleanup, duplicate file detector, free up disk space, find identical files',
  alternates: { canonical: TOOL },
  openGraph: {
    title: 'Duplicate File Finder — Find & Remove Duplicate Files Free Online',
    description: 'Find duplicate files by name, size, or hash. Calculate wasted disk space and identify identical files. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=Duplicate%20File%20Finder&category=File%20Tools&color=%2384cc16&emoji=%F0%9F%93%81', width: 1200, height: 630, alt: 'Duplicate File Finder — Free Online Tool at QuickToolify' }],
  },
  twitter: { card: 'summary_large_image', title: 'Duplicate File Finder Free Online | QuickToolify', description: 'Find duplicate files by name, size or hash free. Identify identical files and free disk space. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Duplicate File Finder', url: TOOL, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '6300', bestRating: '5', worstRating: '1' }, description: 'Free duplicate file finder. Detect duplicate files by name, size, and hash. Calculate wasted disk space and identify identical files instantly.' },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How does the duplicate file finder work?', acceptedAnswer: { '@type': 'Answer', text: 'The tool compares files by name, size, and cryptographic hash. Hash-based detection is the most accurate — identical files always produce identical hashes regardless of filename.' } },
    { '@type': 'Question', name: 'What is the most reliable way to find duplicates?', acceptedAnswer: { '@type': 'Answer', text: 'Hash-based detection is most reliable as it compares actual file content. Two files with different names but identical content will still be detected as duplicates.' } },
    { '@type': 'Question', name: 'Is it safe to delete duplicate files?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, as long as you keep at least one copy of each file. The tool identifies duplicates but does not delete automatically — you manually review and decide what to remove.' } },
    { '@type': 'Question', name: 'How much disk space can I free up?', acceptedAnswer: { '@type': 'Answer', text: 'The tool calculates total space used by duplicate files, showing how much storage you can reclaim by removing them.' } },
    { '@type': 'Question', name: 'Is the duplicate file finder free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no limits. Find duplicates in any number of files.' } },
    { '@type': 'Question', name: 'Are my files uploaded to a server?', acceptedAnswer: { '@type': 'Answer', text: 'No — all file comparison happens entirely in your browser. Your files are never uploaded to any server, keeping them completely private.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Find Duplicate Files Online Free', totalTime: 'PT1M', step: [{ '@type': 'HowToStep', position: 1, name: 'Select Files to Scan', text: 'Select or drop the files you want to scan for duplicates.' }, { '@type': 'HowToStep', position: 2, name: 'Choose Detection Method', text: 'Select detection by name, size, or hash (hash is most accurate for identical content).' }, { '@type': 'HowToStep', position: 3, name: 'Review Duplicates', text: 'See all detected duplicates, wasted disk space, and decide which copies to remove.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'File Tools', item: `${SITE}/category/file-tools` }, { '@type': 'ListItem', position: 3, name: 'Duplicate File Finder', item: TOOL }] },
}

export default function DuplicateFileFinderPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />

      <ToolLayout activeCategorySlug="file-tools">
        <ToolHeader
          title="Duplicate File Finder"
          subtitle="Find & Remove Duplicate Files Free Online"
          description="Find duplicate files by name, size, or cryptographic hash. Calculate wasted disk space and identify identical files instantly. Browser-only, no uploads, no signup."
          rating={4.7} reviews="6.3K+ Reviews"
          category="File Tools" categorySlug="file-tools" slug="duplicate-file-finder"
          iconBg="#ede9fe" iconColor="#7c3aed"
        />
        <SimpleAdSlots position="top" />
        <DuplicateFileFinderClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Hash-based</span><span className="j2p-stat-lbl">Detection</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">All</span><span className="j2p-stat-lbl">File Types</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Compare</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>
                <SimpleAdSlots position="between" />
        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About duplicate-file-finder">
          <div className="j2p-seo-content">
            <h2 id="about">Duplicate File Finder - Find Duplicate Files by Content Hash Free Online</h2>
            <p>Upload multiple files and detect exact duplicates by comparing content hashes (MD5/SHA256). Identical files flagged even with different names.</p>
            <h3 id="usecases">Common Use Cases</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Storage Cleanup', description: 'Find and remove duplicate photos and documents wasting disk space.' },
                { icon: '⚡', title: 'File Organization', description: 'Detect duplicates before migrating or backing up important folders.' },
                { icon: '⚡', title: 'Photo Library', description: 'Find duplicate photos downloaded or imported multiple times.' },
                { icon: '⚡', title: 'Email Attachments', description: 'Identify duplicate attachments saved in multiple folders.' },
                { icon: '⚡', title: 'Project Files', description: 'Detect duplicate assets in design projects to reduce folder size.' },
                { icon: '⚡', title: 'Quality Control', description: 'Verify no duplicate records exist in a data delivery.' },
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
          title="How to Find Duplicate Files in 3 Steps"
          subtitle="Detect identical files in under a minute"
          steps={[
            { number: '1', title: 'Select Files to Scan', description: 'Select or drag-and-drop the files you want to scan for duplicates.' },
            { number: '2', title: 'Choose Detection Method', description: 'Select by name, size, or hash. Hash detection is the most accurate for finding truly identical files.' },
            { number: '3', title: 'Review & Remove Duplicates', description: 'See all detected duplicates and wasted disk space, then manually decide which copies to delete.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Duplicate File Finder?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools
          title="More Free File Tools"
          tools={[
            { name: 'File Hash Checker', description: 'Calculate MD5/SHA256 file hashes', slug: 'file-hash-checker' },
            { name: 'File Compressor', description: 'Compress files to smaller size', slug: 'file-compressor' },
            { name: 'Excel Duplicate Remover', description: 'Remove duplicate rows from CSV/Excel', slug: 'excel-duplicate-remover' },
            { name: 'Remove Duplicates', description: 'Remove duplicate lines from text', slug: 'remove-duplicates' },
            { name: 'File Splitter', description: 'Split large files into parts', slug: 'file-splitter' },
            { name: 'Archive Extractor', description: 'Extract ZIP, RAR, 7Z archives', slug: 'archive-extractor' },
          ]}
        />
        <FAQ
          title="Duplicate File Finder — Frequently Asked Questions"
          faqs={[
            { question: 'How does the duplicate file finder work?', answer: 'Files are compared by name, size, and cryptographic hash. Hash detection identifies identical content regardless of filename.' },
            { question: 'What is the most reliable way to find duplicates?', answer: 'Hash-based detection — it compares actual file content. Two files with different names but identical content are still detected as duplicates.' },
            { question: 'Is it safe to delete duplicate files?', answer: 'Yes, as long as you keep at least one copy. The tool identifies duplicates but never deletes automatically — you decide what to remove.' },
            { question: 'How much disk space can I free up?', answer: 'The tool calculates total space used by duplicates, showing exactly how much storage you can reclaim.' },
            { question: 'Is the duplicate file finder free?', answer: '100% free forever. No account, no limits. Find duplicates in any number of files.' },
            { question: 'Are my files uploaded to a server?', answer: 'No — all comparison happens in your browser. Files are never uploaded to any server.' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free File Management Tools" subtitle="File finders, hash checkers, compressors and more. No account, no fees — instant results." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
