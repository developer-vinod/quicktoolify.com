'use client';
import { SmartAdSlot } from '@/components/SmartAdSlots';

export default function StickySkyscraper() {
  return (
    <>
      <div 
        className="sticky-side-ad sticky-left-ad" 
        aria-hidden="true"
      >
        <SmartAdSlot 
          type="160x600" 
          label="left-skyscraper" 
          refreshInterval={1.4} 
        />
      </div>
      <div 
        className="sticky-side-ad sticky-right-ad" 
        aria-hidden="true"
      >
        <SmartAdSlot 
          type="160x600" 
          label="right-skyscraper" 
          refreshInterval={1.4} 
        />
      </div>
    </>
  );
}
