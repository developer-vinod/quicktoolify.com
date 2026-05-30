'use client'
import { useEffect, useRef } from 'react'

export default function StickySkyscraper() {
  const leftRef  = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
  const leftLoaded  = useRef(false)
  const rightLoaded = useRef(false)

  useEffect(() => {
    const inject = (el: HTMLDivElement | null, loadedRef: React.MutableRefObject<boolean>) => {
      if (!el || loadedRef.current) return
      loadedRef.current = true

      // Inline script sets atOptions synchronously
      const inline = document.createElement('script')
      inline.textContent = `
        window.atOptions = {
          'key': 'a3ca3f48e5849a4068fb64286f5619be',
          'format': 'iframe',
          'height': 600,
          'width': 160,
          'params': {}
        };
      `
      el.appendChild(inline)

      const invoke = document.createElement('script')
      invoke.async = true
      invoke.src = 'https://verticallysaturate.com/a3ca3f48e5849a4068fb64286f5619be/invoke.js'
      el.appendChild(invoke)
    }

    // Sticky ads are always visible — load immediately
    inject(leftRef.current, leftLoaded)
    inject(rightRef.current, rightLoaded)
  }, [])

  return (
    <>
      <div className="sky-wrap sky-left" aria-hidden="true">
        <p className="sky-label">Ad</p>
        <div ref={leftRef} className="sky-container" style={{ minHeight: 600, width: 160 }} />
      </div>
      <div className="sky-wrap sky-right" aria-hidden="true">
        <p className="sky-label">Ad</p>
        <div ref={rightRef} className="sky-container" style={{ minHeight: 600, width: 160 }} />
      </div>
    </>
  )
}
