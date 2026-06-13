'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

/* ── Social Media presets ── */
const SOCIAL_PLATFORMS: Record<string, { label: string; presets: { label: string; w: number; h: number }[] }> = {
  facebook: {
    label: 'Facebook',
    presets: [
      { label: 'Profile Photo (170×170)',    w: 170,  h: 170  },
      { label: 'Cover Photo (851×315)',      w: 851,  h: 315  },
      { label: 'Post (1200×630)',            w: 1200, h: 630  },
      { label: 'Story (1080×1920)',          w: 1080, h: 1920 },
      { label: 'Event Cover (1920×1080)',    w: 1920, h: 1080 },
    ],
  },
  instagram: {
    label: 'Instagram',
    presets: [
      { label: 'Square Post (1080×1080)',    w: 1080, h: 1080 },
      { label: 'Portrait Post (1080×1350)',  w: 1080, h: 1350 },
      { label: 'Landscape Post (1080×608)', w: 1080, h: 608  },
      { label: 'Story (1080×1920)',          w: 1080, h: 1920 },
      { label: 'Profile Photo (320×320)',    w: 320,  h: 320  },
    ],
  },
  twitter: {
    label: 'Twitter / X',
    presets: [
      { label: 'Profile Photo (400×400)',    w: 400,  h: 400  },
      { label: 'Header (1500×500)',          w: 1500, h: 500  },
      { label: 'In-Stream Photo (1600×900)', w: 1600, h: 900  },
    ],
  },
  youtube: {
    label: 'YouTube',
    presets: [
      { label: 'Thumbnail (1280×720)',       w: 1280, h: 720  },
      { label: 'Channel Art (2560×1440)',    w: 2560, h: 1440 },
      { label: 'Profile Photo (800×800)',    w: 800,  h: 800  },
    ],
  },
  linkedin: {
    label: 'LinkedIn',
    presets: [
      { label: 'Profile Photo (400×400)',    w: 400,  h: 400  },
      { label: 'Cover Photo (1584×396)',     w: 1584, h: 396  },
      { label: 'Post Image (1200×627)',      w: 1200, h: 627  },
    ],
  },
  pinterest: {
    label: 'Pinterest',
    presets: [
      { label: 'Pin (1000×1500)',            w: 1000, h: 1500 },
      { label: 'Profile Photo (165×165)',    w: 165,  h: 165  },
      { label: 'Board Cover (222×150)',      w: 222,  h: 150  },
    ],
  },
  whatsapp: {
    label: 'WhatsApp',
    presets: [
      { label: 'Profile Photo (500×500)',    w: 500,  h: 500  },
      { label: 'Status (1080×1920)',         w: 1080, h: 1920 },
    ],
  },
}

type Tab = 'bysize' | 'percentage' | 'social'
type Unit = 'px' | 'cm' | 'inch'
type SizeUnit = 'KB' | 'MB'

const PX_PER_CM   = 37.7953
const PX_PER_INCH = 96

function toPx(val: number, unit: Unit) {
  if (unit === 'cm')   return Math.round(val * PX_PER_CM)
  if (unit === 'inch') return Math.round(val * PX_PER_INCH)
  return Math.round(val)
}

function fromPx(px: number, unit: Unit) {
  if (unit === 'cm')   return +(px / PX_PER_CM).toFixed(2)
  if (unit === 'inch') return +(px / PX_PER_INCH).toFixed(2)
  return px
}

export default function ImageResizerClient() {
  const router = useRouter()

  /* file state */
  const [isDragOver, setIsDragOver]     = useState(false)
  const [file, setFile]                 = useState<File | null>(null)
  const [preview, setPreview]           = useState<string | null>(null)
  const [origW, setOrigW]               = useState(0)
  const [origH, setOrigH]               = useState(0)
  const [error, setError]               = useState<string | null>(null)
  const ratioRef = useRef(1)

  /* resize settings */
  const [tab, setTab]                   = useState<Tab>('bysize')
  const [unit, setUnit]                 = useState<Unit>('px')
  const [width, setWidth]               = useState('')
  const [height, setHeight]             = useState('')
  const [lockRatio, setLockRatio]       = useState(true)
  const [pct, setPct]                   = useState(100)

  /* social media */
  const [platform, setPlatform]         = useState('facebook')
  const [presetIdx, setPresetIdx]       = useState(0)

  /* export settings */
  const [exportOpen, setExportOpen]     = useState(true)
  const [targetSize, setTargetSize]     = useState('')
  const [sizeUnit, setSizeUnit]         = useState<SizeUnit>('KB')
  const [outputFmt, setOutputFmt]       = useState<'jpg'|'png'|'webp'>('jpg')
  const [quality, setQuality]           = useState(92)

  /* ── file handling ── */
  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!['image/png','image/jpeg','image/jpg','image/webp'].includes(f.type)) {
      setError('Only PNG, JPG, WebP files are supported.'); return
    }
    if (f.size > 20 * 1024 * 1024) { setError('Max file size is 20MB.'); return }
    setFile(f)
    const url = URL.createObjectURL(f)
    setPreview(url)
    const img = new Image()
    img.onload = () => {
      setOrigW(img.naturalWidth)
      setOrigH(img.naturalHeight)
      ratioRef.current = img.naturalWidth / img.naturalHeight
      setWidth(String(fromPx(img.naturalWidth, unit)))
      setHeight(String(fromPx(img.naturalHeight, unit)))
    }
    img.src = url
  }, [unit])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  /* ── dimension helpers ── */
  const onWidthChange = (v: string) => {
    setWidth(v)
    if (lockRatio && v && !isNaN(Number(v))) {
      const wPx = toPx(Number(v), unit)
      setHeight(String(fromPx(Math.round(wPx / ratioRef.current), unit)))
    }
  }
  const onHeightChange = (v: string) => {
    setHeight(v)
    if (lockRatio && v && !isNaN(Number(v))) {
      const hPx = toPx(Number(v), unit)
      setWidth(String(fromPx(Math.round(hPx * ratioRef.current), unit)))
    }
  }
  const onUnitChange = (u: Unit) => {
    const wPx = toPx(Number(width) || origW, unit)
    const hPx = toPx(Number(height) || origH, unit)
    setUnit(u)
    setWidth(String(fromPx(wPx, u)))
    setHeight(String(fromPx(hPx, u)))
  }

  /* apply social preset */
  const applySocialPreset = (pIdx: number, plat: string) => {
    const p = SOCIAL_PLATFORMS[plat].presets[pIdx]
    setPresetIdx(pIdx)
    setWidth(String(fromPx(p.w, unit)))
    setHeight(String(fromPx(p.h, unit)))
  }

  /* ── compute final W/H in px ── */
  const getFinalDims = () => {
    if (tab === 'percentage') {
      return { w: Math.round(origW * pct / 100), h: Math.round(origH * pct / 100) }
    }
    if (tab === 'social') {
      const p = SOCIAL_PLATFORMS[platform].presets[presetIdx]
      return { w: p.w, h: p.h }
    }
    return {
      w: toPx(Number(width) || origW, unit),
      h: toPx(Number(height) || origH, unit),
    }
  }

  /* ── process ── */
  const handleProcess = () => {
    if (!file) return
    const { w, h } = getFinalDims()
    if (w < 1 || h < 1 || w > 8000 || h > 8000) {
      setError('Dimensions must be between 1 and 8000 px.'); return
    }
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('qt_file_data',   reader.result as string)
      sessionStorage.setItem('qt_file_name',   file.name)
      sessionStorage.setItem('qt_file_size',   String(file.size))
      sessionStorage.setItem('qt_file_type',   file.type)
      sessionStorage.setItem('qt_tool_name',   'Image Resizer')
      sessionStorage.setItem('qt_tool_slug',   'image-resizer')
      sessionStorage.setItem('qt_output_ext',  outputFmt)
      sessionStorage.setItem('qt_tool_path',   '/tools/image-resizer')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.setItem('qt_resize_w',    String(w))
      sessionStorage.setItem('qt_resize_h',    String(h))
      sessionStorage.setItem('qt_quality',     String(quality))
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(file)
  }

  const { w: finalW, h: finalH } = file ? getFinalDims() : { w: 0, h: 0 }

  /* ══════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════ */
  if (!file) {
    return (
      <section className="uploader-section">
        <div
          className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
        >
          <div className="uploader-icon-wrap">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          <h3 className="uploader-title">Upload Your Image</h3>
          <p className="uploader-subtitle">Drag &amp; drop your image here or click to browse</p>
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} className="uploader-input" id="resizer-upload"/>
          <label htmlFor="resizer-upload" className="uploader-btn" style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose Image File
          </label>
          <p className="uploader-maxsize">Supports PNG, JPG, WebP · Max 20MB</p>
        </div>
        {error && <p className="uploader-error">{error}</p>}
        <TrustBadges />
      </section>
    )
  }

  return (
    <section className="uploader-section">
      <div className="rs-layout">

        {/* ── LEFT: Image Preview ── */}
        <div className="rs-preview-col">
          <div className="rs-preview-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview!} alt="Preview" className="rs-preview-img"/>
            <div className="rs-preview-info">
              <span className="rs-pi-badge">Original: {origW} × {origH} px</span>
              {file && <span className="rs-pi-name">{file.name}</span>}
            </div>
          </div>
          {finalW > 0 && (
            <div className="rs-output-preview">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              <span>Output: <strong>{finalW} × {finalH} px</strong> · {outputFmt.toUpperCase()}</span>
            </div>
          )}
          <button className="uploader-change-btn" style={{marginTop:'0.6rem'}} onClick={() => { setFile(null); setPreview(null) }}>
            ← Choose different image
          </button>
        </div>

        {/* ── RIGHT: Settings ── */}
        <div className="rs-settings-col">

          {/* ═══ RESIZE SETTINGS ═══ */}
          <div className="rs-section">
            <h3 className="rs-section-title">Resize Settings</h3>

            {/* Tab switcher */}
            <div className="rs-tabs">
              {(['bysize','percentage','social'] as Tab[]).map(t => (
                <button key={t} className={`rs-tab ${tab === t ? 'rs-tab-active' : ''}`} onClick={() => setTab(t)}>
                  {t === 'bysize' ? 'By Size' : t === 'percentage' ? 'As Percentage' : 'Social Media'}
                </button>
              ))}
            </div>

            {/* Tab: By Size */}
            {tab === 'bysize' && (
              <div className="rs-bysize">
                <div className="rs-wh-row">
                  <div className="rs-field">
                    <label className="rs-label">Width</label>
                    <input className="rs-input" type="number" min="1" placeholder="Enter Width"
                      value={width} onChange={e => onWidthChange(e.target.value)}/>
                  </div>
                  <div className="rs-field">
                    <div className="rs-label-row">
                      <label className="rs-label">Height</label>
                      {/* Unit selector */}
                      <select className="rs-unit-select" value={unit} onChange={e => onUnitChange(e.target.value as Unit)}>
                        <option value="px">px</option>
                        <option value="cm">cm</option>
                        <option value="inch">inch</option>
                      </select>
                    </div>
                    <input className="rs-input" type="number" min="1" placeholder="Enter Height"
                      value={height} onChange={e => onHeightChange(e.target.value)}/>
                  </div>
                </div>
                <label className="rs-checkbox-label">
                  <input type="checkbox" checked={lockRatio} onChange={e => setLockRatio(e.target.checked)} className="rs-checkbox"/>
                  Lock Aspect Ratio
                </label>
              </div>
            )}

            {/* Tab: As Percentage */}
            {tab === 'percentage' && (
              <div className="rs-pct-tab">
                <label className="rs-label">Size</label>
                <div className="rs-pct-slider-wrap">
                  <input type="range" min="1" max="200" value={pct}
                    onChange={e => setPct(Number(e.target.value))}
                    className="rs-pct-slider"
                    style={{ '--pct': `${Math.min(pct/2, 100)}%` } as React.CSSProperties}
                  />
                  <span className="rs-pct-val">{pct}%</span>
                </div>
                <p className="rs-pct-desc">
                  Make my image {pct}% of original size
                  <select className="rs-unit-select" style={{marginLeft:'0.5rem'}} value={unit} onChange={e => setUnit(e.target.value as Unit)}>
                    <option value="px">px</option>
                    <option value="cm">cm</option>
                    <option value="inch">inch</option>
                  </select>
                </p>
                {origW > 0 && (
                  <div className="rs-pct-result">
                    {Math.round(origW * pct / 100)} × {Math.round(origH * pct / 100)} px
                  </div>
                )}
              </div>
            )}

            {/* Tab: Social Media */}
            {tab === 'social' && (
              <div className="rs-social-tab">
                <div className="rs-field">
                  <label className="rs-label">Choose the Social Media Platform</label>
                  <select className="rs-select" value={platform} onChange={e => { setPlatform(e.target.value); setPresetIdx(0); applySocialPreset(0, e.target.value) }}>
                    {Object.entries(SOCIAL_PLATFORMS).map(([k, v]) => (
                      <option key={k} value={k}>{v.label}</option>
                    ))}
                  </select>
                </div>
                <div className="rs-field">
                  <label className="rs-label">Preset Type</label>
                  <select className="rs-select" value={presetIdx} onChange={e => applySocialPreset(Number(e.target.value), platform)}>
                    {SOCIAL_PLATFORMS[platform].presets.map((p, i) => (
                      <option key={i} value={i}>{p.label}</option>
                    ))}
                  </select>
                </div>
                {/* Show W/H from selected preset */}
                <div className="rs-wh-row">
                  <div className="rs-field">
                    <label className="rs-label">Width</label>
                    <input className="rs-input rs-input-readonly" readOnly
                      value={SOCIAL_PLATFORMS[platform].presets[presetIdx].w}/>
                  </div>
                  <div className="rs-field">
                    <label className="rs-label">Height</label>
                    <input className="rs-input rs-input-readonly" readOnly
                      value={SOCIAL_PLATFORMS[platform].presets[presetIdx].h}/>
                  </div>
                </div>
                <label className="rs-checkbox-label">
                  <input type="checkbox" checked={lockRatio} onChange={e => setLockRatio(e.target.checked)} className="rs-checkbox"/>
                  Lock Aspect Ratio
                </label>
              </div>
            )}
          </div>

          {/* ═══ EXPORT SETTINGS ═══ */}
          <div className="rs-section">
            <button className="rs-section-toggle" onClick={() => setExportOpen(o => !o)}>
              <h3 className="rs-section-title" style={{margin:0}}>Export Settings</h3>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                style={{ transform: exportOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                <polyline points="18 15 12 9 6 15"/>
              </svg>
            </button>

            {exportOpen && (
              <div className="rs-export-body">
                {/* Target File Size */}
                <div className="rs-field">
                  <label className="rs-label">Target File Size <span className="rs-optional">(optional)</span></label>
                  <div className="rs-size-row">
                    <input className="rs-input" type="number" min="1" placeholder="e.g. 200"
                      value={targetSize} onChange={e => setTargetSize(e.target.value)}/>
                    <select className="rs-unit-select rs-size-unit" value={sizeUnit} onChange={e => setSizeUnit(e.target.value as SizeUnit)}>
                      <option value="KB">KB</option>
                      <option value="MB">MB</option>
                    </select>
                  </div>
                </div>

                {/* Format */}
                <div className="rs-field">
                  <label className="rs-label">Output Format</label>
                  <div className="rs-fmt-btns">
                    {(['jpg','png','webp'] as const).map(f => (
                      <button key={f} className={`rs-fmt-btn ${outputFmt === f ? 'rs-fmt-active' : ''}`} onClick={() => setOutputFmt(f)}>
                        {f.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quality */}
                <div className="rs-field">
                  <label className="rs-label">Quality: <strong>{quality}%</strong></label>
                  <div className="rs-pct-slider-wrap">
                    <input type="range" min="10" max="100" step="5" value={quality}
                      onChange={e => setQuality(Number(e.target.value))}
                      className="rs-pct-slider"
                      style={{ '--pct': `${(quality - 10) / 90 * 100}%` } as React.CSSProperties}
                    />
                    <span className="rs-pct-val">{quality}%</span>
                  </div>
                  <div className="rs-quality-labels"><span>Smaller</span><span>Best Quality</span></div>
                </div>
              </div>
            )}
          </div>

          {/* ═══ PROCESS BUTTON ═══ */}
          {error && <p className="uploader-error">{error}</p>}
          <button className="rs-process-btn" onClick={handleProcess}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            Resize Image {finalW > 0 ? `→ ${finalW}×${finalH}px` : ''}
          </button>
        </div>
      </div>

      <TrustBadges />
    </section>
  )
}

function TrustBadges() {
  return (
    <div className="uploader-trust-row">
      <div className="uploader-trust-item">
        <div className="uti-icon uti-green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div><p className="uti-title">Secure Processing</p><p className="uti-desc">Runs entirely in your browser — never uploaded</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon uti-blue">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
        </div>
        <div><p className="uti-title">Pixel-Perfect</p><p className="uti-desc">Exact dimensions with aspect ratio lock</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon uti-red">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg>
        </div>
        <div><p className="uti-title">100% Private</p><p className="uti-desc">Image stays on your device, auto-cleared after</p></div>
      </div>
    </div>
  )
}
