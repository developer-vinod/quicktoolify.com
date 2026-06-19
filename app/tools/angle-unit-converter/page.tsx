import ToolLayout from '@/components/ToolLayout';
import AngleUnitConverterClient from './angle-unit-converterClient';

export const metadata = {
  title: 'Angle Unit Converter - Free Online Tool | QuickToolify',
  description: 'Convert between degrees, radians, gradians.',
  keywords: 'angle unit converter',
};

export default function AngleUnitConverterPage() {
  return (
    <ToolLayout>
      <AngleUnitConverterClient />
    </ToolLayout>
  );
}
