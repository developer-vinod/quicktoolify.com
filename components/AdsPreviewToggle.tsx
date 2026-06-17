"use client"
import { useEffect, useState } from 'react'
import { isAdsEnabled, enableAdsPreview, disableAdsPreview } from './adHelpers'

export default function AdsPreviewToggle() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    setEnabled(isAdsEnabled())
  }, [])

  if (process.env.NODE_ENV === 'production') return null

  return (
    <div style={{position:'fixed', right:12, bottom:12, zIndex:9999}}>
      {enabled ? (
        <button
          onClick={() => { disableAdsPreview(); setEnabled(false); window.location.reload() }}
          style={{background:'#ef4444', color:'#fff', borderRadius:8, padding:'8px 12px', border:'none'}}
        >Disable Ads Preview</button>
      ) : (
        <button
          onClick={() => { enableAdsPreview(); setEnabled(true); window.location.reload() }}
          style={{background:'#06b6d4', color:'#fff', borderRadius:8, padding:'8px 12px', border:'none'}}
        >Enable Ads Preview</button>
      )}
    </div>
  )
}
