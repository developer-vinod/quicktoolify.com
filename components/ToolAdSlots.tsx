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
  return (
    <SmartAdSlot 
      type={type} 
      className={className} 
    />
  );
}
