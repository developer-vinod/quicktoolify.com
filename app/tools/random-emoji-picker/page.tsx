import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import RandomEmojiPickerClient from '@/components/RandomEmojiPickerClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/random-emoji-picker`

export const metadata: Metadata = {
  title: 'Random Emoji Picker — Pick Random Emojis Free Online | QuickToolify',
  description: 'Free Random Emoji Picker — Pick random emojis instantly for social media, creative projects and fun. Choose from 100+ emojis. Copy all at once. No signup, 100% free.',
  keywords: 'random emoji picker, random emoji generator, emoji randomizer, pick random emoji, emoji selector online',
  alternates: { canonical: TOOL },
  openGraph: { title: 'Random Emoji Picker — Pick Random Emojis Free', description: 'Pick random emojis instantly for social media, creativity. 100+ emojis. Copy all. Free, no signup.', url: TOOL, siteName: 'QuickToolify', type: 'website', images: [{ url: 'https://www.quicktoolify.com/api/og?title=Random%20Emoji%20Picker&category=Random%20Tools&color=%23a855f7&emoji=%F0%9F%8E%B2', width: 1200, height: 630, alt: 'Random Emoji Picker — Free Online Tool at QuickToolify' }] },
  twitter: { card: 'summary_large_image', title: 'Random Emoji Picker Free | QuickToolify', description: 'Pick random emojis instantly. 100+ emojis, copy all. Free, no signup.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const schemas = {
  app: { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Random Emoji Picker', url: TOOL, applicationCategory: 'UtilityApplication', operatingSystem: 'Web Browser', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '5200', bestRating: '5', worstRating: '1' } },
  faq: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
    { '@type': 'Question', name: 'How do I pick random emojis?', acceptedAnswer: { '@type': 'Answer', text: 'Click "Pick Random Emojis" on QuickToolify. Set the quantity (1–50) and instantly get random emojis. Copy individually or all at once.' } },
    { '@type': 'Question', name: 'What can I use random emojis for?', acceptedAnswer: { '@type': 'Answer', text: 'Social media posts, creative projects, fun presentations, emoji art, decoration, randomizing team icebreakers, and adding personality to text messages.' } },
    { '@type': 'Question', name: 'How many emojis are available?', acceptedAnswer: { '@type': 'Answer', text: '100+ popular emojis from emoticons, animals, food, objects, symbols and activities.' } },
    { '@type': 'Question', name: 'Can I copy all emojis at once?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — click Copy All to copy all generated emojis to your clipboard separated by spaces, ready to paste anywhere.' } },
    { '@type': 'Question', name: 'Is this random emoji picker free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes — 100% free, no account, no limits, unlimited emoji picks.' } },
    { '@type': 'Question', name: 'How many emojis can I generate at once?', acceptedAnswer: { '@type': 'Answer', text: 'Up to 50 random emojis in one batch. Adjust the quantity and click Pick again for new ones.' } },
  ]},
  howTo: { '@context': 'https://schema.org', '@type': 'HowTo', name: 'How to Pick Random Emojis Online', totalTime: 'PT10S', step: [{ '@type': 'HowToStep', position: 1, name: 'Set Quantity', text: 'Choose how many emojis you want (1–50).' }, { '@type': 'HowToStep', position: 2, name: 'Click Pick', text: 'Press Pick Random Emojis to instantly generate random emoji selection.' }, { '@type': 'HowToStep', position: 3, name: 'Copy & Use', text: 'Copy individual emojis or all at once and paste into your social media, message or project.' }] },
  breadcrumb: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE }, { '@type': 'ListItem', position: 2, name: 'Random Tools', item: `${SITE}/category/random-tools` }, { '@type': 'ListItem', position: 3, name: 'Random Emoji Picker', item: TOOL }] },
}

export default function RandomEmojiPickerPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.app) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.faq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.howTo) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.breadcrumb) }} />
      <ToolLayout activeCategorySlug="random-tools">
        <ToolHeader title="Random Emoji Picker" subtitle="Pick Random Emojis Instantly — Free Online" description="Generate random emojis for social media, creative projects and fun. 100+ emojis available. Copy all at once. No signup, 100% free." rating={4.7} reviews="5.2K+ Reviews" category="Random Tools" categorySlug="random-tools" slug="random-emoji-picker" iconBg="#fce7f3" iconColor="#db2777" />
        <SimpleAdSlots position="top" />
        <RandomEmojiPickerClient />

        {/* Stats Bar */}
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">100+</span><span className="j2p-stat-lbl">Emojis Available</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">50 Picks</span><span className="j2p-stat-lbl">Per Batch</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Copy All</span><span className="j2p-stat-lbl">One Click</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free, No Signup</span></div>
        </div>

        <SimpleAdSlots position="between" />

        {/* Rich SEO Content */}
        <section className="j2p-seo-section" aria-label="About Random Emoji Picker">
          <div className="j2p-seo-content">
            <h2 id="about">Random Emoji Picker — Pick Random Emojis Free Online</h2>
            <p>
              QuickToolify&apos;s <strong>free random emoji picker</strong> instantly selects random emojis
              from a library of 100+ popular icons. Choose how many you need (1–50), click Pick,
              and copy individual emojis or all at once. Perfect for <strong>social media captions</strong>,
              <strong> creative writing</strong>, <strong>icebreaker games</strong> and adding personality
              to messages and presentations.
            </p>
            <h3 id="usecases">Creative Ways to Use Random Emojis</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '📱', title: 'Social Media', description: 'Add random emoji flair to Instagram, Twitter and TikTok captions for more engagement.' },
                { icon: '🎮', title: 'Team Games', description: 'Use random emojis for icebreakers, guessing games and Slack/Discord activities.' },
                { icon: '✍️', title: 'Creative Writing', description: 'Use random emojis as writing prompts — tell a story using only the emojis you pick.' },
                { icon: '🎨', title: 'Design Placeholders', description: 'Use emojis as quick icon placeholders in wireframes and mockups.' },
                { icon: '🎲', title: 'Random Decisions', description: 'Assign emojis to options and let the random picker choose for you.' },
                { icon: '🎉', title: 'Celebrations', description: 'Generate random emoji confetti strings for messages and party invitations.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HowItWorks title="How to Pick Random Emojis in 3 Steps" subtitle="Instant — 100+ emojis available" steps={[{ number: '1', title: 'Set Quantity', description: 'Choose how many emojis to generate — anywhere from 1 to 50.' }, { number: '2', title: 'Click Pick', description: 'Press Pick Random Emojis to instantly generate a random emoji selection.' }, { number: '3', title: 'Copy & Use', description: 'Copy individual emojis or all at once and paste into social media, messages or projects.' }]} />
        <WhyChoose title="Why Use QuickToolify Emoji Picker?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Random Tools" tools={[{ name: 'Random Name Generator', description: 'Generate random names', slug: 'random-name-generator-free' }, { name: 'Random Number Generator', description: 'Generate random numbers', slug: 'random-number-generator' }, { name: 'Random Quote Generator', description: 'Get inspirational quotes', slug: 'random-quote-generator' }, { name: 'Random Color Generator', description: 'Generate random HEX colors', slug: 'random-color-generator' }, { name: 'Coin Flip', description: 'Flip a virtual coin', slug: 'coin-flip' }, { name: 'Random Team Generator', description: 'Randomly split into teams', slug: 'random-team-generator' }]} />
        <FAQ title="Random Emoji Picker — Frequently Asked Questions" faqs={[{ question: 'How do I pick random emojis?', answer: 'Set quantity (1–50), click Pick Random Emojis. Copy individually or all at once.' }, { question: 'What can I use random emojis for?', answer: 'Social media posts, creative projects, presentations, emoji art, fun text decoration, icebreakers.' }, { question: 'How many emojis are available?', answer: '100+ popular emojis — emoticons, animals, food, objects, symbols and activities.' }, { question: 'Can I copy all emojis at once?', answer: 'Yes — click Copy All to copy all generated emojis to clipboard, space-separated.' }, { question: 'Is it free?', answer: '100% free. No account, no limits, unlimited emoji picks.' }, { question: 'How many emojis can I generate at once?', answer: 'Up to 50 random emojis per batch. Click again for a new set.' }]} />
        <SimpleAdSlots position="between" />
        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free Online Tools" subtitle="Random tools, text tools, image tools and more — 100% free." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
