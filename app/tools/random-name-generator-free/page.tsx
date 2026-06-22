import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import RandomNameGeneratorClient from './randomnamegeneratorclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Random Name Generator - Generate Names Instantly',
  description: 'Free random name generator. Create realistic names for characters, businesses, games, and projects. Multiple name types available.',
  keywords: 'random name generator, name generator, random character names, business name generator, fake name generator',
  openGraph: {
    title: 'Random Name Generator',
    description: 'Generate random names for any purpose',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/random-name-generator-free',
  },
}

const faqs = [
  {
    question: 'Can I generate names from specific countries?',
    answer: 'Yes! Choose from American, European, Asian, Arabic, Hispanic, and Japanese names.',
  },
  {
    question: 'Is this good for character development?',
    answer: 'Perfect! Great for writers, game developers, and anyone creating fictional characters.',
  },
  {
    question: 'Can I generate business names too?',
    answer: 'Yes, select "Business Name" option for company name ideas.',
  },
]

export default function RandomNameGeneratorPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Random Name Generator"
        subtitle="Generate realistic names instantly"
        description="Create random names for characters, businesses, projects, and gaming. Multiple name types and origins available."
        category="Random Tools"
        categorySlug="random-tools"
        slug="random-name-generator-free"
        iconBg="#e9d5ff"
        iconColor="#a855f7"
      />
      <SimpleAdSlots position="top" />
      <RandomNameGeneratorClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
