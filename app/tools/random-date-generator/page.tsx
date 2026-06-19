import ToolLayout from '@/components/ToolLayout';
import RandomDateGeneratorClient from './random-date-generatorClient';

export const metadata = {
  title: 'Random Date Generator - Free Online Tool | QuickToolify',
  description: 'Generate random dates within a range.',
  keywords: 'random date generator',
};

export default function RandomDateGeneratorPage() {
  return (
    <ToolLayout>
      <RandomDateGeneratorClient />
    </ToolLayout>
  );
}
