"use client"
import React, { useEffect, useRef } from 'react'
import { isAdsEnabled } from './adHelpers'

type Props = {
  adHtml?: string
  className?: string
  ariaLabel?: string
}

export default function NativeBannerAd({ adHtml = '', className = '', ariaLabel = 'Sponsored content' }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const enabled = isAdsEnabled()

  useEffect(() => {
    if (!enabled || !ref.current) return
    if (!adHtml) return

    // Inject HTML and re-run any inline scripts so ad network snippets can execute
    ref.current.innerHTML = adHtml
    const scripts = Array.from(ref.current.querySelectorAll('script'))
    scripts.forEach((oldScript) => {
      const newScript = document.createElement('script')
      Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value))
      newScript.text = oldScript.text
      oldScript.parentNode?.replaceChild(newScript, oldScript)
    })
  }, [enabled, adHtml])

  if (!enabled) {
    return (
      <div className={`native-banner native-banner--placeholder ${className}`} role="region" aria-label={ariaLabel}>
        <div className="native-banner__inner">
          <div className="native-banner__label">Ad space</div>
          <div className="native-banner__cta">Promote here — contact us</div>
        </div>
      </div>
    )
  }

  return (
    <div className={`native-banner ${className}`} role="region" aria-label={ariaLabel} ref={ref} />
  )
}
