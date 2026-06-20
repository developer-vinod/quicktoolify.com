import ToolLayout from '@/components/ToolLayout';
import SchemaValidatorClient from './schema-validatorClient';
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'

export const metadata = {
  title: 'Schema Validator - Free Online Tool | QuickToolify',
  description: 'Validate JSON-LD schema markup for SEO compliance.',
  keywords: 'schema validator',
};

export default function SchemaValidatorPage() {
  return (
    <ToolLayout>
      <SchemaValidatorClient />
    </ToolLayout>
  );
}
