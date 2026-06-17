'use client'
import { useEffect, useRef } from 'react'

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between'
}

/**
 * SimpleAdSlots — Native Banner used for ALL positions (top, middle, bottom, between)
 * Native Banner script: https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)

  useEffect(() => {
    const SHOULD_LOAD_ADS = typeof window !== 'undefined' && process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_ENABLE_ADS === 'true'
    if (!SHOULD_LOAD_ADS) return

    const wrap = wrapRef.current
    if (!wrap) return

    const inject = () => {
      if (loaded.current) return
      loaded.current = true

      // Native Banner — create named container div + script
      const containerDiv = document.createElement('div')
      containerDiv.id = 'container-62a04801372140a106e46c78da1dbbcd'
      wrap.appendChild(containerDiv)

      const s = document.createElement('script')
      s.async = true
      s.setAttribute('data-cfasync', 'false')
      s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js'
      wrap.appendChild(s)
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
  }, [position])

  return (
    <div className={`simple-ad-wrap simple-ad-${position}`}>
      <p className="simple-ad-label">Advertisement</p>
      <div
        ref={wrapRef}
        className="simple-ad-native-box"
        style={{ minHeight: 100 }}
      />
    </div>
  )
}
