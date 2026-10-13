import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import Mp4ToGifClient from './Mp4ToGifClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/mp4-to-gif`

export const metadata: Metadata = {
  title: 'MP4 to GIF Converter   -   Convert Video to Animated GIF... | QuickToolify',
  description:
    'Convert MP4 videos to animated GIF online free. High-quality GIF creation from any video. No upload, browser-based, instant results. Perfect for social...',
  keywords: 'mp4 to gif, video to gif, convert video to gif, animated gif maker, gif converter',
  openGraph: {
    title: 'MP4 to GIF Converter   -   Convert Video to GIF Online Free',
    description: 'Create animated GIFs from MP4 videos instantly. No uploads, no signup, high-quality output.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [{ url: 'https://www.quicktoolify.com/api/og?title=MP4%20to%20GIF%20Converter&category=Video%20Tools&color=%23ef4444&emoji=%F0%9F%8E%AC', width: 1200, height: 630, alt: 'MP4 to GIF Converter â€” Free Online Tool at QuickToolify' }],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'MP4 to GIF Converter',
  description: 'Free online video to GIF converter. Convert MP4, WEBM or MOV videos to animated GIF format instantly.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}


const _faqSchema_mp4_to_gif = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the MP4 to GIF Converter?", acceptedAnswer: { '@type': 'Answer', text: "The MP4 to GIF Converter is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the MP4 to GIF Converter free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The MP4 to GIF Converter is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the MP4 to GIF Converter?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the MP4 to GIF Converter?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the MP4 to GIF Converter on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The MP4 to GIF Converter is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the MP4 to GIF Converter add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the MP4 to GIF Converter is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_mp4_to_gif = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use MP4 to GIF Converter Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the MP4 to GIF Converter. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/mp4-to-gif' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the MP4 to GIF Converter requires.", url: 'https://www.quicktoolify.com/tools/mp4-to-gif' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/mp4-to-gif' }
  ],
};

const _breadcrumbSchema_mp4_to_gif = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Video Tools", item: 'https://www.quicktoolify.com/category/video-tools' },
    { '@type': 'ListItem', position: 3, name: "MP4 to GIF Converter", item: 'https://www.quicktoolify.com/tools/mp4-to-gif' },
  ],
};

export default function Mp4ToGifPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug="video-tools">
        <ToolHeader
          title="MP4 to GIF Converter"
          subtitle="Convert Videos to Animated GIF   â€“   Free & Instant"
          description="Turn any video (MP4, WEBM, MOV) into a high-quality animated GIF. Perfect for social media, messaging, and web sharing."
          rating={4.8}
          reviews="2.1K+ Reviews"
          category="Video Tools"
          categorySlug="video-tools"
          slug="mp4-to-gif"
          iconBg="#fce7f3"
          iconColor="#ec4899"
        />

        <SimpleAdSlots position="top" />

        <Mp4ToGifClient />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">MP4</span><span className="j2p-stat-lbl">â†’ GIF</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Custom</span><span className="j2p-stat-lbl">FPS</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Size</span><span className="j2p-stat-lbl">Control</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About mp4-to-gif">
          <div className="j2p-seo-content">
            <h2 id="about">MP4 to GIF Converter â€” Convert Video to GIF Free Online</h2>
            <p>Convert MP4 and video files to animated GIF. Set frame rate, size and loop settings. Create GIFs for social media, presentations and memes.</p>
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

        <HowItWorks />

        <HowItWorks
          title="Convert MP4 to GIF in 3 Steps"
          subtitle="Create animated GIFs from any video"
          steps={[
            { number: '1', title: 'Upload Video', description: 'Choose an MP4, WEBM or MOV file from your device.' },
            { number: '2', title: 'Adjust GIF Settings', description: 'Set frame rate and quality for your animated GIF.' },
            { number: '3', title: 'Download GIF', description: 'Your GIF is ready instantly   â€“   share on social media or web.' },
          ]}
        />

        <SimpleAdSlots position="middle" />


        <WhyChoose title="Why QuickToolify MP4 to GIF Converter is #1" />
        <RelatedTools title="More Video Tools" tools={[{ name: 'Video to MP3', description: 'Extract MP3 audio from video', slug: 'video-to-mp3' }, { name: 'YouTube Downloader', description: 'Download videos from YouTube', slug: 'youtube-downloader' }]} />
        <FAQ title="MP4 to GIF Converter FAQ" subtitle="Common questions about video to GIF conversion" faqs={[
          { question: 'How do I convert an MP4 to GIF?', answer: 'Upload your MP4 file, adjust FPS and quality settings, then click Convert. Your GIF downloads instantly.' },
          { question: 'What FPS should I use for smooth animation?', answer: 'Use 10-15 FPS for smooth playback. Higher FPS creates larger files but smoother animation.' },
          { question: 'Why is my GIF file large?', answer: 'GIF quality and FPS affect file size. Lower quality or FPS settings create smaller files.' },
        ]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner />
      </ToolLayout>
    </>
  )
}
