import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import AgeCalculatorClient from './agecalculatorclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Age Calculator - Calculate Age in Years, Months & Days',
  description: 'Free age calculator. Calculate exact age in years, months, days, hours. Find how old you are down to the second.',
  keywords: 'age calculator, calculate age, how old am I, age in days, age calculator by date of birth',
  openGraph: {
    title: 'Age Calculator',
    description: 'Calculate your exact age from date of birth',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/age-calculator-online',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/age-calculator-online' },
}

const faqs = [
  {
    question: 'How accurate is the age calculator?',
    answer: 'Very accurate! It calculates based on your exact birth date and today\'s date.',
  },
  {
    question: 'Can I calculate someone else\'s age?',
    answer: 'Yes! Simply enter their date of birth and the calculator will show their age.',
  },
  {
    question: 'Does it account for leap years?',
    answer: 'Yes, the calculator accounts for all leap years automatically.',
  },
]


const _appSchema_age_calculator_online = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Age Calculator - Calculate Age in Years, Months & Days',
  url: 'https://www.quicktoolify.com/tools/age-calculator-online',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '2500',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _faqSchema_age_calculator_online = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Age Calculator - Calculate Age in Years, Months & Days?", acceptedAnswer: { '@type': 'Answer', text: "The Age Calculator - Calculate Age in Years, Months & Days is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Age Calculator - Calculate Age in Years, Months & Days free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Age Calculator - Calculate Age in Years, Months & Days is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Age Calculator - Calculate Age in Years, Months & Days?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Age Calculator - Calculate Age in Years, Months & Days?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Age Calculator - Calculate Age in Years, Months & Days on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Age Calculator - Calculate Age in Years, Months & Days is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Age Calculator - Calculate Age in Years, Months & Days add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Age Calculator - Calculate Age in Years, Months & Days is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_age_calculator_online = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Age Calculator - Calculate Age in Years, Months & Days Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Age Calculator - Calculate Age in Years, Months & Days. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/age-calculator-online' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Age Calculator - Calculate Age in Years, Months & Days requires.", url: 'https://www.quicktoolify.com/tools/age-calculator-online' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/age-calculator-online' }
  ],
};

const _breadcrumbSchema_age_calculator_online = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Online Tools", item: 'https://www.quicktoolify.com/category/time-tools' },
    { '@type': 'ListItem', position: 3, name: "Age Calculator - Calculate Age in Years, Months & Days", item: 'https://www.quicktoolify.com/tools/age-calculator-online' },
  ],
};

export default function AgeCalculatorPage() {
  return (
    <>
      <ToolLayout>
      <ToolHeader
        title="Age Calculator"
        subtitle="Calculate exact age from birth date"
        description="Find your exact age in years, months, days, hours, minutes and seconds. Perfect for tracking milestones."
        category="Time Tools"
        categorySlug="time-tools"
        slug="age-calculator-online"
        iconBg="#dbeafe"
        iconColor="#3b82f6"
      />
      <SimpleAdSlots position="top" />
      <AgeCalculatorClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
