"use client"
import { useEffect, useRef } from 'react'
import { isAdsEnabled } from './adHelpers'
import { AD_PROVIDERS, computeSkyscraperOffset, getProvider } from './adProviders'

export default function StickySkyscraper() {
  const leftRef   = useRef<HTMLDivElement>(null)
  const rightRef  = useRef<HTMLDivElement>(null)
  const rightRef2  = useRef<HTMLDivElement>(null)
  const leftLoaded  = useRef(false)
  const rightLoaded = useRef(false)
  const rightLoaded2 = useRef(false)

  useEffect(() => {
    const SHOULD_LOAD_ADS = isAdsEnabled()

    const inject = (
      el: HTMLDivElement | null,
      loadedRef: React.MutableRefObject<boolean>,
      side: 'left' | 'right'
    ) => {
      if (!SHOULD_LOAD_ADS) return
      if (!el || loadedRef.current) return
      loadedRef.current = true

      // Each ad slot needs its own atOptions set immediately before invoke.js
      const provider = getProvider('160x600')
      if (!provider) return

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
      el.appendChild(inline)

      const invoke = document.createElement('script')
      invoke.async = true
      invoke.src = provider.src
      el.appendChild(invoke)
    }

    if (!SHOULD_LOAD_ADS) return

    // Position wrappers near centered content using computed offset
    const updatePosition = () => {
      const leftWrap = (leftRef.current && leftRef.current.parentElement)
      const rightWrap = (rightRef.current && rightRef.current.parentElement)
      const rightWrap2 = (rightRef2.current && rightRef2.current.parentElement)
      const offset = computeSkyscraperOffset(window.innerWidth)
      if (leftWrap) leftWrap.style.left = `${offset}px`
      if (rightWrap) rightWrap.style.right = `${offset}px`
      if (rightWrap2) rightWrap2.style.right = `calc(${offset}px + 180px)`
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)

    // Small delay so page layout is settled before injecting
    const t = setTimeout(() => {
      inject(leftRef.current,  leftLoaded,  'left')
      // Right ads need staggered offsets so they don't race for atOptions
      setTimeout(() => inject(rightRef.current, rightLoaded, 'right'), 300)
      setTimeout(() => inject(rightRef2.current, rightLoaded2, 'right'), 600)
    }, 500)

    return () => { clearTimeout(t); window.removeEventListener('resize', updatePosition) }
  }, [])

  return (
    <>
      <div className="sky-wrap sky-left" aria-hidden="true">
        <p className="sky-label">Ad</p>
        <div ref={leftRef} className="sky-container">
          {(! (typeof window !== 'undefined' && process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true')) && (
            <div className="sky-placeholder" style={{width:160, height:600, display:'flex', alignItems:'center', justifyContent:'center', background:'#f8f9fc', color:'#64748b', borderRadius:8}}>
              <div style={{textAlign:'center'}}>
                <div style={{fontWeight:600}}>Ad space</div>
                <div style={{fontSize:12, color:'#94a3b8'}}>Enable ads for live creatives</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="sky-wrap sky-right" aria-hidden="true">
        <p className="sky-label">Ad</p>
        <div ref={rightRef} className="sky-container">
          {(! (typeof window !== 'undefined' && process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true')) && (
            <div className="sky-placeholder" style={{width:160, height:600, display:'flex', alignItems:'center', justifyContent:'center', background:'#f8f9fc', color:'#64748b', borderRadius:8}}>
              <div style={{textAlign:'center'}}>
                <div style={{fontWeight:600}}>Ad space</div>
                <div style={{fontSize:12, color:'#94a3b8'}}>Enable ads for live creatives</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="sky-wrap sky-right" style={{right:'calc(100% - 180px)'}} aria-hidden="true">
        <p className="sky-label">Ad</p>
        <div ref={rightRef2} className="sky-container">
          {(! (typeof window !== 'undefined' && process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true')) && (
            <div className="sky-placeholder" style={{width:160, height:600, display:'flex', alignItems:'center', justifyContent:'center', background:'#f8f9fc', color:'#64748b', borderRadius:8}}>
              <div style={{textAlign:'center'}}>
                <div style={{fontWeight:600}}>Ad space</div>
                <div style={{fontSize:12, color:'#94a3b8'}}>Enable ads for live creatives</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
