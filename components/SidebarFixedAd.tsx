"use client"
import { useEffect, useRef, useState } from 'react'

/**
 * SidebarFixedAd — 300x250 ad in fixed position
 * Used on category pages and tool pages (above the category list box)
 * Ad code: key = 'e47928d3c730444390ade2bdbbd2ba07' (300x250)
 */
export default function SidebarFixedAd() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const SHOULD_LOAD_ADS = typeof window !== 'undefined' && process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true'

    const wrap = wrapRef.current
    if (!wrap || loaded.current) return
    if (!SHOULD_LOAD_ADS) {
      // In dev or when ads are disabled, show the blocked/fallback message.
      setBlocked(true)
      return
    }
    loaded.current = true

    const inline = document.createElement('script')
    inline.textContent = `
      window.atOptions = {
        'key': 'e47928d3c730444390ade2bdbbd2ba07',
        'format': 'iframe',
        'height': 250,
        'width': 300,
        'params': {}
      };
    `
    wrap.appendChild(inline)

    const invoke = document.createElement('script')
    invoke.async = true
    invoke.src = 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js'
    wrap.appendChild(invoke)

    // After a short delay check whether an iframe was injected — if not, likely blocked
    const checkTimer = setTimeout(() => {
      const hasIframe = !!wrap.querySelector('iframe')
      if (!hasIframe) setBlocked(true)
    }, 1800)

    return () => clearTimeout(checkTimer)
  }, [])

  return (
    <div className="sidebar-fixed-ad-wrap">
      <p className="sidebar-fixed-ad-label">Advertisement</p>
      <div
        ref={wrapRef}
        className="sidebar-fixed-ad-box"
        style={{ width: 300, height: 250, maxWidth: '100%' }}
      />
      {blocked && (
        <div className="sidebar-ad-blocked">
          <div style={{ padding: '10px', textAlign: 'center', color: '#475569' }}>
            <strong>Ad blocked</strong>
            <div style={{ fontSize: '13px', color: '#94a3b8' }}>Please disable ad-blocker or support us via donation.</div>
          </div>
        </div>
      )}
    </div>
  )
}
