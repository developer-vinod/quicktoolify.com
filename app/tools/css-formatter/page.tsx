import { Metadata } from 'next';
import CSSFormatterClient from './cssformatterclient';
import GlobalAds from '@/components/GlobalAds'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export const metadata: Metadata = {
  title: 'CSS Formatter & Validator | Free Online Tool',
  description: 'Beautify & validate CSS code. Format CSS rules, check syntax errors, and minify CSS online free. No signup required.',
  keywords: 'css formatter, css validator, css beautifier, format css online, validate css free',
  openGraph: {
    title: 'CSS Formatter & Validator | Free Online Tool',
    description: 'Beautify & validate CSS code online. Check syntax errors instantly.',
    type: 'website',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'CSS Formatter & Validator',
  description: 'Free online CSS formatter, validator and beautifier tool',
  url: 'https://www.quicktoolify.com/tools/css-formatter',
  applicationCategory: 'DeveloperApplication',
};

export default function CSSFormatterPage() {
  return (
    <>
      <GlobalAds />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <CSSFormatterClient />
    </>
  );
}
