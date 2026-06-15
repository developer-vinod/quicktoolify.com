'use client'
import { useEffect, useRef } from 'react'

/**
 * SidebarFixedAd — 300x250 ad in fixed position
 * Used on category pages and tool pages (above the category list box)
 * Ad code: key = 'e47928d3c730444390ade2bdbbd2ba07' (300x250)
 */
export default function SidebarFixedAd() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap || loaded.current) return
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
  }, [])

  return (
    <div className="sidebar-fixed-ad-wrap">
      <p className="sidebar-fixed-ad-label">Advertisement</p>
      <div
        ref={wrapRef}
        className="sidebar-fixed-ad-box"
        style={{ width: 300, height: 250, maxWidth: '100%' }}
      />
    </div>
  )
}
