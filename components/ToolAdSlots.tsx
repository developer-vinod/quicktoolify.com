'use client'
import { useEffect, useRef } from 'react'
import { isAdsEnabled } from './adHelpers'
import { AD_PROVIDERS, getProvider } from './adProviders'

type AdType = '728x90' | '300x250' | 'native' | '160x600'

interface ToolAdSlotsProps {
  type: AdType
  className?: string
}

export default function ToolAdSlots({ type, className = '' }: ToolAdSlotsProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)
  const SHOULD_LOAD_ADS = isAdsEnabled()

  useEffect(() => {
    if (!SHOULD_LOAD_ADS) return

    const wrap = wrapRef.current
    if (!wrap) return

    const inject = () => {
      if (loaded.current) return
      loaded.current = true

      const cfg = getProvider(type)
      if (!cfg) return

      if (cfg.isNative) {
        const s = document.createElement('script')
        s.async = true
        s.setAttribute('data-cfasync', 'false')
        s.src = cfg.src
        wrap.appendChild(s)
      } else {
        const inline = document.createElement('script')
        inline.textContent = `
          window.atOptions = {
            'key': '${cfg.key || ''}',
            'format': 'iframe',
            'height': ${cfg.height || 0},
            'width': ${cfg.width || 0},
            'params': {}
          };
        `
        wrap.appendChild(inline)

        const invoke = document.createElement('script')
        invoke.async = true
        invoke.src = cfg.src
        wrap.appendChild(invoke)
      }
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { inject(); obs.disconnect() } },
        { rootMargin: '300px' }
      )
      obs.observe(wrap)
      return () => obs.disconnect()
    } else {
      inject()
    }
  }, [type])

  const sizeClass: Record<AdType, string> = {
    '728x90': 'tad-728', '300x250': 'tad-300',
    'native': 'tad-native', '160x600': 'tad-160',
  }

  const provider = AD_PROVIDERS[type]
  const minHeight = provider?.height || 100

  return (
    <div className={`tad-wrap ${sizeClass[type]} ${className}`}>
      <p className="tad-label">Advertisement</p>
      <div
        ref={wrapRef}
        className="tad-container"
        style={{ minHeight }}
      >
        {!SHOULD_LOAD_ADS && (
          <div className="tad-placeholder" style={{width: provider?.width || '100%', height: provider?.height || minHeight, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', background: '#f8f9fc', borderRadius: 8}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontWeight:600}}>Advertisement</div>
              <div style={{fontSize:12, color:'#94a3b8'}}>Ads are disabled in this environment</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
