'use client';

import AdUnit from '@/components/AdUnit';

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between';
}

/**
 * SimpleAdSlots — Reads slot IDs from env variables (set via /admin/adsense).
 * Slots are populated automatically after running the AdSense Setup Dashboard.
 */
const SLOTS: Record<string, string | undefined> = {
  top:     process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP?.trim(),
  middle:  process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID?.trim(),
  between: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE?.trim(),
  bottom:  process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER?.trim(),
};

export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  const slot = SLOTS[position];
  if (!slot) return null;

  const wrapStyle: React.CSSProperties = {
    textAlign: 'center',
    margin: position === 'top' ? '12px 0 16px' : '20px 0',
    minHeight: 90,
  };

  return (
    <div style={wrapStyle} aria-label="Advertisement">
      <AdUnit
        slot={slot}
        format={position === 'between' ? 'fluid' : 'auto'}
        responsive
        style={position === 'between' ? { display: 'block', textAlign: 'center' } : undefined}
      />
    </div>
  );
}
