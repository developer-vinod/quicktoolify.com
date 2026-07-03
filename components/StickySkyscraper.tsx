'use client';
import { useEffect, useRef } from 'react';
import { isAdsEnabled } from '@/components/adHelpers';
import { AD_PROVIDERS, computeSkyscraperOffset, getProvider } from '@/components/adProviders';
import { SmartAdSlot } from '@/components/SmartAdSlots';

export default function StickySkyscraper() {
  const leftWrapRef = useRef<HTMLDivElement>(null);
  const rightWrapRef = useRef<HTMLDivElement>(null);

  // Positioning logic (unchanged)
  useEffect(() => {
    const updatePosition = () => {
      const leftWrap = leftWrapRef.current;
      const rightWrap = rightWrapRef.current;
      const offset = computeSkyscraperOffset(window.innerWidth);
      if (leftWrap) leftWrap.style.left = `${offset}px`;
      if (rightWrap) rightWrap.style.right = `${offset}px`;
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  return (
    <>
      <div 
        ref={leftWrapRef} 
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
        ref={rightWrapRef} 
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
