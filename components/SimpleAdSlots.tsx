'use client';
import { SmartNativeBanner, Smart468x60, Smart320x50 } from '@/components/SmartAdSlots';

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between';
}

/**
 * SimpleAdSlots: Smart ads for tool pages
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  return (
    <>
      <SmartNativeBanner label={`simple-native-${position}`} />
      <div className="hidden md:block">
        <Smart468x60 label={`simple-468x60-${position}`} />
      </div>
      <div className="block md:hidden">
        <Smart320x50 label={`simple-320x50-${position}`} />
      </div>
    </>
  );
}
