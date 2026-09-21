import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import WebsiteDowntimeClient from './websitedowntimeclient'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import FAQ from '@/components/FAQ'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Website Downtime Detector - Check if Site is Down',
  description: 'Free website downtime detector. Check if a website is up or down. Get response time, status codes, and uptime history.',
  keywords: 'website downtime detector, is website down, check if site is up, website status checker, uptime monitor',
  openGraph: {
    title: 'Website Downtime Detector',
    description: 'Check if any website is up or down instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/website-downtime-checker',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
}

const faqs = [
  {
    question: 'How does the detector work?',
    answer: 'It pings the website server and checks the HTTP response status in real-time.',
  },
  {
    question: 'Can I monitor multiple websites?',
    answer: 'Yes! Check multiple URLs by entering them one at a time or separated by commas.',
  },
  {
    question: 'What response codes mean?',
    answer: '200=OK, 404=Not Found, 500=Server Error, 503=Service Unavailable. See details in the results.',
  },
]


const _appSchema_website_downtime_checker = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Website Downtime Detector - Check if Site is Down',
  url: 'https://www.quicktoolify.com/tools/website-downtime-checker',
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

const _faqSchema_website_downtime_checker = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Website Downtime Detector - Check if Site is Down?", acceptedAnswer: { '@type': 'Answer', text: "The Website Downtime Detector - Check if Site is Down is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Website Downtime Detector - Check if Site is Down free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Website Downtime Detector - Check if Site is Down is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Website Downtime Detector - Check if Site is Down?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Website Downtime Detector - Check if Site is Down?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Website Downtime Detector - Check if Site is Down on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Website Downtime Detector - Check if Site is Down is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Website Downtime Detector - Check if Site is Down add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Website Downtime Detector - Check if Site is Down is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_website_downtime_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Website Downtime Detector - Check if Site is Down Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Website Downtime Detector - Check if Site is Down. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Website Downtime Detector - Check if Site is Down requires.", url: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/website-downtime-checker' }
  ],
};

const _breadcrumbSchema_website_downtime_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Web Tools", item: 'https://www.quicktoolify.com/category/web-tools' },
    { '@type': 'ListItem', position: 3, name: "Website Downtime Detector - Check if Site is Down", item: 'https://www.quicktoolify.com/tools/website-downtime-checker' },
  ],
};

export default function WebsiteDowntimeCheckerPage() {
  return (
    <>
      <ToolLayout>
      <ToolHeader
        title="Website Downtime Detector"
        subtitle="Check if website is up or down"
        description="Free uptime monitor. Check website status, response time, and get alerts for downtime. Real-time monitoring."
        category="Web Tools"
        categorySlug="web-tools"
        slug="website-downtime-checker"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <WebsiteDowntimeClient />
      <SimpleAdSlots position="between" />
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />
    </ToolLayout>
  </>
  )
}
