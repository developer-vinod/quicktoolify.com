"use client"
import { useEffect, useRef, useState } from 'react'
import { isAdsEnabled } from './adHelpers'
import { AD_PROVIDERS, computeSkyscraperOffset, getProvider } from './adProviders'

/* Helper function to inject fresh ad script */
function injectFreshSkyscraperAd(el: HTMLDivElement, side: 'left' | 'right') {
  if (!el) return
  // Clear previous ad
  el.innerHTML = ''
  
  const provider = getProvider('160x600')
  if (!provider) return
  
  const uniqueVar = `atOptions_${side}_${Date.now()}`
  
  const inline = document.createElement('script')
  inline.textContent = `
    window.${uniqueVar} = {
      'key': '${provider.key}',
      'format': 'iframe',
      'height': ${provider.height},
      'width': ${provider.width},
      'params': {}
    };
    window.atOptions = window.${uniqueVar};
  `
  el.appendChild(inline)
  
  const invoke = document.createElement('script')
  invoke.async = true
  invoke.src = provider.src
  el.appendChild(invoke)
}

export default function StickySkyscraper() {
  const leftRef   = useRef<HTMLDivElement>(null)
  const rightRef  = useRef<HTMLDivElement>(null)
  const [leftIndex, setLeftIndex] = useState(0)
  const [rightIndex, setRightIndex] = useState(0)

  // Fast-cycling for both ads (every 3 seconds)
  useEffect(() => {
    const leftInterval = setInterval(() => {
      setLeftIndex(prev => (prev + 1) % 10)
    }, 3000)
    
    const rightInterval = setInterval(() => {
      setRightIndex(prev => (prev + 1) % 10)
    }, 3000)
    
    return () => {
      clearInterval(leftInterval)
      clearInterval(rightInterval)
    }
  }, [])

  // Re-inject ad when index changes
  useEffect(() => {
    if (leftRef.current && isAdsEnabled()) {
      injectFreshSkyscraperAd(leftRef.current, 'left')
    }
  }, [leftIndex])
  
  useEffect(() => {
    if (rightRef.current && isAdsEnabled()) {
      injectFreshSkyscraperAd(rightRef.current, 'right')
    }
  }, [rightIndex])

  // Positioning logic (unchanged)
  useEffect(() => {
    const updatePosition = () => {
      const leftWrap = (leftRef.current && leftRef.current.parentElement)
      const rightWrap = (rightRef.current && rightRef.current.parentElement)
      const offset = computeSkyscraperOffset(window.innerWidth)
      if (leftWrap) leftWrap.style.left = `${offset}px`
      if (rightWrap) rightWrap.style.right = `${offset}px`
    }

    updatePosition()
    window.addEventListener('resize', updatePosition)
    return () => window.removeEventListener('resize', updatePosition)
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
