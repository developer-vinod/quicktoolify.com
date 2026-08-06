import { Metadata } from 'next';
import ToolLayout from '@/components/ToolLayout';
import ToolHeader from '@/components/ToolHeader';
import StyleClient from './StyleClient';
import HowItWorks from '@/components/HowItWorks';
import WhyChoose from '@/components/WhyChoose';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import SimpleAdSlots from '@/components/SimpleAdSlots';
import GlobalAds from '@/components/GlobalAds'

const SITE = 'https://www.quicktoolify.com';
const TOOL = `${SITE}/tools/style-converter`;

export const metadata: Metadata = {
  title: 'AI Style Converter   -   Change Writing Style Online Free',
  description: 'Convert text to different writing styles. Professional, casual, formal, creative. AI-powered. 100% free.',
  keywords: 'style converter, writing style changer, tone converter, text transformer',
  openGraph: { title: 'AI Style Converter   -   Free | QuickToolify', description: 'Change writing style instantly. 100% free.', url: TOOL },
};

export default function StylePage() {
  return (
    <ToolLayout activeCategorySlug='text-tools'>
      <ToolHeader title='AI Style Converter' subtitle='Convert Writing Style Instantly' description='Change text to different writing styles. Professional, casual, formal, creative. 100% free.' rating={4.7} reviews='2.3K+ Reviews' category='Text Tools' categorySlug='text-tools' slug='style-converter' iconBg='#fecaca' iconColor='#dc2626' />
      <SimpleAdSlots position='top' />
      <StyleClient />
      <div className='j2p-stats-bar'>
        <div className='j2p-stat'><span className='j2p-stat-num'>2.3K+</span><span className='j2p-stat-lbl'>Reviews</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Multiple</span><span className='j2p-stat-lbl'>Styles</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>Instant</span><span className='j2p-stat-lbl'>Conversion</span></div>
        <div className='j2p-stat-div' />
        <div className='j2p-stat'><span className='j2p-stat-num'>100%</span><span className='j2p-stat-lbl'>Free</span></div>
      </div>
      <SimpleAdSlots position='between' />
      <HowItWorks title='How to Convert Style' steps={[{ number: '1', title: 'Paste Text', description: 'Add text you want to convert.' }, { number: '2', title: 'Pick Style', description: 'Choose target writing style.' }, { number: '3', title: 'Convert', description: 'Get converted text instantly.' }]} />
      <WhyChoose title='Why Use Style Converter?' features={[{ title: 'Multiple Styles', description: 'Professional, casual, formal, creative.' }, { title: 'Instant', description: 'One-click conversion.' }, { title: '100% Free', description: 'No limits.' }]} />
      <SimpleAdSlots position='middle' />
      <FAQ faqs={[{ question: 'What styles are available?', answer: 'Professional, casual, formal, creative, academic, and more.' }]} />
      {/* Multiplex + In-Article bottom ads */}

      <SimpleAdSlots position="bottom" />

      <CTABanner />
    </ToolLayout>
  );
}
