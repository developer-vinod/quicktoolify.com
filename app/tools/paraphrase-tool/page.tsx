import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import ParaphraseClient from './ParaphraseClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/paraphrase-tool`;

export const metadata: Metadata = {
  title: 'AI Paraphrase Tool   -   Rewrite Text Online Free',
  description: 'Rewrite and rephrase text instantly. AI paraphrasing tool for better writing. 100% free.',
  keywords: 'paraphrase tool, rewrite text, rephrase generator, text rewriter',
  openGraph: { title: 'AI Paraphrase Tool   -   Free | QuickToolify', description: 'Rewrite text with AI. 100% free, instant results.', url: TOOL },
};

export default function ParaphrasePage() {
  return (
    <ToolLayout activeCategorySlug='text-tools'>
      <ToolHeader title='AI Paraphrase Tool' subtitle='Rewrite & Rephrase Text Instantly' description='Rewrite text while maintaining meaning. 100% free.' rating={4.6} reviews='2.2K+ Reviews' category='Text Tools' categorySlug='text-tools' slug='paraphrase-tool' iconBg='#fce7f3' iconColor='#ec4899' />
      <SimpleAdSlots position='top' />
      <ParaphraseClient />
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.2K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Multiple</span><span className='j2p-stat-lbl'>Styles</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Results</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>
      <SimpleAdSlots position='between' />
      <HowItWorks title='How to Paraphrase in 3 Steps' steps={[{ number: '1', title: 'Paste Text', description: 'Add text you want to paraphrase.' }, { number: '2', title: 'Choose Style', description: 'Select rewriting style (professional, casual, etc).' }, { number: '3', title: 'Get Result', description: 'Copy paraphrased text instantly.' }]} />
      <WhyChoose title='Why Use Paraphrase Tool?' features={[{ title: 'Maintains Meaning', description: 'Original message preserved.' }, { title: 'Multiple Styles', description: 'Different writing tones.' }, { title: '100% Free', description: 'No limits ever.' }]} />
      <SimpleAdSlots position='middle' />
      <FAQ faqs={[{ question: 'Will the meaning change?', answer: 'No. Paraphrasing preserves meaning while changing wording.' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
  );
}
