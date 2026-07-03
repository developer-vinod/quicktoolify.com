'use client';
import { SmartNativeBanner } from '@/components/SmartAdSlots';

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between';
}

/**
 * SimpleAdSlots: Smart native banner for tool pages
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  return <SmartNativeBanner label={`simple-${position}`} />;
}
