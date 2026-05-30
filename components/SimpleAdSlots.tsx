'use client'
import { useEffect, useRef } from 'react'

interface SimpleAdSlotsProps {
  position: 'top' | 'middle' | 'bottom' | 'between'
}

/**
 * The correct way to load atOptions-based ads:
 * 1. Create an inline script that sets window.atOptions synchronously
 * 2. Immediately append the invoke.js script after it
 * Both scripts run in order — invoke.js reads atOptions synchronously on load.
 */
export default function SimpleAdSlots({ position }: SimpleAdSlotsProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const inject = () => {
      if (loaded.current) return
      loaded.current = true

      if (position === 'middle') {
        // Native Banner — container ID must match what the script expects
        const s = document.createElement('script')
        s.async = true
        s.setAttribute('data-cfasync', 'false')
        s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js'
        wrap.appendChild(s)
        // The native script auto-creates its own container — no div needed
      } else {
        // 728×90 — MUST set atOptions via inline script first, then invoke.js
        const inlineScript = document.createElement('script')
        inlineScript.textContent = `
          window.atOptions = {
            'key': '4f22110b23539aa8545bdc4af62dbe47',
            'format': 'iframe',
            'height': 90,
            'width': 728,
            'params': {}
          };
        `
        wrap.appendChild(inlineScript)

        const invokeScript = document.createElement('script')
        invokeScript.async = true
        invokeScript.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js'
        wrap.appendChild(invokeScript)
      }
    }

    // IntersectionObserver — load 300px before entering viewport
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

  const isNative = position === 'middle'

  return (
    <div className={`simple-ad-wrap simple-ad-${position}`}>
      <p className="simple-ad-label">Advertisement</p>
      <div
        ref={wrapRef}
        className={isNative ? 'simple-ad-native-box' : 'simple-ad-728-box'}
        style={{ minHeight: isNative ? 100 : 90 }}
      />
    </div>
  )
}
