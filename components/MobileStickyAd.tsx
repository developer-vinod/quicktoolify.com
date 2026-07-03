'use client';

import { Smart320x50 } from '@/components/SmartAdSlots';
import { isAdsEnabled } from '@/components/adHelpers';

export default function MobileStickyAd() {
  if (!isAdsEnabled()) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-2 shadow-lg md:hidden">
      <p className="text-xs text-gray-500 text-center mb-1">Advertisement</p>
      <div className="flex justify-center">
        <Smart320x50 label="mobile-sticky-320x50" />
      </div>
    </div>
  );
}
