import { Metadata } from 'next';
import ResumeBuilderClient from './ResumeBuilderClient';
import ToolHeader from '@/components/ToolHeader';
import ToolLayout from '@/components/ToolLayout';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import GlobalAds from '@/components/GlobalAds';
import SimpleAdSlots from '@/components/SimpleAdSlots';

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/resume-builder`;

export const metadata: Metadata = {
  title: 'Free Resume Builder — Professional CV Maker Online (US, UK, CA, AU)',
  description: '✅ Free Resume Builder Online: Create professional resumes & CVs in minutes. Templates for US, UK, Canada & Australia. Download as PDF instantly. No signup, no watermark, 100% free forever.',
  keywords: [
    'resume builder free',
    'free resume builder online',
    'cv maker online free',
    'professional resume template',
    'resume builder usa',
    'cv maker uk free',
    'resume builder canada',
    'resume builder australia',
    'online resume maker no signup',
    'download resume pdf free',
    'resume generator free',
    'resume builder no watermark',
    'best free resume builder 2025',
    'resume maker for job seekers',
  ].join(', '),
  alternates: { canonical: TOOL },
  openGraph: {
    type: 'website',
    url: TOOL,
    siteName: 'QuickToolify',
    locale: 'en_US',
    title: 'Free Resume Builder — Professional CV Maker Online (US, UK, CA, AU)',
    description: '✅ Create professional resumes & CVs free. Templates for US, UK, Canada & Australia. Download as PDF. No signup, no watermark.',
    images: [{
      url: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
      width: 1200,
      height: 630,
      alt: 'Free Resume Builder — Professional CV Maker at QuickToolify',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Resume Builder — Professional CV Maker Online | QuickToolify',
    description: '✅ Create professional resumes & CVs free. US, UK, CA, AU templates. Download PDF. No signup.',
    images: ['https://www.quicktoolify.com/api/og?title=Free%20Resume%20Builder&category=Career%20Tools&color=%23f59e0b&emoji=%F0%9F%92%BC'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Resume Builder & CV Maker',
  description: 'Free online resume builder and CV maker. Professional templates for US, UK, Canada, Australia. Download as PDF instantly. No signup required.',
  url: TOOL,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web Browser',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '5240',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
};

const faqItems = [
  { question: 'Is this resume builder free to use?', answer: 'Yes! Our resume builder is completely free with no signup required. Create and download unlimited resumes as PDF at no cost, forever.' },
  { question: 'Can I download my resume as a PDF?', answer: 'Yes. Click the Download button to export your resume as a high-quality PDF file instantly — no watermark, no sign-in.' },
  { question: 'Is this resume builder optimized for US and UK job applications?', answer: 'Yes. Templates follow the formatting standards for US, UK, Canada, and Australia job markets — including correct date formats, section names (CV vs resume), and professional layouts.' },
  { question: 'What information should I include in my resume?', answer: 'Include contact details, work experience, education, skills, and optionally a summary, certifications, and links. Keep it to 1–2 pages. Our template guides you through each section.' },
  { question: 'Does the resume builder save my data?', answer: 'No. All data stays in your browser only. Nothing is sent to our servers. Your personal information is 100% private and never stored.' },
  { question: 'What resume format is best for ATS (Applicant Tracking Systems)?', answer: 'A clean, single-column format with standard section headings works best for ATS. Avoid tables, graphics, and headers/footers. Our templates are ATS-friendly by design.' },
  { question: 'Can I use this for both a resume and a CV?', answer: 'Yes. In the US, "resume" is standard (1 page). In the UK and Australia, "CV" is more common and can be 2+ pages. Our builder supports both formats with appropriate section choices.' },
  { question: 'How do I make my resume stand out to employers?', answer: 'Use action verbs, quantify achievements (e.g. "increased sales by 30%"), tailor the summary to the job description, and keep formatting clean. Our builder provides tips as you fill in each section.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Build a Professional Resume Online Free',
  totalTime: 'PT5M',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Enter Your Details', text: 'Fill in your personal info, work experience, education, and skills using the guided form.', url: TOOL },
    { '@type': 'HowToStep', position: 2, name: 'Choose a Template', text: 'Pick from professional resume templates designed for US, UK, Canadian, or Australian job markets.', url: TOOL },
    { '@type': 'HowToStep', position: 3, name: 'Download as PDF', text: 'Preview your resume and download it as a professional PDF instantly — no watermark, no signup.', url: TOOL },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Career Tools', item: `${SITE}/category/career-tools` },
    { '@type': 'ListItem', position: 3, name: 'Resume Builder', item: TOOL },
  ],
};

export default function ResumeBuilderPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="career-tools">
        <ToolHeader
          slug="resume-builder"
          category="Career Tools"
          categorySlug="career-tools"
          iconBg="#dbeafe"
          iconColor="#3b82f6"
          title="Resume Builder & CV Maker — Free Online"
          subtitle="Create Professional Resumes & CVs in Minutes — US, UK, CA, AU Templates"
          description="Build a professional resume or CV with our free online builder. ATS-friendly templates, PDF download, no signup, no watermark — 100% free forever."
          rating={4.9}
          reviews="5.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />

        <section className="j2p-seo-section" aria-label="About Resume Builder">
          <div className="j2p-seo-content">
            <h2>Free Resume Builder — Create Professional Resumes & CVs Online</h2>
            <p>
              QuickToolify&apos;s <strong>free resume builder</strong> helps job seekers in the US, UK, Canada, and Australia create
              professional, ATS-friendly resumes in minutes. Fill in your details, choose a template, and download a
              polished PDF — <strong>no signup, no watermark, completely free</strong>.
            </p>

            <h3>Why a Professional Resume Matters</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🏢', title: 'Corporate Job Applications', description: 'Stand out with a clean, professional layout tailored to US/UK employer expectations.' },
                { icon: '🎓', title: 'Graduate Entry-Level Jobs', description: 'Highlight education, internships, and skills with templates designed for new graduates.' },
                { icon: '🌍', title: 'International Applications', description: 'Use the right format for each country — resume (US/CA), CV (UK/AU).' },
                { icon: '⚡', title: 'Quick Applications', description: 'Build a complete resume in under 5 minutes and apply while the job is still fresh.' },
                { icon: '🤖', title: 'ATS-Friendly Format', description: 'Beat applicant tracking systems with clean formatting and keyword-rich sections.' },
                { icon: '📄', title: 'Multiple Job Types', description: 'Templates for tech, finance, creative, healthcare, and more industries.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ResumeBuilderClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">ATS-friendly</span><span className="j2p-stat-lbl">ATS-friendly</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Multiple</span><span className="j2p-stat-lbl">Templates</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">PDF</span><span className="j2p-stat-lbl">Export</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About resume-builder">
          <div className="j2p-seo-content">
            <h2 id="about">Resume Builder — Create Professional Resume Free Online | No Signup</h2>
            <p>Build an ATS-friendly professional resume with multiple templates. Export as PDF. No signup, no watermark, 100% free.</p>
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

        <HowItWorks
          title="How to Build Your Resume in 3 Simple Steps"
          subtitle="Free professional resume builder — ready to download in minutes"
          steps={[
            { number: '1', title: 'Enter Your Info', description: 'Add personal details, work experience, education, skills, and optional certifications using the guided form.' },
            { number: '2', title: 'Choose a Template', description: 'Pick from professional templates designed for US, UK, Canadian, or Australian job markets. ATS-friendly layouts.' },
            { number: '3', title: 'Download as PDF', description: 'Preview your resume and download a high-quality PDF instantly. No watermark, no signup, 100% free.' },
          ]}
        />

        <WhyChoose
          title="Why Use QuickToolify Resume Builder?"
          features={[
            { title: 'ATS-Friendly Templates', description: 'Clean, single-column layouts that pass Applicant Tracking Systems used by 99% of Fortune 500 companies.' },
            { title: 'Optimized for US, UK, CA & AU', description: 'Templates follow the correct formatting conventions for each country — including date formats, section names and length.' },
            { title: 'No Signup Required', description: 'Start building your resume immediately. No account, no email, no friction — just results.' },
            { title: '100% Private — Data Stays Local', description: 'All resume data stays in your browser only. Nothing is stored or sent to servers. Fully GDPR-compliant.' },
            { title: 'PDF Download — No Watermark', description: 'Download a clean professional PDF with no QuickToolify branding, no watermarks, ever.' },
            { title: '100% Free Forever', description: 'No premium plan, no hidden charges, no credit card. Build and download unlimited resumes for free.' },
          ]}
        />

        <SimpleAdSlots position="middle" />

        <RelatedTools
          title="More Free Career & Document Tools"
          tools={[
            { name: 'PDF Compressor', description: 'Compress your resume PDF for email', slug: 'pdf-compressor' },
            { name: 'Word to PDF Converter', description: 'Convert DOCX resume to PDF', slug: 'word-to-pdf' },
            { name: 'Grammar Checker', description: 'Check grammar in your resume text', slug: 'grammar-checker' },
            { name: 'AI Content Generator', description: 'Generate professional resume summaries', slug: 'ai-content-generator' },
            { name: 'PDF to Word Converter', description: 'Convert existing PDF resume to edit', slug: 'pdf-to-word-converter' },
            { name: 'Word Counter', description: 'Check your cover letter word count', slug: 'word-counter' },
          ]}
        />

        <SimpleAdSlots position="between" />

        <FAQ
          title="Frequently Asked Questions — Resume Builder"
          subtitle="Everything about building a free professional resume online"
          faqs={faqItems}
        />

        {/* Multiplex + In-Article bottom ads */}


        <SimpleAdSlots position="bottom" />


        <CTABanner
          title="Explore 240+ Free AI-Powered Tools"
          subtitle="PDF tools, image tools, AI writing tools and more. No account needed."
          ctaText="Explore All Free Tools"
          ctaHref="/"
        />
      </ToolLayout>
    </>
  );
}
