import { Metadata } from 'next';
import LyricFinderClient from './LyricFinderClient';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import FAQ from '@/components/FAQ';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL_URL = `${SITE}/tools/lyric-finder`;

export const metadata: Metadata = {
  title: 'Lyric Finder | Find Song Lyrics Online',
  description: 'Find lyrics for any song instantly. Search by song title and artist. Access millions of song lyrics. Free lyrics finder tool.',
  keywords: 'lyrics finder, song lyrics, find lyrics, lyrics search, music lyrics',
  openGraph: {
    title: 'Lyric Finder',
    description: 'Find lyrics for any song instantly',
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/lyric-finder',
  },
  alternates: { canonical: 'https://www.quicktoolify.com/tools/lyric-finder' },
};
const faqs = [
  {
    question: 'How do I search for lyrics?',
    answer: 'Enter the song title and artist name, then click "Find Lyrics". The tool will search the music database.',
  },
  {
    question: 'Can I search by partial names?',
    answer: 'Yes, you can enter partial song titles or artist names, and the tool will show matching results.',
  },
  {
    question: 'How many songs are in the database?',
    answer: 'The tool has access to millions of songs including popular hits, classics, and indie music.',
  },
  {
    question: 'Can I copy the lyrics?',
    answer: 'Yes, you can copy lyrics to clipboard with one click. You can also download them as a text file.',
  },
  {
    question: 'Are these lyrics copyrighted?',
    answer: 'Yes, lyrics are copyrighted material. They are provided for personal reference and educational purposes.',
  },
];


const _appSchema_lyric_finder = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Lyric Finder',
  url: 'https://www.quicktoolify.com/tools/lyric-finder',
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

const _faqSchema_lyric_finder = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Lyric Finder?", acceptedAnswer: { '@type': 'Answer', text: "The Lyric Finder is a free online tool at QuickToolify. Use it instantly — no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Lyric Finder free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Lyric Finder is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Lyric Finder?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Lyric Finder?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers — 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Lyric Finder on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Lyric Finder is fully responsive and works on all devices — iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Lyric Finder add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Lyric Finder is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_lyric_finder = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Lyric Finder Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Lyric Finder. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/lyric-finder' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Lyric Finder requires.", url: 'https://www.quicktoolify.com/tools/lyric-finder' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output — free, no watermark.", url: 'https://www.quicktoolify.com/tools/lyric-finder' }
  ],
};

const _breadcrumbSchema_lyric_finder = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Lyric Finder", item: 'https://www.quicktoolify.com/tools/lyric-finder' },
  ],
};

export default function LyricFinderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_appSchema_lyric_finder) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema_lyric_finder) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_howToSchema_lyric_finder) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_breadcrumbSchema_lyric_finder) }} />
    <ToolLayout>
      <ToolHeader
        title="Lyric Finder"
        subtitle="Find lyrics for any song instantly"
        description="Find lyrics for any song instantly. Search by song title and artist name. Access millions of lyrics. Perfect for singers and fans."
        category="Audio Tools"
        categorySlug="audio-tools"
        slug="lyric-finder"
        iconBg="#fce7f3"
        iconColor="#ec4899"
      />
        <SimpleAdSlots position="top" />
      <LyricFinderClient />


        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Any</span><span className="j2p-stat-lbl">Song</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Search</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Full</span><span className="j2p-stat-lbl">Lyrics</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About lyric-finder">
          <div className="j2p-seo-content">
            <h2 id="about">Lyric Finder — Find Song Lyrics Free Online</h2>
            <p>Search and find lyrics for any song instantly. Works for English, Hindi and international songs. No signup required.</p>
            <h3 id="usecases">Why Use This Tool?</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '⚡', title: 'Instant Results', description: 'Get results in seconds — no waiting, no processing queue, no delays.' },
                { icon: '🔒', title: '100% Private', description: 'All processing happens in your browser. Files never leave your device.' },
                { icon: '🚫', title: 'No Signup', description: 'Open the tool and use it immediately. No account or registration needed.' },
                { icon: '💯', title: 'Always Free', description: 'Not a trial, not freemium. 100% free forever with no hidden charges.' },
                { icon: '📱', title: 'All Devices', description: 'Works on desktop, tablet and mobile — iPhone, Android, any browser.' },
                { icon: '🌐', title: 'No Install', description: 'Pure browser-based tool. No software download or installation required.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      <section className="tool-features">
        <h2>Features</h2>
        <ul>
          <li>✓ Search millions of songs</li>
          <li>✓ Partial name matching</li>
          <li>✓ Copy to clipboard</li>
          <li>✓ Download as text file</li>
          <li>✓ Multiple music genres</li>
          <li>✓ Instant results</li>
        </ul>
      </section>
      <FAQ faqs={faqs} />
      <SimpleAdSlots position="bottom" />

    </ToolLayout>
    </>

  );
}
