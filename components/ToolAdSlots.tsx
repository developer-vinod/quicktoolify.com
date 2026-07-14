'use client';
import { SmartNativeBanner, HilltopBanner300 } from '@/components/SmartAdSlots';
import { isAdsEnabled } from '@/components/adHelpers';

type AdType = '728x90' | '300x250' | 'native' | '160x600';

interface ToolAdSlotsProps {
  type: AdType;
  className?: string;
}

/**
 * ToolAdSlots: Smart ad slots for tool pages
 */
export default function ToolAdSlots({ type, className = '' }: ToolAdSlotsProps) {
  if (type === '300x250') return <HilltopBanner300 label={`tool-${type}`} className={className} />;
  return <SmartNativeBanner label={`tool-${type}`} className={className} />;
}
