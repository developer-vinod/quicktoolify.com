'use client'
import { useEffect, useRef } from 'react'

type AdType = '728x90' | '300x250' | 'native' | '160x600'

interface ToolAdSlotsProps {
  type: AdType
  className?: string
}

const AD_CONFIG: Record<AdType, {
  key?: string
  src: string
  height: number
  width: number
  isNative?: boolean
}> = {
  '728x90': {
    // Replaced with Native Banner — higher CPM
    src: 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js',
    height: 100, width: 0, isNative: true,
  },
  '300x250': {
    key: 'e47928d3c730444390ade2bdbbd2ba07',
    src: 'https://verticallysaturate.com/e47928d3c730444390ade2bdbbd2ba07/invoke.js',
    height: 250, width: 300,
  },
  '160x600': {
    key: 'a3ca3f48e5849a4068fb64286f5619be',
    src: 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js',
    height: 600, width: 160,
  },
  'native': {
    src: 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js',
    height: 100, width: 0, isNative: true,
  },
}

export default function ToolAdSlots({ type, className = '' }: ToolAdSlotsProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)
  const SHOULD_LOAD_ADS = typeof window !== 'undefined' && process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true'

  useEffect(() => {
    if (!SHOULD_LOAD_ADS) return

    const wrap = wrapRef.current
    if (!wrap) return

    const inject = () => {
      if (loaded.current) return
      loaded.current = true

      const cfg = AD_CONFIG[type]

      if (cfg.isNative) {
        // Native — script auto-creates its own container
        const s = document.createElement('script')
        s.async = true
        s.setAttribute('data-cfasync', 'false')
        s.src = cfg.src
        wrap.appendChild(s)
      } else {
        // Inline script sets atOptions SYNCHRONOUSLY before invoke.js runs
        const inline = document.createElement('script')
        inline.textContent = `
          window.atOptions = {
            'key': '${cfg.key}',
            'format': 'iframe',
            'height': ${cfg.height},
            'width': ${cfg.width},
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

  return (
    <div className={`tad-wrap ${sizeClass[type]} ${className}`}>
      <p className="tad-label">Advertisement</p>
      <div
        ref={wrapRef}
        className="tad-container"
        style={{ minHeight: AD_CONFIG[type].height }}
      >
        {!SHOULD_LOAD_ADS && (
          <div className="tad-placeholder" style={{width: AD_CONFIG[type].width || '100%', height: AD_CONFIG[type].height, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', background: '#f8f9fc', borderRadius: 8}}>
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
