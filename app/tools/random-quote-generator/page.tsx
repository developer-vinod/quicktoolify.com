import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import RandomQuoteGeneratorClient from '@/components/RandomQuoteGeneratorClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-quote-generator`

export const metadata: Metadata = {
  title: 'Random Quote Generator — Get Inspirational Quotes Free Online | QuickToolify',
  description: 'Free Random Quote Generator — Get inspiring, motivational and famous quotes instantly. Perfect for daily motivation, social media captions and creative projects. No signup.',
  keywords: 'random quote generator, inspirational quotes random, motivational quote generator, famous quotes online, quote of the day generator',
  alternates: { canonical: TOOL },
  openGraph: { title: 'Random Quote Generator — Inspirational Quotes Free', description: 'Get random inspirational and motivational quotes instantly. Famous authors, thinkers, leaders. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Quote%20Generator&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random Quote Generator — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Random Quote Generator Free | QuickToolify', description: 'Get random inspirational quotes instantly. No signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Random Quote Generator', url: TOOL, applicationCategory: 'UtilityApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '6400', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I get a random motivational quote?', acceptedAnswer: { '@type': 'Answer', text: 'Click "Generate Quote" on QuickToolify Random Quote Generator. Get an instant random quote from famous authors and thinkers.' } },
    { '@type': 'Question', name: 'Are these real quotes from famous people?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — quotes are from renowned philosophers, authors, entrepreneurs and leaders including Steve Jobs, Einstein, Roosevelt, Mandela and more.' } },
    { '@type': 'Question', name: 'Can I use these quotes on social media?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — copy and share quotes on Instagram, Twitter, LinkedIn, Facebook and other platforms. Perfect for caption inspiration.' } },
    { '@type': 'Question', name: 'Is the quote generator free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free forever. No account, no limits. Generate unlimited quotes.' } },
    { '@type': 'Question', name: 'Can I get quotes on a specific topic?', acceptedAnswer: { '@type': 'Answer', text: 'Quotes span inspiration, motivation, success, perseverance, leadership and personal growth. Filter by category if available.' } },
    { '@type': 'Question', name: 'How do I copy a quote?', acceptedAnswer: { '@type': 'Answer', text: 'Click the Copy button next to any quote to copy it to your clipboard instantly.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Get a Random Inspirational Quote', totalTime: 'PT10S', step: [{ '@type': 'HowToStep', position: 1, name: 'Click Generate', text: 'Press the Generate Quote button to get a random inspirational quote.' }, { '@type': 'HowToStep', position: 2, name: 'Read Your Quote', text: 'Read the quote and see the author attribution.' }, { '@type': 'HowToStep', position: 3, name: 'Copy or Share', text: 'Copy the quote to clipboard or share directly to social media.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` }, { '@type': 'ListItem', position: 3, name: 'Random Quote Generator', item: TOOL }] },
}

export default function RandomQuoteGeneratorPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader title="Random Quote Generator" subtitle="Get Inspirational Quotes Instantly — Free Online" description="Generate random motivational and inspirational quotes from famous authors, thinkers and leaders. Perfect for social media, daily motivation and creative projects. Free, no signup." rating={4.7} reviews="6.4K+ Reviews" category="Random Tools" categorySlug="random-tools" slug="random-quote-generator" iconBg="#fce7f3" iconColor="#db2777" />
        <SimpleAdSlots position="top" />
        <RandomQuoteGeneratorClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">500+</span><span className="j2p-stat-lbl">Famous Quotes</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Authors</span><span className="j2p-stat-lbl">World Leaders & Thinkers</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Copy</span><span className="j2p-stat-lbl">One Click Share</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Random Quote Generator">
          <div className="j2p-seo-content">
            <h2 id="about">Random Quote Generator — Get Inspirational Quotes Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free random quote generator</strong> serves inspiring, motivational
              and thought-provoking quotes from world-renowned thinkers, leaders and creators.
              Each click delivers a fresh quote with full author attribution — ready to copy and
              share. Quotes span <strong>motivation, success, perseverance, wisdom and leadership</strong>
              from names like Einstein, Steve Jobs, Maya Angelou, Nelson Mandela and more.
            </p>
            <h3 id="usecases">How People Use Random Quotes</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📱', title: 'Social Media', description: 'Share daily inspirational quotes on Instagram, LinkedIn and Twitter for consistent engagement.' },
                { icon: '📧', title: 'Email Signatures', description: 'Add a rotating inspirational quote to your professional email signature.' },
                { icon: '🎓', title: 'Presentations', description: 'Open or close presentations with a powerful quote that reinforces your message.' },
                { icon: '📓', title: 'Journaling', description: 'Use a random quote as a daily journaling prompt for reflection and growth.' },
                { icon: '🏫', title: 'Classrooms', description: 'Teachers use quotes to spark discussion and inspire students at the start of class.' },
                { icon: '🧘', title: 'Daily Motivation', description: 'Read one random quote each morning to set a positive, focused mindset for the day.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Get Random Quotes in 3 Steps" subtitle="Instant — hundreds of famous quotes" steps={[{ number: '1', title: 'Click Generate', description: 'Press Generate Quote to instantly get a random inspirational quote.' }, { number: '2', title: 'Read the Quote', description: 'Read your quote with author attribution. Click again for a different one.' }, { number: '3', title: 'Copy or Share', description: 'Copy to clipboard or share directly to Instagram, Twitter, LinkedIn.' }]} />
        <WhyChoose title="Why Use QuickToolify Quote Generator?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Random Tools" tools={[{ name: 'Random Name Generator', description: 'Generate random names for any purpose', slug: 'random-name-generator-free' }, { name: 'Random Number Generator', description: 'Generate random numbers with ranges', slug: 'random-number-generator' }, { name: 'Random Emoji Picker', description: 'Pick random emojis instantly', slug: 'random-emoji-picker' }, { name: 'Lorem Ipsum Generator', description: 'Generate placeholder text', slug: 'lorem-ipsum-generator' }, { name: 'Coin Flip', description: 'Flip a virtual coin online', slug: 'coin-flip' }, { name: 'Random Team Generator', description: 'Randomly split into teams', slug: 'random-team-generator' }]} />
        <FAQ title="Random Quote Generator — Frequently Asked Questions" faqs={[{ question: 'How do I get a random motivational quote?', answer: 'Click Generate Quote. Get an instant random quote from famous authors and leaders.' }, { question: 'Are these real quotes from famous people?', answer: 'Yes — from renowned philosophers, authors and leaders: Einstein, Jobs, Roosevelt, Mandela and more.' }, { question: 'Can I use these quotes on social media?', answer: 'Yes — copy and share on Instagram, Twitter, LinkedIn. Perfect for caption inspiration.' }, { question: 'Is it free?', answer: '100% free. No account, no limits, unlimited quotes.' }, { question: 'How do I copy a quote?', answer: 'Click the Copy button to copy any quote to your clipboard instantly.' }, { question: 'Can I get quotes on a specific topic?', answer: 'Quotes cover inspiration, motivation, success, leadership and personal growth.' }]} />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Random tools, text tools, image tools and more — 100% free, no account required." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
