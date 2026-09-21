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
  alternates: { canonical: 'https://www.quicktoolify.com/tools/random-name-generator-free' },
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


const _appSchema_random_name_generator_free = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Random Name Generator - Generate Names Instantly',
  url: 'https://www.quicktoolify.com/tools/random-name-generator-free',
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

const _faqSchema_random_name_generator_free = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Random Name Generator - Generate Names Instantly?", acceptedAnswer: { '@type': 'Answer', text: "The Random Name Generator - Generate Names Instantly is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Random Name Generator - Generate Names Instantly free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Random Name Generator - Generate Names Instantly is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Random Name Generator - Generate Names Instantly?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Random Name Generator - Generate Names Instantly?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Random Name Generator - Generate Names Instantly on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Random Name Generator - Generate Names Instantly is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Random Name Generator - Generate Names Instantly add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Random Name Generator - Generate Names Instantly is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_random_name_generator_free = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Random Name Generator - Generate Names Instantly Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Random Name Generator - Generate Names Instantly. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/random-name-generator-free' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Random Name Generator - Generate Names Instantly requires.", url: 'https://www.quicktoolify.com/tools/random-name-generator-free' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/random-name-generator-free' }
  ],
};

const _breadcrumbSchema_random_name_generator_free = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Random Tools", item: 'https://www.quicktoolify.com/category/random-tools' },
    { '@type': 'ListItem', position: 3, name: "Random Name Generator - Generate Names Instantly", item: 'https://www.quicktoolify.com/tools/random-name-generator-free' },
  ],
};

export default function RandomNameGeneratorPage() {
  return (
    <>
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
  </>
  )
}
