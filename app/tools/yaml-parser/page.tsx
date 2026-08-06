import { Metadata } from 'next';
import YAMLParserClient from './yamlparserclient';
import GlobalAds from '@/components/GlobalAds'
import SimpleAdSlots from '@/components/SimpleAdSlots'

export const metadata: Metadata = {
  title: 'YAML Parser & Validator | Free Online Tool',
  description: 'Validate and parse YAML files online. Check YAML syntax, convert to JSON, and debug configuration files. No installation needed.',
  keywords: 'yaml parser, yaml validator, validate yaml, yaml to json, yaml checker free',
  openGraph: {
    title: 'YAML Parser & Validator | Free Online Tool',
    description: 'Validate and parse YAML configuration files online free.',
    type: 'website',
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'YAML Parser & Validator',
  description: 'Free online YAML parser and validator tool',
  url: 'https://www.quicktoolify.com/tools/yaml-parser',
  applicationCategory: 'DeveloperApplication',
};

export default function YAMLParserPage() {
  return (
    <>
      <GlobalAds />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <YAMLParserClient />
    </>
  );
}
