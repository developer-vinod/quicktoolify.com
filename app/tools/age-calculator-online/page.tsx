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

export default function AgeCalculatorPage() {
  return (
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
  )
}
