"use client"
import { useEffect, useRef } from 'react'
import { isAdsEnabled } from './adHelpers'
import { AD_PROVIDERS, computeSkyscraperOffset, getProvider } from './adProviders'

export default function StickySkyscraper() {
  const leftRef   = useRef<HTMLDivElement>(null)
  const rightRef  = useRef<HTMLDivElement>(null)
  const leftLoaded  = useRef(false)
  const rightLoaded = useRef(false)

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

      // Use the components from AdSlots to avoid conflicts
      const provider = getProvider('160x600')
      if (!provider) return

      // Create a unique namespace for each ad to avoid conflicts
      const uniqueVar = `atOptions_${side}`
      
      const inline = document.createElement('script')
      inline.textContent = `
        window.${uniqueVar} = {
          'key': '${provider.key}',
          'format': 'iframe',
          'height': ${provider.height},
          'width': ${provider.width},
          'params': {}
        };
        // Temporarily set window.atOptions for the script load
        window.atOptions = window.${uniqueVar};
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
      const offset = computeSkyscraperOffset(window.innerWidth)
      if (leftWrap) leftWrap.style.left = `${offset}px`
      if (rightWrap) rightWrap.style.right = `${offset}px`
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)

    // Small delay so page layout is settled before injecting
    const t = setTimeout(() => {
      inject(leftRef.current,  leftLoaded,  'left')
      // Inject right ad with a longer delay to ensure left is fully loaded first
      setTimeout(() => inject(rightRef.current, rightLoaded, 'right'), 1000)
    }, 500)

    return () => { clearTimeout(t); window.removeEventListener('resize', updatePosition) }
  }, [])

  return (
    <>
      <div className="sticky-side-ad sticky-left-ad" aria-hidden="true">
        <div ref={leftRef} style={{width:160, height:600, display:'flex', alignItems:'center', justifyContent:'center'}}>
          {(! (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true')) && (
            <div style={{width:160, height:600, display:'flex', alignItems:'center', justifyContent:'center', background:'#f8f9fc', color:'#94a3b8', borderRadius:8}}>
              <div style={{textAlign:'center'}}>
                <div style={{fontWeight:600}}>Ad space</div>
                <div style={{fontSize:12, color:'#94a3b8'}}>Enable ads for live creatives</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="sticky-side-ad sticky-right-ad" aria-hidden="true">
        <div ref={rightRef} style={{width:160, height:600, display:'flex', alignItems:'center', justifyContent:'center'}}>
          {(! (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true')) && (
            <div style={{width:160, height:600, display:'flex', alignItems:'center', justifyContent:'center', background:'#f8f9fc', color:'#94a3b8', borderRadius:8}}>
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