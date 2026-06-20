import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import SummaryClient from './SummaryClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://quicktoolify.com';
const TOOL = `${SITE}/tools/summary-generator`;

export const metadata: Metadata = {
  title: 'AI Summary Generator   -   Summarize Text Online Free',
  description: 'Generate text summaries instantly. AI-powered summarization tool. 100% free, no signup.',
  keywords: 'summary generator, text summarizer, summarize tool, text summary',
  openGraph: { title: 'AI Summary Generator   -   Free | QuickToolify', description: 'Summarize text with AI. 100% free.', url: TOOL },
};

export default function SummaryPage() {
  return (
    <ToolLayout activeCategorySlug='text-tools'>
      <ToolHeader title='AI Summary Generator' subtitle='Summarize Text Instantly' description='Generate concise summaries. 100% free.' rating={4.7} reviews='2.4K+ Reviews' category='Text Tools' categorySlug='text-tools' slug='summary-generator' iconBg='#e0e7ff' iconColor='#4f46e5' />
      <SimpleAdSlots position='top' />
      <SummaryClient />
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.4K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>3 Lengths</span><span className='j2p-stat-lbl'>Short, Medium, Long</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Summaries</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>
      <SimpleAdSlots position='between' />
      <HowItWorks title='How to Summarize in 3 Steps' steps={[{ number: '1', title: 'Paste Content', description: 'Add text you want summarized.' }, { number: '2', title: 'Choose Length', description: 'Select summary length (short/medium/long).' }, { number: '3', title: 'Get Summary', description: 'Copy concise summary instantly.' }]} />
      <WhyChoose title='Why Use Summary Generator?' features={[{ title: 'Save Time', description: 'Get summaries instantly.' }, { title: 'Keep Key Points', description: 'Maintains important information.' }, { title: '100% Free', description: 'No limits ever.' }]} />
      <SimpleAdSlots position='middle' />
      <FAQ faqs={[{ question: 'How accurate are summaries?', answer: 'Very accurate. AI extracts and condenses key points while maintaining context.' }]} />
      <CTABanner />
    </ToolLayout>
  );
}
