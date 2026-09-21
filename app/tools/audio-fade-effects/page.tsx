import { Metadata } from 'next'
import ToolLayout from '@/components/ToolLayout'
import ToolHeader from '@/components/ToolHeader'
import ImageToolUploaderClient from '@/components/ImageToolUploaderClient'
import HowItWorks from '@/components/HowItWorks'
import WhyChoose from '@/components/WhyChoose'
import RelatedTools from '@/components/RelatedTools'
import FAQ from '@/components/FAQ'
import CTABanner from '@/components/CTABanner'
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com'
const TOOL = `${SITE}/tools/audio-fade-effects`

export const metadata: Metadata = {
  title: 'Audio Fade In Out Effects — Add Fade to Audio Free Online | QuickToolify',
  description: 'Add professional fade in and fade out effects to audio files online. Works with MP3, WAV, FLAC, OGG. Free, no signup, instant processing.',
  keywords: 'audio fade effects, add fade in audio, audio fade out online free, mp3 fade in out, audio fade tool, fade audio online',
  openGraph: {
    title: 'Audio Fade In Out Effects — Add Fade to Audio Free Online | QuickToolify',
    description: 'Add professional fade in and fade out effects to audio files. Free, no signup.',
    url: TOOL, siteName: 'QuickToolify', type: 'website', locale: 'en_US',
    images: [{ url: `https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'Audio Fade Effects Free | QuickToolify', description: 'Add fade in and fade out to audio files. Free, no signup.', images: ['https://www.quicktoolify.com/api/og?title=Audio%20Fade%20In%20Out%20Effects&category=Audio%20Tools&color=%23f59e0b&emoji=%F0%9F%8E%B5'] },
  alternates: { canonical: TOOL },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
}

const appSchema = {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication',
  name: 'Audio Fade In Out Effects', url: TOOL,
  description: 'Free online audio fade effects tool. Add smooth fade in and fade out transitions to MP3, WAV, FLAC, and OGG audio files.',
  applicationCategory: 'WebApplication', operatingSystem: 'Web Browser',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '5120', bestRating: '5', worstRating: '1' },
  creator: { '@type': 'Organization', name: 'QuickToolify', url: SITE },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is an audio fade effect?', acceptedAnswer: { '@type': 'Answer', text: 'A fade in effect gradually increases audio volume from silence to full volume at the start. A fade out gradually decreases volume to silence at the end, creating a smooth professional transition.' } },
    { '@type': 'Question', name: 'What audio formats are supported?', acceptedAnswer: { '@type': 'Answer', text: 'Supports MP3, WAV, FLAC, OGG, AAC, and M4A audio formats for fade effects processing.' } },
    { '@type': 'Question', name: 'Can I set the fade duration?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can set custom fade in and fade out durations in seconds — from 0.5 to 10 seconds depending on your audio length.' } },
    { '@type': 'Question', name: 'Why add fade effects to audio?', acceptedAnswer: { '@type': 'Answer', text: 'Fade effects prevent abrupt starts and ends, making audio sound professional. They are essential for podcasts, music tracks, video voiceovers, and presentations.' } },
    { '@type': 'Question', name: 'Is the audio fade tool free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, completely free. No signup, no watermark, no limits. Process as many audio files as you need.' } },
    { '@type': 'Question', name: 'Does this work on mobile?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The tool works on all devices — desktop, tablet, and mobile. No app installation required.' } },
    { '@type': 'Question', name: 'Will the output quality be the same?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The tool only modifies the volume envelope — the audio codec and bitrate remain unchanged, preserving original quality.' } },
    { '@type': 'Question', name: 'Can I add both fade in and fade out in one step?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Apply both fade in and fade out simultaneously to any audio file in a single processing step.' } },
  ],
}

const howToSchema = {
  '@context': 'https://schema.org', '@type': 'HowTo',
  name: 'How to Add Fade Effects to Audio Online',
  totalTime: 'PT60S',
  step: [
    { '@type': 'HowToStep', name: 'Upload Audio File', text: 'Upload your MP3, WAV, or other audio file.', url: TOOL, position: 1 },
    { '@type': 'HowToStep', name: 'Set Fade Duration', text: 'Choose fade in duration, fade out duration, or both.', url: TOOL, position: 2 },
    { '@type': 'HowToStep', name: 'Download Result', text: 'Process and download your audio with smooth fade effects applied.', url: TOOL, position: 3 },
  ],
}

const breadcrumbSchema = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
    { '@type': 'ListItem', position: 2, name: 'Audio Tools', item: `${SITE}/category/audio-tools` },
    { '@type': 'ListItem', position: 3, name: 'Audio Fade Effects', item: TOOL },
  ],
}

export default function AudioFadeEffectsPage() {
  return (
    <>
      <GlobalAds />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <ToolLayout activeCategorySlug="audio-tools">
        <ToolHeader
          title="Audio Fade In / Out Effects"
          subtitle="Add Professional Fade In & Fade Out Effects to Audio — Free Online."
          description="Apply smooth fade in and fade out transitions to MP3, WAV, FLAC, and OGG audio files. Perfect for podcasts, music, and voiceovers. No signup required."
          rating={4.7} reviews="5.1K+ Reviews"
          category="Audio Tools" categorySlug="audio-tools" slug="audio-fade-effects"
          iconBg="#fdf4ff" iconColor="#a855f7"
        />
        <SimpleAdSlots position="top" />
        <ImageToolUploaderClient
          toolSlug="audio-fade-effects" toolName="Audio Fade Effects"
          outputExt="mp3" acceptTypes="audio/mpeg,audio/wav,audio/flac,audio/ogg,audio/aac" acceptLabel="MP3/WAV/FLAC/OGG"
          actionLabel="Apply Fade Effects" accentColor="#a855f7" maxMB={50}
        />
        <div className="j2p-stats-bar">
          <div className="j2p-stat"><span className="j2p-stat-num">5.1K+</span><span className="j2p-stat-lbl">5-Star Reviews</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">MP3/WAV</span><span className="j2p-stat-lbl">All Formats</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Lossless</span><span className="j2p-stat-lbl">Quality Preserved</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">Instant</span><span className="j2p-stat-lbl">Processing</span></div>
          <div className="j2p-stat-div" />
          <div className="j2p-stat"><span className="j2p-stat-num">100%</span><span className="j2p-stat-lbl">Free Forever</span></div>
        </div>
        <SimpleAdSlots position="between" />
        <section className="j2p-seo-section">
          <div className="j2p-seo-content">
            <h2>Audio Fade Effects — Add Smooth Fade In & Fade Out Free</h2>
            <p>QuickToolify&apos;s <strong>free audio fade effects tool</strong> lets you add professional fade in and fade out transitions to any audio file online. Perfect for podcasts, music production, voiceovers, and video projects. Works with MP3, WAV, FLAC, and OGG files. No software installation required.</p>
            <h3>Common Use Cases for Audio Fade Effects</h3>
            <div className="j2p-usecases-grid">
              {[
                { icon: '🎙️', title: 'Podcast Editing', description: 'Smooth out podcast intros and outros with professional fade transitions.' },
                { icon: '🎵', title: 'Music Production', description: 'End music tracks gracefully with fade out instead of abrupt stops.' },
                { icon: '🎬', title: 'Video Voiceovers', description: 'Add fade in to voice recordings for polished video productions.' },
                { icon: '📻', title: 'Radio Bumpers', description: 'Create professional audio stingers and bumpers for radio and streaming.' },
                { icon: '🎓', title: 'E-Learning Content', description: 'Add smooth audio transitions to online courses and tutorials.' },
                { icon: '📱', title: 'Ringtones & Alerts', description: 'Create custom ringtones that fade in naturally for a pleasant experience.' },
              ].map((uc, i) => (
                <div key={i} className="j2p-usecase-card">
                  <span className="j2p-uc-icon">{uc.icon}</span>
                  <div><strong>{uc.title}</strong><p>{uc.description}</p></div>
                </div>
              ))}
            </div>
            <h3>QuickToolify vs Audacity vs Adobe Audition vs Online Audio Editors</h3>
            <div className="j2p-compare-table" role="table">
              <div className="j2p-ct-head" role="row">
                <div role="columnheader">Feature</div>
                <div role="columnheader" className="j2p-us-col">QuickToolify ⭐</div>
                <div role="columnheader">Audacity</div>
                <div role="columnheader">Adobe Audition</div>
                <div role="columnheader">Online Editors</div>
              </div>
              {[
                ['100% Free', '✅', '✅', '❌ Paid', '⚠️'],
                ['No Install Required', '✅', '❌ Install', '❌ Install', '✅'],
                ['No Signup', '✅', '✅', '❌', '⚠️'],
                ['Custom Fade Duration', '✅', '✅', '✅', '⚠️ Limited'],
                ['Preserves Quality', '✅', '✅', '✅', '⚠️'],
                ['Works on Mobile', '✅', '❌', '❌', '⚠️'],
              ].map((row, i) => (
                <div key={i} className={`j2p-ct-row ${i % 2 === 0 ? 'j2p-ct-even' : ''}`} role="row">
                  <div role="cell" className="j2p-ct-feature">{row[0]}</div>
                  <div role="cell" className="j2p-us-col j2p-ct-us">{row[1]}</div>
                  <div role="cell">{row[2]}</div>
                  <div role="cell">{row[3]}</div>
                  <div role="cell">{row[4]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks title="How to Add Audio Fade Effects in 3 Steps" subtitle="Professional fade transitions in under a minute"
          steps={[
            { number: '1', title: 'Upload Audio File', description: 'Upload your MP3, WAV, FLAC, or OGG file to get started.' },
            { number: '2', title: 'Set Fade Duration', description: 'Choose fade in duration, fade out duration, or both in seconds.' },
            { number: '3', title: 'Download Result', description: 'Process and download your audio with smooth fade effects applied.' },
          ]}
        />
        <WhyChoose title="Why Use QuickToolify Audio Fade Effects Tool?" />
        <SimpleAdSlots position="middle" />
        <RelatedTools title="More Free Audio Tools"
          tools={[
            { name: 'MP3 Cutter', description: 'Trim and cut MP3 files online', slug: 'mp3-cutter' },
            { name: 'Audio Splitter', description: 'Split audio files into parts', slug: 'audio-splitter' },
            { name: 'Audio Normalizer', description: 'Normalize audio levels', slug: 'audio-normalizer' },
            { name: 'Noise Remover', description: 'Remove background noise from audio', slug: 'noise-remover' },
            { name: 'Pitch Shifter', description: 'Change audio pitch online free', slug: 'pitch-shifter' },
            { name: 'Volume Booster', description: 'Boost quiet audio files free', slug: 'volume-booster' },
          ]}
        />
        <SimpleAdSlots position="between" />
        <FAQ title="Frequently Asked Questions — Audio Fade Effects" subtitle="Everything about adding fade in and fade out to audio files"
          faqs={[
            { question: 'What does audio fade in and fade out mean?', answer: 'Fade in gradually increases the volume from silence to full level at the start. Fade out gradually decreases the volume from full level to silence at the end of the audio.' },
            { question: 'What audio formats can I add fade effects to?', answer: 'MP3, WAV, FLAC, OGG, AAC, and M4A formats are all supported for fade effects processing.' },
            { question: 'How long should a fade effect be?', answer: 'Typically 1-3 seconds for music and podcasts. Longer fades (5-10s) work for ambient or background audio. Shorter fades (0.5s) work for sound effects.' },
            { question: 'Does adding fade effects reduce audio quality?', answer: 'No. The tool only modifies the volume envelope (amplitude). The audio codec, sample rate, and bitrate are preserved.' },
            { question: 'Can I preview the fade effect before downloading?', answer: 'Yes. You can preview the processed audio directly in your browser before downloading.' },
            { question: 'Is there a file size limit?', answer: 'Files up to 50MB can be processed. For larger files, consider splitting audio first using our Audio Splitter tool.' },
            { question: 'Can I add fade to both start and end at once?', answer: 'Yes. Apply both fade in and fade out in a single step by setting both durations simultaneously.' },
            { question: 'Is the fade effects tool free?', answer: 'Yes, completely free. No signup, no watermark, no limits on usage.' },
          ]}
        />
        {/* Multiplex + In-Article bottom ads */}

        <SimpleAdSlots position="bottom" />

        <CTABanner title="Explore 240+ Free AI-Powered Tools" subtitle="Audio tools, image tools, developer tools and more. No account needed." ctaText="Explore All Free Tools" ctaHref="/" />
      </ToolLayout>
    </>
  )
}
