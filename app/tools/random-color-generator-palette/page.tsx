import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import RandomColorClient from './randomcolorclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Random Color Generator - Get Random Colors',
  description: 'Free random color generator. Generate hex colors, RGB codes, and color palettes instantly. Perfect for designers.',
  keywords: 'random color, color generator, hex color, color palette generator, random RGB',
  openGraph: {
    title: 'Random Color Generator',
    description: 'Generate random colors for design and coding',
    type: 'website',
    url: 'https://quicktoolify.com/tools/random-color-generator-palette',
  },
}

const faqs = [
  {
    question: 'What formats are supported?',
    answer: 'HEX (#ffffff), RGB (255,255,255), and HSL formats.',
  },
  {
    question: 'Can I generate color palettes?',
    answer: 'Yes! Generate multiple random colors at once for complete palettes.',
  },
]

export default function RandomColorPage() {
  return (
    <ToolLayout>
      <ToolHeader
        title="Random Color Generator"
        subtitle="Generate unlimited random colors"
        description="Free color generator. Get random colors in HEX, RGB, and HSL formats. Perfect for designers and developers."
        category="Color Tools"
        categorySlug="color-tools"
        slug="random-color-generator-palette"
        iconBg="#dbeafe"
        iconColor="#ec4899"
      />
      <SimpleAdSlots position="top" />
      <RandomColorClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  )
}
