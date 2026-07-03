'use client';
import { Smart250x300 } from '@/components/SmartAdSlots';

/**
 * SidebarFixedAd: Smart 250x300 ad for sidebar
 */
export default function SidebarFixedAd() {
  return (
    <div className="sidebar-fixed-ad-wrap">
      <p className="sidebar-fixed-ad-label">Advertisement</p>
      <Smart250x300 label="sidebar-250x300" />
    </div>
  );
}
