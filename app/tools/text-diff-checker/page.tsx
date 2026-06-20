import ToolLayout from '@/components/ToolLayout';
import TextDiffCheckerClient from './text-diff-checkerClient';

export const metadata = {
  title: 'Text Diff Checker - Free Online Tool | QuickToolify',
  description: 'Compare two texts and show differences.',
  keywords: 'text diff checker',
};

export default function TextDiffCheckerPage() {
  return (
    <ToolLayout>
      <TextDiffCheckerClient />
    </ToolLayout>
  );
}
