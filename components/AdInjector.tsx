"use client"

import { useEffect, useRef } from 'react'

type Props = { html: string; id?: string }

export default function AdInjector({ html, id }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!ref.current) return
    // Insert HTML
    ref.current.innerHTML = html
    // Re-run any scripts in the injected HTML
    const scripts = Array.from(ref.current.querySelectorAll('script'))
    scripts.forEach((old) => {
      try {
        const s = document.createElement('script')
        // copy attributes
        for (let i = 0; i < old.attributes.length; i++) {
          const a = old.attributes[i]
          s.setAttribute(a.name, a.value)
        }
        // inline script
        if (old.textContent) s.textContent = old.textContent
        old.parentNode?.replaceChild(s, old)
      } catch (e) {
        // ignore
      }
    })
  }, [html])

  return <div id={id} ref={ref} />
}
