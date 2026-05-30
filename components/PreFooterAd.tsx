'use client'
import { useEffect, useRef } from 'react'

export default function PreFooterAd() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const loaded  = useRef(false)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return

    const inject = () => {
      if (loaded.current) return
      loaded.current = true

      const inline = document.createElement('script')
      inline.textContent = `
        window.atOptions = {
          'key': '4f22110b23539aa8545bdc4af62dbe47',
          'format': 'iframe',
          'height': 90,
          'width': 728,
          'params': {}
        };
      `
      wrap.appendChild(inline)

      const invoke = document.createElement('script')
      invoke.async = true
      invoke.src = 'https://verticallysaturate.com/4f22110b23539aa8545bdc4af62dbe47/invoke.js'
      wrap.appendChild(invoke)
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
      <div ref={wrapRef} className="prefooter-ad-box" style={{ minHeight: 90 }} />
    </div>
  )
}
