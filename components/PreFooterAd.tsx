'use client'
import { useEffect, useRef } from 'react'

/**
 * PreFooterAd — Native Banner (replaced 728x90)
 * Native Banner: https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js
 */
export default function PreFooterAd() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const inject = () => {
      if (loaded.current) return
      loaded.current = true

      const s = document.createElement('script')
      s.async = true
      s.setAttribute('data-cfasync', 'false')
      s.src = 'https://verticallysaturate.com/62a04801372140a106e46c78da1dbbcd/invoke.js'
      wrap.appendChild(s)
    }

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) { inject(); obs.disconnect() } },
        { rootMargin: '400px' }
      )
      obs.observe(wrap)
      return () => obs.disconnect()
    } else {
      inject()
    }
  }, [])

  return (
    <div className="prefooter-ad-wrap">
      <p className="prefooter-ad-label">Advertisement</p>
      <div ref={wrapRef} className="prefooter-ad-box" style={{ minHeight: 100 }} />
    </div>
  )
}
