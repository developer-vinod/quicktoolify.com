
import { Metadata } from 'next';
import Link from 'next/link';
import YouTubeMonetizationCheckerClient from './YouTubeMonetizationCheckerClient';
import ToolHeader from '../../../components/ToolHeader';
import ToolLayout from '../../../components/ToolLayout';
import RelatedTools from '../../../components/RelatedTools';
import FAQ from '../../../components/FAQ';
import GlobalAds from '@/components/GlobalAds'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export const metadata: Metadata = {
  title: 'YouTube Monetization Checker â€” Verify YouTube Video Monetization (Free)',
  description: 'Check if YouTube videos or channels are monetized. Free tool optimized for users in the US, UK, Canada, Australia, Germany, and France to verify advertiser-friendly guidelines.',
  keywords: [
    'youtube monetization checker',
    'check youtube monetization',
    'youtube monetization eligibility',
    'is this youtube video monetized',
    'youtube partner program checker',
    'youtube monetization status',
    'youtube monetization checker usa',
    'youtube monetization checker uk',
    'youtube monetization checker canada',
    'youtube monetization prÃ¼fer deutsch',
    'vÃ©rificateur monÃ©tisation youtube'
  ],
  openGraph: {
    type: 'website',
    url: 'https://www.quicktoolify.com/tools/youtube-monetization-checker',
    title: 'YouTube Monetization Checker â€” Free for US, UK, CA, AU, DE, FR',
    description: 'Check YouTube video and channel monetization status for free. Optimized for tier-one countries: United States, United Kingdom, Canada, Australia, Germany, France.',
    images: [
      {
        url: 'https://www.quicktoolify.com/api/og?title=YouTube%20Monetization%20Checker&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F',
        width: 1200,
        height: 630,
        alt: 'YouTube Monetization Checker Tool'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YouTube Monetization Checker â€” Free Tool',
    description: 'Check if YouTube videos are monetized for free. Optimized for users in tier-one countries.',
    images: ['https://www.quicktoolify.com/api/og?title=YouTube%20Monetization%20Checker&category=Developer%20Tools&color=%236366f1&emoji=%E2%9A%99%EF%B8%8F']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  alternates: {
    canonical: 'https://www.quicktoolify.com/tools/youtube-monetization-checker',
    languages: {
      'en-US': 'https://www.quicktoolify.com/tools/youtube-monetization-checker',
      'en-GB': 'https://www.quicktoolify.com/en-GB/tools/youtube-monetization-checker',
      'de-DE': 'https://www.quicktoolify.com/de/tools/youtube-monetization-checker',
      'fr-FR': 'https://www.quicktoolify.com/fr/tools/youtube-monetization-checker'
    }
  }
};

const relatedTools = [
  {
    slug: 'youtube-downloader',
    name: 'YouTube Downloader',
    description: 'Download YouTube videos in HD quality',
    iconBg: '#fee2e2',
    iconColor: '#ef4444'
  },
  {
    slug: 'youtube-title-generator',
    name: 'YouTube Title Generator',
    description: 'Generate engaging titles for your YouTube videos',
    iconBg: '#fef3c7',
    iconColor: '#f59e0b'
  },
  {
    slug: 'youtube-thumbnail-downloader',
    name: 'YouTube Thumbnail Downloader',
    description: 'Download YouTube thumbnails in HD quality',
    iconBg: '#dbeafe',
    iconColor: '#3b82f6'
  }
];

const faqItems = [
  {
    question: 'How accurate is this tool?',
    answer: 'This tool checks publicly available information about YouTube videos. Accuracy depends on YouTube\'s public data availability.'
  },
  {
    question: 'Can I check if a channel is monetized?',
    answer: 'Yes! You can paste either a YouTube video URL or a YouTube channel URL to check the monetization status.'
  },
  {
    question: 'What does it mean if a video is not monetized?',
    answer: 'Videos may not be monetized because: the channel isn\'t in YPP, the video violates policies, or the creator has disabled ads.'
  },
  {
    question: 'Is this tool affiliated with YouTube?',
    answer: 'No. This tool is not affiliated, authorized, sponsored, or endorsed by YouTube or Google.'
  },
  {
    question: 'Do I need to create an account?',
    answer: 'No! Our YouTube Monetization Checker is completely free and requires no registration, login, or sign-up.'
  }
];


const _appSchema_youtube_monetization_checker = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'YouTube Monetization Checker â€” Verify YouTube Video Monetization (Free)',
  url: 'https://www.quicktoolify.com/tools/youtube-monetization-checker',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    ratingCount: '12',
    bestRating: '5',
    worstRating: '1',
  },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: 'https://www.quicktoolify.com' },
};

const _howToSchema_youtube_monetization_checker = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use YouTube Monetization Checker â€” Verify YouTube Video Monetization (Free) Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the YouTube Monetization Checker â€” Verify YouTube Video Monetization (Free). No signup or installation required.", url: 'https://www.quicktoolify.com/tools/youtube-monetization-checker' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the YouTube Monetization Checker â€” Verify YouTube Video Monetization (Free) requires.", url: 'https://www.quicktoolify.com/tools/youtube-monetization-checker' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/youtube-monetization-checker' }
  ],
};

const _breadcrumbSchema_youtube_monetization_checker = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Online Tools", item: 'https://www.quicktoolify.com/category/youtube-tools' },
    { '@type': 'ListItem', position: 3, name: "YouTube Monetization Checker â€” Verify YouTube Video Monetization (Free)", item: 'https://www.quicktoolify.com/tools/youtube-monetization-checker' },
  ],
};

export default function YouTubeMonetizationCheckerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'YouTube Monetization Checker',
    description: 'Free online tool to check if YouTube videos or channels are monetized',
    url: 'https://www.quicktoolify.com/tools/youtube-monetization-checker',
    applicationCategory: 'Multimedia',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.7',
      ratingCount: '1248',
      bestRating: '5',
      worstRating: '1'
    }
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <GlobalAds />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <ToolLayout>
        <ToolHeader
          slug="youtube-monetization-checker"
          category="YouTube Tools"
          categorySlug="youtube-tools"
          iconBg="#fef3c7"
          iconColor="#f59e0b"
          title="YouTube Monetization Checker"
          subtitle="Check YouTube Video & Channel Monetization Status Instantly"
          description="Check if a YouTube video or channel is monetized. Free online tool to verify monetization status and advertiser-friendly guidelines."
          rating={4.7}
          reviews="1.2K+ Reviews"
        />
        <SimpleAdSlots position="top" />

        <section className="keyword-highlight-section">
          <div className="container">
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6 mb-8 text-center">
              <p className="text-lg text-yellow-900 mb-2">
                ðŸŽ‰ Check out our new <Link href="/youtube-tools-hub" className="font-bold text-yellow-700 underline hover:text-yellow-800">YouTube Tools Hub</Link> to access all YouTube tools in one place!
              </p>
            </div>
            <h2>Free YouTube Monetization Checker Online</h2>
            <p>
              Check if YouTube videos or channels are monetized. Verify advertiser-friendly content, check ad eligibility, and analyze monetization status.
            </p>
            <div className="keyword-grid">
              <div className="keyword-card">
                <h3>Check Video Monetization</h3>
                <p>Verify if any YouTube video has ads enabled and is monetized.</p>
              </div>
              <div className="keyword-card">
                <h3>Channel Monetization Check</h3>
                <p>Check if a YouTube channel is in the YouTube Partner Program (YPP).</p>
              </div>
              <div className="keyword-card">
                <h3>Advertiser-Friendly Check</h3>
                <p>Check if videos meet YouTube\'s advertiser-friendly guidelines.</p>
              </div>
            </div>
          </div>
        </section>

        <YouTubeMonetizationCheckerClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Channel</span><span className="j2p-stat-lbl">Check</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Subscriber</span><span className="j2p-stat-lbl">Count</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Result</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About youtube-monetization-checker">
          <div className="j2p-seo-content">
            <h2 id="about">YouTube Monetization Checker â€” Check If Channel is Monetized Free</h2>
            <p>Check if any YouTube channel is monetized. View subscriber count, view count and monetization eligibility status instantly.</p>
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

                {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        {/* HOW IT WORKS SECTION */}
        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="how-it-works-section">
          <div className="container">
            <h2 className="section-title">How to Check YouTube Monetization in 3 Steps</h2>

            <div className="steps-grid">
              <div className="step-card">
                <div className="step-number">1</div>
                <div className="step-icon">ðŸ“Ž</div>
                <h3>Copy YouTube URL</h3>
                <p>Copy the URL of the YouTube video or channel you want to check</p>
              </div>

              <div className="step-card">
                <div className="step-number">2</div>
                <div className="step-icon">ðŸ”</div>
                <h3>Paste & Check</h3>
                <p>Paste the YouTube link into our checker and click Check Status</p>
              </div>

              <div className="step-card">
                <div className="step-number">3</div>
                <div className="step-icon">ðŸ“Š</div>
                <h3>View Results</h3>
                <p>Get instant results about monetization status and details</p>
              </div>
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        {/* FEATURES SECTION */}
        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="features-section">
          <div className="container">
            <h2 className="section-title">Why Use Our Monetization Checker?</h2>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">âš¡</div>
                <h3>Instant Results</h3>
                <p>Get monetization status in seconds, no waiting required</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">ðŸ“º</div>
                <h3>Video & Channel</h3>
                <p>Check both individual videos and entire YouTube channels</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">ðŸ“±</div>
                <h3>Mobile Friendly</h3>
                <p>Works perfectly on iPhone, Android, tablets, and all devices</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">ðŸ”’</div>
                <h3>100% Secure</h3>
                <p>HTTPS encrypted. We never store your personal data</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">âœ¨</div>
                <h3>No Sign-up Required</h3>
                <p>Start checking immediately. No registration needed, 100% free</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">ðŸŒ</div>
                <h3>Works Everywhere</h3>
                <p>No app installation needed. Use directly from your browser</p>
              </div>
            </div>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        {/* FAQ SECTION */}
        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="faq-section">
          <div className="container">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <FAQ faqs={faqItems} />
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        {/* RELATED TOOLS */}
        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <RelatedTools title="Related Tools" tools={relatedTools} />

        <style>{`
          .how-it-works-section {
            padding: 60px 0;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          }

          .section-title {
            font-size: 32px;
            text-align: center;
            margin-bottom: 50px;
            color: #1a1a2e;
            font-weight: 700;
          }

          .steps-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 30px;
            margin-bottom: 30px;
          }

          .step-card {
            background: white;
            padding: 30px;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .step-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
          }

          .step-number {
            display: inline-block;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
            color: white;
            border-radius: 50%;
            line-height: 50px;
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 15px;
          }

          .step-icon {
            font-size: 40px;
            margin: 15px 0;
          }

          .step-card h3 {
            font-size: 20px;
            color: #1a1a2e;
            margin: 15px 0;
          }

          .step-card p {
            color: #666;
            font-size: 14px;
            margin: 0;
          }

          .features-section {
            padding: 60px 20px;
            background: white;
          }

          .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 25px;
          }

          .feature-card {
            background: #f8f9fa;
            padding: 30px;
            border-radius: 12px;
            border-left: 4px solid #f59e0b;
            text-align: left;
            transition: all 0.3s ease;
          }

          .feature-card:hover {
            background: #fffbeb;
            transform: translateX(5px);
          }

          .feature-icon {
            font-size: 40px;
            margin-bottom: 15px;
          }

          .feature-card h3 {
            font-size: 18px;
            color: #1a1a2e;
            margin: 0 0 10px 0;
          }

          .feature-card p {
            color: #666;
            font-size: 14px;
            margin: 0;
            line-height: 1.6;
          }

          .keyword-highlight-section {
            padding: 40px 20px;
            background: linear-gradient(180deg, #ffffff 0%, #fffbeb 100%);
            border-top: 1px solid #e2e8f0;
            border-bottom: 1px solid #e2e8f0;
          }

          .keyword-highlight-section h2 {
            font-size: 28px;
            text-align: center;
            margin-bottom: 15px;
            color: #1a1a2e;
          }

          .keyword-highlight-section p {
            max-width: 760px;
            margin: 0 auto 30px auto;
            color: #4b5563;
            text-align: center;
            font-size: 16px;
            line-height: 1.8;
          }

          .keyword-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 20px;
          }

          .keyword-card {
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
          }

          .keyword-card h3 {
            font-size: 18px;
            margin-bottom: 12px;
            color: #111827;
          }

          .keyword-card p {
            color: #4b5563;
            line-height: 1.7;
            font-size: 15px;
            margin: 0;
          }

          @media (max-width: 768px) {
            .section-title {
              font-size: 24px;
              margin-bottom: 30px;
            }

            .steps-grid {
              gap: 20px;
            }
          }
        `}</style>
        <SimpleAdSlots position="bottom" />

      </ToolLayout>
    </>
  );
}
