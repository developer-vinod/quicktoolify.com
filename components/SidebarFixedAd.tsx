'use client';
import { Smart300x250 } from '@/components/SmartAdSlots';

/**
 * SidebarFixedAd: Smart 300x250 ad for sidebar
 */
export default function SidebarFixedAd() {
  return (
    <div className="sidebar-fixed-ad-wrap">
      <p className="sidebar-fixed-ad-label">Advertisement</p>
      <Smart300x250 label="sidebar-300x250" />
    </div>
  );
}
