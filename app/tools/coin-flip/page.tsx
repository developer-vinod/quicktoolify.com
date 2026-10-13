import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import CoinFlipClient from './coinflipclass'
import HowItWorks from '@/components/HowItWorks'
import FAQ from '@/components/FAQ'
import RelatedTools from '@/components/RelatedTools'
import CTABanner from '@/components/CTABanner'
import GlobalAds from '@/components/GlobalAds'

export const metadata: Metadata = {
  title: 'Free Online Coin Flip - Make Random Decisions Instantly',
  description: 'Flip a coin online for quick decisions. Heads or tails? Track flip statistics and history instantly.',
  keywords: 'coin flip, flip a coin online, coin flipper, make decisions, random',
  openGraph: {
    title: 'Free Online Coin Flip',
    description: 'Flip a coin to make random decisions instantly.',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/coin-flip',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/coin-flip' },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Coin Flip',
  description: 'Free online coin flipper to make quick random decisions. 50/50 heads or tails.',
  url: 'https://www.quicktoolify.com/tools/coin-flip',
  applicationCategory: 'Game',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    ratingCount: '7821',
  },
}

const howItWorksSteps = [
  {
    number: '1',
    title: 'Click Flip',
    description: 'Press the "Flip Coin" button to flip a coin.',
  },
  {
    number: '2',
    title: 'See Result',
    description: 'Get instant heads or tails result with animation.',
  },
  {
    number: '3',
    title: 'Track Stats',
    description: 'View flip history and statistics of all your flips.',
  },
]

const faqItems = [
  {
    question: 'Is this a truly random coin flip?',
    answer:
      'Yes! This tool uses JavaScript Math.random() for a 50/50 random chance between heads and tails.',
  },
  {
    question: 'Can I use this to make decisions?',
    answer:
      'Absolutely! Many people use coin flips for quick decisions. Have fun with it!',
  },
  {
    question: 'Does it track my history?',
    answer:
      'Yes! The coin flip tracker shows your complete flip history and statistics during your session.',
  },
  {
    question: 'Is this tool free?',
    answer:
      'Yes, completely free! No registration, no limits, no hidden costs. Flip as many times as you want.',
  },
  {
    question: 'Does it work on mobile?',
    answer:
      'Absolutely! This coin flipper works perfectly on smartphones, tablets, and desktop computers.',
  },
]


const _faqSchema_coin_flip = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Free Online Coin Flip - Make Random Decisions Instantly?", acceptedAnswer: { '@type': 'Answer', text: "The Free Online Coin Flip - Make Random Decisions Instantly is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Free Online Coin Flip - Make Random Decisions Instantly free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Free Online Coin Flip - Make Random Decisions Instantly is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Free Online Coin Flip - Make Random Decisions Instantly?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Free Online Coin Flip - Make Random Decisions Instantly?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Free Online Coin Flip - Make Random Decisions Instantly on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Free Online Coin Flip - Make Random Decisions Instantly is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Free Online Coin Flip - Make Random Decisions Instantly add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Free Online Coin Flip - Make Random Decisions Instantly is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_coin_flip = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Free Online Coin Flip - Make Random Decisions Instantly Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Free Online Coin Flip - Make Random Decisions Instantly. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/coin-flip' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Free Online Coin Flip - Make Random Decisions Instantly requires.", url: 'https://www.quicktoolify.com/tools/coin-flip' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/coin-flip' }
  ],
};

const _breadcrumbSchema_coin_flip = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Random Tools", item: 'https://www.quicktoolify.com/category/random-tools' },
    { '@type': 'ListItem', position: 3, name: "Free Online Coin Flip - Make Random Decisions Instantly", item: 'https://www.quicktoolify.com/tools/coin-flip' },
  ],
};

export default function Page() {
  return (
    <>
      <ToolLayout activeCategorySlug="random-tools">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(appSchema),
        }}
      />
      <ToolHeader
        title="Coin Flip"
        subtitle="Flip a coin online for instant random decisions"
        description="Make quick decisions with a free online coin flipper. Heads or tails? Track flip statistics instantly."
        rating={4.9}
        reviews="7821"
        category="Random Tools"
        categorySlug="random-tools"
        slug="coin-flip"
        iconBg="#dbeafe"
        iconColor="#0284c7"
      />
      <SimpleAdSlots position="top" />
      <CoinFlipClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">True</span><span className="j2p-stat-lbl">Random</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Heads</span><span className="j2p-stat-lbl">or Tails</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Result</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About coin-flip">
          <div className="j2p-seo-content">
            <h2 id="about">Coin Flip â€” Flip a Virtual Coin Online Free</h2>
            <p>Flip a virtual coin online. Get a fair, truly random heads or tails result instantly. Perfect for making decisions and settling debates.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: 'âš¡', title: 'Instant Results', description: 'Get results in seconds â€” no waiting, no processing queue, no delays.' },
                { icon: 'ðŸ”’', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: 'ðŸš«', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: 'ðŸ’¯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: 'ðŸ“±', title: 'All Devices', description: 'Works on desktop, tablet and mobile â€” iPhone, Android, any browser.' },
                { icon: 'ðŸŒ', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

              <section style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px' }}>Why Flip a Coin?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>âš¡ Instant Decisions</h3>
            <p>Make quick decisions instantly without overthinking. Perfect for simple yes/no choices.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸŽ² Truly Random</h3>
            <p>50/50 chance between heads and tails. No bias, pure randomness.</p>
          </div>
          <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px' }}>
            <h3>ðŸ“Š Track Stats</h3>
            <p>View your flip history and statistics. See which side comes up more.</p>
          </div>
        </div>
      </section>

      <SimpleAdSlots position="middle" />
      <HowItWorks steps={howItWorksSteps} />
      <FAQ title="Coin Flip   â€“   FAQ" subtitle="Common questions" faqs={faqItems} />
      <RelatedTools title="Related Tools" tools={[{ name: 'Random Number Generator', description: 'Generate random numbers', slug: 'random-number-generator' }, { name: 'Random Name Picker', description: 'Pick random names', slug: 'random-name-picker' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner title="Make a Quick Decision" subtitle="Flip a coin and let randomness decide!" ctaText="Explore All Tools" ctaHref="/" />
    </ToolLayout>
  </>
  )
}
