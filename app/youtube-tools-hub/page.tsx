
import { Metadata } from 'next';
import Link from 'next/link';
import ToolHeader from '@/components/ToolHeader';
import ToolLayout from '@/components/ToolLayout';
import RelatedTools from '@/components/RelatedTools';
import FAQ from '@/components/FAQ';
import GlobalAds from '@/components/GlobalAds'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export const metadata: Metadata = {
  title: 'YouTube Tools Hub — Free YouTube Tools for US, UK, CA, AU, DE, FR',
  description: 'All your favorite YouTube tools in one place! Downloader, monetization checker, and more, optimized for users in the United States, United Kingdom, Canada, Australia, Germany, and France.',
  keywords: [
    'youtube tools hub',
    'free youtube tools',
    'youtube tools for creators',
    'youtube downloader',
    'youtube monetization checker',
    'youtube tools usa',
    'youtube tools uk',
    'youtube tools deutsch',
    'outils youtube gratuits'
  ],
  openGraph: {
    type: 'website',
    url: 'https://www.quicktoolify.com/youtube-tools-hub',
    title: 'YouTube Tools Hub — Free YouTube Tools for Creators',
    description: 'One place for all free YouTube tools: downloader, monetization checker, and more, optimized for US, UK, CA, AU, DE, and FR users.',
    images: [
      {
        url: 'https://www.quicktoolify.com/og-youtube-hub.jpg',
        width: 1200,
        height: 630,
        alt: 'YouTube Tools Hub'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YouTube Tools Hub — Free YouTube Tools for Creators',
    description: 'All your favorite YouTube tools in one place, optimized for users in tier-one countries.',
    images: ['https://www.quicktoolify.com/og-youtube-hub.jpg']
  },
  robots: {
    index: true,
    follow: true
  },
  alternates: {
    canonical: 'https://www.quicktoolify.com/youtube-tools-hub'
  }
};

const relatedTools = [
  {
    slug: 'video-tools',
    name: 'All Video Tools',
    description: 'Browse our full collection of free video tools',
    iconBg: '#cffafe',
    iconColor: '#06b6d4'
  },
  {
    slug: 'image-tools',
    name: 'Image Tools',
    description: 'Free online image tools for your content',
    iconBg: '#dbeafe',
    iconColor: '#3b82f6'
  }
];

const faqItems = [
  {
    question: 'Are these YouTube tools free to use?',
    answer: 'Yes! All our YouTube tools are completely free to use, with no signup or registration required.'
  },
  {
    question: 'Can I use these tools in the United States or United Kingdom?',
    answer: 'Absolutely! Our tools are specifically optimized for users in tier-one countries including the United States, United Kingdom, Canada, Australia, Germany, and France.'
  },
  {
    question: 'Is it legal to use these YouTube tools?',
    answer: 'Our tools are designed to comply with YouTube\'s terms of service and all applicable laws in the countries they are optimized for. Always make sure to respect copyright laws when using downloaded content.'
  }
];

const youtubeTools = [
  {
    slug: 'youtube-downloader',
    name: 'YouTube Video Downloader',
    description: 'Download YouTube videos in HD 1080p, 720p as MP4 or MP3. Fast, free, no signup.',
    icon: '🎬',
    color: '#ef4444',
    bg: '#fee2e2'
  },
  {
    slug: 'youtube-monetization-checker',
    name: 'YouTube Monetization Checker',
    description: 'Check if YouTube videos or channels are monetized and meet advertiser-friendly guidelines.',
    icon: '💰',
    color: '#f59e0b',
    bg: '#fef3c7'
  }
];

export default function YouTubeToolsHubPage() {
  return (
    <>
      <GlobalAds />
      <ToolLayout>
        <ToolHeader
          slug="youtube-tools-hub"
          category="YouTube Tools"
          categorySlug="video-tools"
          iconBg="#cffafe"
          iconColor="#06b6d4"
          title="YouTube Tools Hub"
          subtitle="All Your Favorite YouTube Tools in One Place"
          description="Free online YouTube tools optimized for users in the US, UK, Canada, Australia, Germany, and France."
          rating={4.8}
          reviews="10,000+"
        />
        <SimpleAdSlots position="top" />

        {/* Featured YouTube Tools Section */}
        <section className="py-16 px-6 bg-gradient-to-br from-red-50 to-orange-50">
          <div className="container mx-auto">
            <h2 className="text-4xl font-bold text-center text-slate-800 mb-12">
              Featured YouTube Tools
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {youtubeTools.map((tool, index) => (
                <Link
                  key={index}
                  href={`/tools/${tool.slug}`}
                  className="group block p-8 bg-white rounded-2xl border-2 border-slate-100 shadow-lg hover:shadow-xl hover:border-slate-200 transition-all duration-300"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      style={{ backgroundColor: tool.bg, color: tool.color }}
                      className="w-14 h-14 flex items-center justify-center rounded-2xl text-3xl"
                    >
                      {tool.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors mb-1">
                        {tool.name}
                      </h3>
                      <p className="text-slate-600 text-sm">{tool.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-indigo-600 font-medium text-sm">
                    Use Tool →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* YouTube Growth Tips Section (Long-Form Content) */}
        <section className="py-16 px-6 bg-white">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
              YouTube Growth Tips for 2026
            </h2>
            <div className="prose prose-lg mx-auto text-slate-700">
              <p className="text-lg mb-6 leading-relaxed">
                Are you a YouTube creator in the United States, United Kingdom, Canada, Australia, Germany, or France? 
                You're in the right place! Here are our top YouTube growth tips for 2026.
              </p>
              <h3 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">
                1. Optimize for YouTube SEO
              </h3>
              <p className="mb-4">
                YouTube is the second largest search engine in the world! Make sure to optimize your titles,
                descriptions, and tags to include keywords your audience is actually searching for in your country.
              </p>
              <h3 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">
                2. Focus on Monetization from Day One
              </h3>
              <p className="mb-4">
                YouTube Partner Program requirements are 1000 subscribers and 4000 watch hours in 12 months.
                Plan your content strategy from the start to hit those milestones. Use our YouTube Monetization Checker
                to analyze your competitors!
              </p>
              <h3 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">
                3. Create Content for Your Local Audience
              </h3>
              <p className="mb-4">
                Tailor your content for viewers in your country! Localized content tends to perform significantly better
                in YouTube's algorithm.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-6 bg-slate-50">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center text-slate-800 mb-10">
              Frequently Asked Questions
            </h2>
            <FAQ faqs={faqItems} />
          </div>
        </section>

        <RelatedTools title="Explore More Tools" tools={relatedTools} />
      </ToolLayout>
    </>
  );
}
