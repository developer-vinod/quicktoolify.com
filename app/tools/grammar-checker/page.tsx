import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import GrammarClient from './GrammarClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/grammar-checker`;

export const metadata: Metadata = {
  title: 'AI Grammar Checker   -   Fix Grammar & Spelling Free',
  description: 'Check and fix grammar, spelling, and punctuation instantly. AI-powered grammar tool. 100% free.',
  keywords: 'grammar checker, spell checker, grammar fixer, spelling corrector',
  openGraph: { title: 'AI Grammar Checker   -   Free | QuickToolify', description: 'Fix grammar instantly. 100% free.', url: TOOL },
};

export default function GrammarPage() {
  return (
    <ToolLayout activeCategorySlug='ai-writer-tools'>
      <ToolHeader title='AI Grammar Checker' subtitle='Fix Grammar & Spelling Instantly' description='Check and fix grammar, spelling, punctuation. 100% free.' rating={4.8} reviews='2.6K+ Reviews' category='AI Writer Tools' categorySlug='ai-writer-tools' slug='grammar-checker' iconBg='#f0fdf4' iconColor='#16a34a' />
      <SimpleAdSlots position='top' />
      <GrammarClient />
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.6K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Grammar</span><span className='j2p-stat-lbl'>Check</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Spelling</span><span className='j2p-stat-lbl'>Fix</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>
      <SimpleAdSlots position='between' />
      <HowItWorks title='How to Check Grammar' steps={[{ number: '1', title: 'Paste Text', description: 'Add text to check.' }, { number: '2', title: 'Analyze', description: 'AI checks for errors.' }, { number: '3', title: 'Fix', description: 'Copy corrected text.' }]} />
      <WhyChoose title='Why Use Grammar Checker?' features={[{ title: 'Perfect Writing', description: 'Error-free content.' }, { title: 'Instant Fix', description: 'One-click correction.' }, { title: '100% Free', description: 'No limits.' }]} />
      <SimpleAdSlots position='middle' />
      <FAQ faqs={[{ question: 'What errors does it catch?', answer: 'Grammar, spelling, punctuation, capitalization, and more.' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
  );
}
