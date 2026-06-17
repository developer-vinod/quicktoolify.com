"use client"
import { useEffect, useRef, useState } from 'react'
import { isAdsEnabled } from './adHelpers'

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
    const SHOULD_LOAD_ADS = isAdsEnabled()

    const wrap = wrapRef.current
    if (!wrap || loaded.current) return
    if (!SHOULD_LOAD_ADS) {
      // In dev/staging show a neutral placeholder box (keeps layout stable)
      setBlocked(false)
      const placeholder = document.createElement('div')
      placeholder.style.width = '100%'
      placeholder.style.height = '100%'
      placeholder.style.display = 'flex'
      placeholder.style.alignItems = 'center'
      placeholder.style.justifyContent = 'center'
      placeholder.style.background = '#f8f9fc'
      placeholder.style.color = '#64748b'
      placeholder.style.borderRadius = '8px'
      placeholder.innerHTML = `<div style="text-align:center"><div style='font-weight:600'>Ad space</div><div style='font-size:12px;color:#94a3b8'>Enable ads in production to load live creatives</div></div>`
      wrap.appendChild(placeholder)
      return
    }
    loaded.current = true

    const provider = AD_PROVIDERS['300x250']

    const inline = document.createElement('script')
    inline.textContent = `
      window.atOptions = {
        'key': '${provider.key}',
        'format': 'iframe',
        'height': ${provider.height},
        'width': ${provider.width},
        'params': {}
      };
    `
    wrap.appendChild(inline)

    const invoke = document.createElement('script')
    invoke.async = true
    invoke.src = provider.src
    wrap.appendChild(invoke)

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
