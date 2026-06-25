import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ResumeBuilderClient from './ResumeBuilderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'


const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/resume-builder`

export const metadata: Metadata = {
  title: 'AI Resume Builder — Free Professional Resume Generator | QuickToolify',
  description: 'Generate a professional resume in minutes with AI. Customize templates, auto-fill sections, and download as PDF. Free resume builder, no signup required.',
  keywords: 'resume builder, resume generator, ai resume, professional resume, free resume maker, resume template, job resume, cv builder, resume writer ai, resume maker',
  openGraph: {
    title: 'AI Resume Builder — Free Professional Resume',
    description: 'Create a professional resume instantly with AI assistance. Download as PDF. No signup, free forever.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Resume Builder — Professional Resumes Free',
    description: 'Generate professional resume instantly with AI. Download PDF, no signup required.',
    images: [`https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'AI Resume Builder',
  url: TOOL,
  description: 'Free AI-powered resume builder. Generate professional resumes with customizable templates. Download as PDF instantly.',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '12450', bestRating: '5', worstRating: '1' },
  featureList: ['AI Content Generation', 'Professional Templates', 'PDF Download', 'No Signup Required', 'Real-time Preview', 'Multiple Formats'],
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I create a resume with this AI resume builder?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Simply enter your professional information (name, email, skills, experiences) and let our AI generate professional resume content. Customize as needed and download as PDF instantly. No signup required.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I download my resume as PDF?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! Your resume is instantly formatted and can be downloaded as a professional PDF file. Multiple formatting options available.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is this resume builder free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '100% free. No hidden charges, no premium features. Generate unlimited resumes with no signup required.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can AI improve my resume content?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes! Our AI analyzes your skills and experience, then generates optimized resume bullet points tailored for job seekers. Professional, ATS-friendly content.',
      },
    },
    {
      '@type': 'Question',
      name: 'What file formats are supported?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Download your resume as PDF (professional printing) or DOCX (editable Word document). Both formats preserve all formatting.',
      },
    },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Create Professional Resume with AI',
  totalTime: 'PT5M',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    {
      '@type': 'HowToStep',
      name: 'Enter Your Information',
      text: 'Fill in your name, email, phone, location, and professional summary. Add your work experience, skills, and education.',
      url: `${TOOL}`,
      position: 1,
    },
    {
      '@type': 'HowToStep',
      name: 'AI Enhancement',
      text: 'Our AI analyzes your input and generates professional bullet points, optimized skills sections, and achievement highlights.',
      url: `${TOOL}`,
      position: 2,
    },
    {
      '@type': 'HowToStep',
      name: 'Customize & Review',
      text: 'Review AI-generated content, make edits as needed, and choose your preferred resume format and template style.',
      url: `${TOOL}`,
      position: 3,
    },
    {
      '@type': 'HowToStep',
      name: 'Download',
      text: 'Download your professional resume as PDF or DOCX. Ready to send to employers or upload to job sites.',
      url: `${TOOL}`,
      position: 4,
    },
  ],
}

export default function ResumeBuilderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <ToolLayout activeCategorySlug="ai-writer-tools">
        <GlobalAds />
        <ToolHeader
          title="AI Resume Builder"
          subtitle="Create Professional Resume in Minutes — AI-Powered, Free, No Signup."
          description="Generate a professional resume with AI. Customize templates, enhance content, and download as PDF instantly."
          rating={4.9}
          reviews="12.4K+ Reviews"
          category="AI Writer Tools"
          categorySlug="ai-writer-tools"
          slug="resume-builder"
          iconBg="#fef3c7"
          iconColor="#d97706"
        />
        <SimpleAdSlots position="top" />
        <ResumeBuilderClient />
        <SimpleAdSlots position="middle" />
        <HowItWorks
          title="How to Build Resume with AI"
          subtitle="Professional resume in 4 simple steps"
          steps={[
            { number: '1', title: 'Enter Your Information', description: 'Add your professional details, work experience, skills, and education.' },
            { number: '2', title: 'AI Enhancement', description: 'AI generates professional bullet points and optimizes your content for job seekers.' },
            { number: '3', title: 'Customize', description: 'Review and edit the AI-generated content. Choose your preferred template style.' },
            { number: '4', title: 'Download', description: 'Download your professional resume as PDF or DOCX instantly. Ready to send!' },
          ]}
        />
        <WhyChoose
          title="Why Choose QuickToolify Resume Builder"
          features={[
            { icon: '🤖', title: 'AI-Powered Content', description: 'Advanced AI generates professional resume content tailored to your experience.' },
            { icon: '⚡', title: 'Instant Generation', description: 'Professional resume ready in minutes, not hours.' },
            { icon: '🎨', title: 'Professional Templates', description: 'Multiple ATS-friendly resume formats. Recruiters love them.' },
            { icon: '💯', title: '100% Free', description: 'No signup, no premium upsell. Completely free resume builder.' },
            { icon: '📱', title: 'Mobile Friendly', description: 'Create resume on desktop, tablet, or mobile. Works everywhere.' },
            { icon: '🔒', title: 'Your Data Protected', description: 'All processing happens in your browser. Your information never uploaded.' },
          ]}
        />
        <SimpleAdSlots position="bottom" />
        <CTABanner
          title="Ready to Land Your Dream Job?"
          subtitle="Build your professional resume now with AI assistance. It's free, fast, and requires no signup."
          ctaText="Create Resume Now"
          ctaHref={TOOL}
        />
        <FAQ
          title="Frequently Asked Questions — AI Resume Builder"
          subtitle="Everything about creating professional resumes with AI"
          faqs={[
            {
              question: 'How do I create a resume?',
              answer: 'Enter your professional information (name, email, skills, experience). Click "Generate Resume" and our AI will enhance your content. Download as PDF or DOCX.',
            },
            {
              question: 'Is this completely free?',
              answer: '100% free. No signup required, no hidden charges, no premium features. Generate unlimited resumes at no cost.',
            },
            {
              question: 'Can I edit the AI-generated resume?',
              answer: 'Yes! All content can be edited before download. Customize formatting, text, and structure exactly as you want.',
            },
            {
              question: 'What file formats can I download?',
              answer: 'Download as professional PDF (best for printing and uploading) or editable DOCX (Microsoft Word format).',
            },
            {
              question: 'Is my information safe?',
              answer: 'Yes. All processing happens in your browser. Your resume information is never uploaded to any server.',
            },
            {
              question: 'Do I need to sign up?',
              answer: 'No signup needed. Use QuickToolify resume builder completely anonymously.',
            },
          ]}
        />
      </ToolLayout>
    </>
  )
}
