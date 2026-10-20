'use client';

import { useEffect, useId, useRef } from 'react';

const PUB_ID = 'ca-pub-5889664223485881';

interface AdUnitProps {
  slot: string;
  format?: string;
  layout?: string;
  layoutKey?: string;
  style?: React.CSSProperties;
  className?: string;
  fullWidthResponsive?: boolean;
  responsive?: boolean;
}

declare global {
  interface Window {
    adsbygoogle: Array<Record<string, unknown>>;
  }
}

/**
 * AdUnit — Core AdSense <ins> component.
 *
 * FIX 1: Stable ID using useRef (no random on re-render)
 * FIX 2: Single push per mount — not blocked by data-ad-status
 * FIX 3: Retry if adsbygoogle not loaded yet (race condition fix)
 */
export default function AdUnit({
  slot,
  format = 'auto',
  layout,
  layoutKey,
  style,
  className = '',
  fullWidthResponsive = true,
  responsive,
}: AdUnitProps) {
  const fwr = responsive !== undefined ? responsive : fullWidthResponsive
  // useId is stable across server rendering and client hydration.
  const reactId = useId()
  const idRef = useRef(`ads-${slot}-${reactId.replace(/:/g, '')}`)
  const pushedRef = useRef(false)

  useEffect(() => {
    // Only push once per mount
    if (pushedRef.current) return
    pushedRef.current = true

    const pushAd = () => {
      try {
        window.adsbygoogle = window.adsbygoogle || []
        window.adsbygoogle.push({})
      } catch (_e) {
        // silent
      }
    }

    // If adsbygoogle script loaded → push immediately
    if (typeof window !== 'undefined' && window.adsbygoogle !== undefined) {
      pushAd()
    } else {
      // Wait for AdSense script to load (max 5 seconds)
      let attempts = 0
      const interval = setInterval(() => {
        attempts++
        if (window.adsbygoogle !== undefined) {
          clearInterval(interval)
          pushAd()
        } else if (attempts >= 25) {
          clearInterval(interval) // stop after 5s
        }
      }, 200)
      return () => clearInterval(interval)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <ins
      id={idRef.current}
      className={`adsbygoogle ${className}`}
      style={{ display: 'block', ...style }}
      data-ad-client={PUB_ID}
      data-ad-slot={slot}
      data-ad-format={format}
      {...(layout    ? { 'data-ad-layout':     layout    } : {})}
      {...(layoutKey ? { 'data-ad-layout-key': layoutKey } : {})}
      data-full-width-responsive={fwr ? 'true' : 'false'}
    />
  )
}
