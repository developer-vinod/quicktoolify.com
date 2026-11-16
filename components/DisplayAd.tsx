'use client';

import AdUnit from '@/components/AdUnit';

/**
 * DisplayAd — Responsive Display Ad (slot: 2084432349)
 * Best for: Top of tool area, sidebar, between sections
 * Format: auto + full-width-responsive
 *
 * Usage:
 *   <DisplayAd position="top" />
 *   <DisplayAd position="sidebar" />
 *   <DisplayAd position="bottom" />
 */

const SLOT = '2084432349';

interface DisplayAdProps {
  position?: 'top' | 'sidebar' | 'bottom' | 'between';
  className?: string;
}

const styleMap: Record<string, React.CSSProperties> = {
  top:     { margin: '12px 0 20px', textAlign: 'center', minHeight: 100, contain: 'layout' },
  sidebar: { margin: '16px 0',      textAlign: 'center', minHeight: 250, contain: 'layout' },
  bottom:  { margin: '24px 0 8px',  textAlign: 'center', minHeight: 100, contain: 'layout' },
  between: { margin: '20px 0',      textAlign: 'center', minHeight: 100, contain: 'layout' },
};

export default function DisplayAd({ position = 'top', className = '' }: DisplayAdProps) {
  return (
    <div style={styleMap[position]} aria-label="Advertisement" className={className}>
      <AdUnit slot={SLOT} format="auto" fullWidthResponsive />
    </div>
  );
}
