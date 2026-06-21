"use client"
import React, { useEffect, useRef } from 'react'
import { isAdsEnabled, isNativeBannerEnabled, getNativeAdHtml } from './adHelpers'

type Props = {
  adHtml?: string
  className?: string
  ariaLabel?: string
  slot?: string
}

export default function NativeBannerAd({ adHtml = '', className = '', ariaLabel = 'Sponsored content', slot }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const enabled = isAdsEnabled() && isNativeBannerEnabled()

  useEffect(() => {
    if (!enabled || !ref.current) return
    // if no adHtml passed, try client-side provider
    let html = adHtml
    if (!html) html = getNativeAdHtml(slot)
    if (!html) return

    // Inject HTML and re-run any inline scripts so ad network snippets can execute
    ref.current.innerHTML = html
    const scripts = Array.from(ref.current.querySelectorAll('script'))
    scripts.forEach((oldScript) => {
      const newScript = document.createElement('script')
      Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value))
      newScript.text = oldScript.text
      oldScript.parentNode?.replaceChild(newScript, oldScript)
    })
  }, [enabled, adHtml, slot])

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
