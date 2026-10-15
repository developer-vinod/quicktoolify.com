import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import VideoToMp3Client from './VideoToMp3Client'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import RelatedBlogPosts from '@/components/RelatedBlogPosts'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import Link from 'next/link'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/video-to-mp3`

export const metadata: Metadata = {
  title: 'Video to MP3 Converter â€” Extract Audio from Video Online Free | QuickToolify',
  description:
    'Extract MP3 audio from MP4, MOV or WEBM videos online free. High quality MP3 output, no signup, no upload required. Convert video to MP3 in your browser in seconds.',
  openGraph: {
    title: 'Video to MP3 Converter â€” Extract Audio from Video Online Free',
    description: 'Convert MP4 to MP3, MOV to MP3 or WEBM to MP3 quickly in your browser. No uploads, private and fast.',
    url: TOOL,
    siteName: 'QuickToolify',
    type: 'website',
    locale: 'en_US',
    images: [
      { url: 'https://www.quicktoolify.com/api/og?title=Video%20to%20MP3%20Converter%20%C3%A2%E2%82%AC%E2%80%9D%20Extract%20Audio%20from%20Video%20Online%20Free&category=Audio+Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5', width: 1200, height: 630, alt: 'Video to MP3 Converter â€” Extract Audio from Video Online Free ï¿½ Free Online Tool at QuickToolify' },
    ],
  },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true },
}

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Video to MP3 Converter',
  description: 'Extract MP3 audio from video files (MP4, MOV, WEBM) online for free. Browser-based conversion, no upload.',
  url: TOOL,
  applicationCategory: 'MultimediaApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}


const _faqSchema_video_to_mp3 = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: "What is the Video to MP3 Converter â€” Extract Audio from Video Online Free?", acceptedAnswer: { '@type': 'Answer', text: "The Video to MP3 Converter â€” Extract Audio from Video Online Free is a free online tool at QuickToolify. Use it instantly â€” no signup, no watermark, no limits. Works in your browser on any device." } },
    { '@type': 'Question', name: "Is the Video to MP3 Converter â€” Extract Audio from Video Online Free free to use?", acceptedAnswer: { '@type': 'Answer', text: "Yes, 100% free forever. No hidden charges, no premium plans, no credit card required. The Video to MP3 Converter â€” Extract Audio from Video Online Free is free for everyone." } },
    { '@type': 'Question', name: "Do I need to create an account to use the Video to MP3 Converter â€” Extract Audio from Video Online Free?", acceptedAnswer: { '@type': 'Answer', text: "No account needed. Just open the tool and use it immediately. No signup, no login, no registration required." } },
    { '@type': 'Question', name: "Is my data safe when using the Video to MP3 Converter â€” Extract Audio from Video Online Free?", acceptedAnswer: { '@type': 'Answer', text: "Yes. All processing happens in your browser. Your files and data are never uploaded to our servers â€” 100% private and secure." } },
    { '@type': 'Question', name: "Can I use the Video to MP3 Converter â€” Extract Audio from Video Online Free on mobile?", acceptedAnswer: { '@type': 'Answer', text: "Yes! The Video to MP3 Converter â€” Extract Audio from Video Online Free is fully responsive and works on all devices â€” iPhone, Android, tablet, laptop, and desktop." } },
    { '@type': 'Question', name: "Does the Video to MP3 Converter â€” Extract Audio from Video Online Free add a watermark?", acceptedAnswer: { '@type': 'Answer', text: "Never. All output from the Video to MP3 Converter â€” Extract Audio from Video Online Free is completely watermark-free. Your results are clean and professional." } }
  ],
};

const _howToSchema_video_to_mp3 = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: "How to Use Video to MP3 Converter â€” Extract Audio from Video Online Free Free Online",
  totalTime: 'PT30S',
  estimatedCost: { '@type': 'MonetaryAmount', currency: 'USD', value: '0' },
  step: [
    { '@type': 'HowToStep', position: 1, name: "Open the Tool", text: "Visit QuickToolify and open the Video to MP3 Converter â€” Extract Audio from Video Online Free. No signup or installation required.", url: 'https://www.quicktoolify.com/tools/video-to-mp3' },
    { '@type': 'HowToStep', position: 2, name: "Input Your Data", text: "Upload your file or enter your text/URL depending on what the Video to MP3 Converter â€” Extract Audio from Video Online Free requires.", url: 'https://www.quicktoolify.com/tools/video-to-mp3' },
    { '@type': 'HowToStep', position: 3, name: "Get Results", text: "Results are generated instantly. Download or copy your output â€” free, no watermark.", url: 'https://www.quicktoolify.com/tools/video-to-mp3' }
  ],
};

const _breadcrumbSchema_video_to_mp3 = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.quicktoolify.com' },
    { '@type': 'ListItem', position: 2, name: "Audio Tools", item: 'https://www.quicktoolify.com/category/audio-tools' },
    { '@type': 'ListItem', position: 3, name: "Video to MP3 Converter â€” Extract Audio from Video Online Free", item: 'https://www.quicktoolify.com/tools/video-to-mp3' },
  ],
};

export default function VideoToMp3Page() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />

      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="Video to MP3 Converter"
          subtitle="Extract MP3 audio from MP4, MOV or WEBM files â€” Free & Private"
          description="Extract high-quality MP3 audio from your video files directly in the browser. No uploads, no signup, unlimited conversions."
          rating={4.8}
          reviews="5K+ Reviews"
          category="Audio Tools"
          categorySlug="audio-tools"
          slug="video-to-mp3"
          iconBg="#fff7ed"
          iconColor="#d97706"
        />

        <SimpleAdSlots position="top" />

        <VideoToMp3Client />

        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">Extract</span><span className="j2p-stat-lbl">Audio</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV/AAC</span><span className="j2p-stat-lbl">MP3/WAV/AAC</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Convert</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free</span></div>
        </div>

        <SimpleAdSlots position="between" />

        <section className="j2p-seo-section" aria-label="About video-to-mp3">
          <div className="j2p-seo-content">
            <h2 id="about">Video to MP3 Converter â€” Extract Audio from Video Free Online</h2>
            <p>Extract and convert audio from any video file to MP3, WAV or AAC. Browser-based â€” no upload to server. Fast and free.</p>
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

                <HowItWorks
          title="How to Extract MP3 from Video"
          subtitle="3 simple steps â€” upload, extract, download"
          steps={[
            { number: '1', title: 'Upload Video', description: 'Choose an MP4, MOV or WEBM file from your device.' },
            { number: '2', title: 'Extract Audio', description: 'Our browser-based converter extracts a high-quality MP3.' },
            { number: '3', title: 'Download MP3', description: 'Save the MP3 file and use it anywhere â€” podcasts, music, lectures.' },
          ]}
        />

        <SimpleAdSlots position="middle" />


        <WhyChoose title="Why QuickToolify Video to MP3 Converter is #1" />
        <RelatedTools title="More Conversion Tools" tools={[{ name: 'MP4 to GIF', description: 'Convert videos to animated GIFs', slug: 'mp4-to-gif' }, { name: 'YouTube Downloader', description: 'Download videos from YouTube', slug: 'youtube-downloader' }]} />
        <FAQ title="Video to MP3 Converter FAQ" subtitle="Common questions about audio extraction" faqs={[
          { question: 'How do I extract MP3 from a video?', answer: 'Upload your video file (MP4/MOV/WEBM), select bitrate, and click Convert. Your MP3 downloads instantly.' },
          { question: 'What bitrate should I use?', answer: 'Use 192 kbps for high quality. 128 kbps is standard, 256 kbps is for maximum quality.' },
          { question: 'What video formats are supported?', answer: 'We support MP4, MOV, WEBM and most common video formats up to 200MB.' },
        ]} />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />
        <RelatedBlogPosts toolSlug="video-to-mp3" toolCategory="video-tools" />


        <CTABanner />
      </ToolLayout>
    </>
  )
}
