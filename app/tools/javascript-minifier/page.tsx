import { Metadata } from 'next';
import JavaScriptMinifierClient from './javascriptminifierclient';
import GlobalAds from '@/components/GlobalAds'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export const metadata: Metadata = {
  title: 'JavaScript Minifier | Compress JS Code Online Free',
  description: 'Minify JavaScript code. Compress JS files to reduce file size for faster loading. Remove comments, whitespace, and optimize variable names.',
  keywords: 'javascript minifier, minify js, compress javascript, js minifier free',
  openGraph: {
    title: 'JavaScript Minifier | Compress JS Code Online Free',
    description: 'Minify and compress JavaScript code online free.',
    type: 'website',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'JavaScript Minifier',
  description: 'Free online JavaScript minifier and code compressor tool',
  url: 'https://www.quicktoolify.com/tools/javascript-minifier',
  applicationCategory: 'DeveloperApplication',
};

export default function JavaScriptMinifierPage() {
  return (
    <>
      <GlobalAds />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <JavaScriptMinifierClient />
    </>
  );
}
