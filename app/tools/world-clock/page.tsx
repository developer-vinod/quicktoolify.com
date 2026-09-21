import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import WorldClockClient from '@/components/WorldClockClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/world-clock`

export const metadata: Metadata = {
  title: 'World Clock — Current Time in All Timezones Worldwide | QuickToolify',
  description: 'Free World Clock — Check current time in any city or timezone worldwide. Real-time updates. Perfect for scheduling international meetings. No signup, 100% free.',
  keywords: 'world clock, current time worldwide, time in different cities, international time zones, online world clock, check time in any country',
  alternates: { canonical: TOOL },
  openGraph: { title: 'World Clock — Current Time Worldwide', description: 'Check current time in any city or timezone. Real-time updates. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=World%20Clock&category=Date%20%26%20Time&color=%23f97316&emoji=%F0%9F%95%90', width: 1200, height: 630, alt: 'World Clock — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'World Clock Online Free | QuickToolify', description: 'Current time in any city worldwide. Real-time. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'World Clock', url: TOOL, applicationCategory: 'UtilityApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', ratingCount: '8900', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'What is the current time in New York?', acceptedAnswer: { '@type': 'Answer', text: 'Use QuickToolify World Clock to see the current time in New York (EST/EDT). Times update in real-time every second.' } },
    { '@type': 'Question', name: 'How do I find the time in any country?', acceptedAnswer: { '@type': 'Answer', text: 'Open QuickToolify World Clock and browse or search for your city or timezone. All major cities and timezones are included.' } },
    { '@type': 'Question', name: 'Is the world clock accurate?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — uses your device clock adjusted for each timezone. Updates every second in real-time.' } },
    { '@type': 'Question', name: 'Does the world clock handle daylight saving time?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — browser-based timezone handling automatically adjusts for DST in relevant regions.' } },
    { '@type': 'Question', name: 'Can I use the world clock for scheduling meetings?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — compare time across multiple cities simultaneously to find the best meeting time for international teams.' } },
    { '@type': 'Question', name: 'How many timezones are supported?', acceptedAnswer: { '@type': 'Answer', text: 'All major world timezones are included — UTC, EST, CST, PST, GMT, CET, IST, JST, AEST and more.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Check Time in Any Timezone', totalTime: 'PT10S', step: [{ '@type': 'HowToStep', position: 1, name: 'Open World Clock', text: 'Go to QuickToolify World Clock — all major timezones load instantly.' }, { '@type': 'HowToStep', position: 2, name: 'Find Your City', text: 'Scroll or search for your target city or timezone.' }, { '@type': 'HowToStep', position: 3, name: 'Compare Times', text: 'Compare times across multiple cities simultaneously for international scheduling.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Date & Time Tools', item: `${SITE}/category/date-time-tools` }, { '@type': 'ListItem', position: 3, name: 'World Clock', item: TOOL }] },
}

export default function WorldClockPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="date-time-tools">
        <ToolHeader title="World Clock" subtitle="Current Time in Any Timezone Worldwide" description="Check current time in any city or country. Real-time updates every second. Perfect for global teams and international scheduling. Free, no signup." rating={4.8} reviews="8.9K+ Reviews" category="Date & Time Tools" categorySlug="date-time-tools" slug="world-clock" iconBg="#fee2e2" iconColor="#ef4444" />
        <SimpleAdSlots position="top" />
        <WorldClockClient />
        <SimpleAdSlots position="between" />
        <HowItWorks title="How to Check World Time in 3 Steps" subtitle="Instant — real-time worldwide" steps={[{ number: '1', title: 'Open World Clock', description: 'All major timezones load instantly — no setup needed.' }, { number: '2', title: 'Find Your City', description: 'Browse or search for your target city, country, or timezone.' }, { number: '3', title: 'Compare & Schedule', description: 'See multiple times simultaneously. Perfect for international meeting scheduling.' }]} />
        <WhyChoose title="Why Use QuickToolify World Clock?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Date & Time Tools" tools={[{ name: 'Timezone Converter', description: 'Convert time between time zones', slug: 'timezone-converter' }, { name: 'Meeting Timezone Finder', description: 'Find best meeting time worldwide', slug: 'meeting-timezone-finder' }, { name: 'Date Calculator', description: 'Calculate days between dates', slug: 'date-calculator' }, { name: 'Countdown Timer', description: 'Count down to any event', slug: 'countdown-timer' }, { name: 'Unix Timestamp Converter', description: 'Convert Unix timestamp to date', slug: 'unix-timestamp-converter' }, { name: 'Age Calculator', description: 'Calculate exact age from birthdate', slug: 'age-calculator' }]} />
        <FAQ title="World Clock — Frequently Asked Questions" faqs={[{ question: 'What is the current time in New York / London / Tokyo?', answer: 'Use QuickToolify World Clock — times for all major cities update in real-time every second.' }, { question: 'Is the world clock accurate?', answer: 'Yes — uses your device clock adjusted per timezone. Real-time second-by-second updates.' }, { question: 'Does it handle daylight saving time?', answer: 'Yes — browser timezone handling auto-adjusts for DST in all relevant regions.' }, { question: 'Can I use it for scheduling meetings?', answer: 'Yes — compare times across cities simultaneously to find the best slot for your global team.' }, { question: 'How many timezones are included?', answer: 'All major timezones — UTC, EST, CST, PST, GMT, CET, IST, JST, AEST and more.' }, { question: 'Is it free?', answer: '100% free forever. No signup, no limits, no ads blocking the clock.' }]} />
        <SimpleAdSlots position="between" />
        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Date tools, calculators, image tools, PDF tools and more — 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
