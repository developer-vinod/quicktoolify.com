'use client';
import { SmartAdSlot } from '@/components/SmartAdSlots';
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
  const refreshInterval = type === '300x250' ? 25 : type === '160x600' ? 30 : 20;
  
  return (
    <SmartAdSlot 
      type={type} 
      className={className} 
      refreshInterval={refreshInterval} 
    />
  );
}
