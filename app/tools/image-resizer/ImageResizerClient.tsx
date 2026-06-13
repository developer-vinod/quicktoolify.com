'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const PRESETS = [
  { label: 'Instagram Post',    w: 1080, h: 1080, icon: '📷' },
  { label: 'Instagram Story',   w: 1080, h: 1920, icon: '📱' },
  { label: 'Facebook Cover',    w: 851,  h: 315,  icon: '👥' },
  { label: 'Twitter Banner',    w: 1500, h: 500,  icon: '🐦' },
  { label: 'YouTube Thumbnail', w: 1280, h: 720,  icon: '▶️' },
  { label: 'LinkedIn Cover',    w: 1584, h: 396,  icon: '💼' },
  { label: 'HD (1920×1080)',    w: 1920, h: 1080, icon: '🖥️' },
  { label: 'HD Square',        w: 1080, h: 1080, icon: '⬛' },
  { label: '4K (3840×2160)',   w: 3840, h: 2160, icon: '✨' },
  { label: 'Thumbnail (300×300)', w: 300, h: 300, icon: '🖼️' },
  { label: 'Web Banner (728×90)', w: 728, h: 90,  icon: '📢' },
  { label: 'A4 Print (2480×3508)', w: 2480, h: 3508, icon: '📄' },
]

export default function ImageResizerClient() {
  const router = useRouter()
  const [isDragOver, setIsDragOver]   = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview]         = useState<string | null>(null)
  const [error, setError]             = useState<string | null>(null)
  const [imgW, setImgW]               = useState(0)   // original width
  const [imgH, setImgH]               = useState(0)   // original height
  const [width, setWidth]             = useState('')
  const [height, setHeight]           = useState('')
  const [lockRatio, setLockRatio]     = useState(true)
  const [quality, setQuality]         = useState(92)
  const [outputFmt, setOutputFmt]     = useState<'jpg'|'png'|'webp'>('jpg')
  const [activePreset, setActivePreset] = useState<string | null>(null)
  const ratioRef = useRef(1)

  const handleFile = useCallback((file: File) => {
    setError(null)
    const ok = ['image/png','image/jpeg','image/jpg','image/webp']
    if (!ok.includes(file.type)) { setError('Only PNG, JPG, WebP are supported.'); return }
    if (file.size > 20 * 1024 * 1024) { setError('Max file size is 20MB.'); return }
    setSelectedFile(file)
    const url = URL.createObjectURL(file)
    setPreview(url)
    const img = new Image()
    img.onload = () => {
      setImgW(img.naturalWidth)
      setImgH(img.naturalHeight)
      setWidth(String(img.naturalWidth))
      setHeight(String(img.naturalHeight))
      ratioRef.current = img.naturalWidth / img.naturalHeight
    }
    img.src = url
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0])
  }

  const onWidthChange = (v: string) => {
    setActivePreset(null)
    setWidth(v)
    if (lockRatio && v && !isNaN(Number(v))) {
      setHeight(String(Math.round(Number(v) / ratioRef.current)))
    }
  }

  const onHeightChange = (v: string) => {
    setActivePreset(null)
    setHeight(v)
    if (lockRatio && v && !isNaN(Number(v))) {
      setWidth(String(Math.round(Number(v) * ratioRef.current)))
    }
  }

  const applyPreset = (p: typeof PRESETS[0]) => {
    setActivePreset(p.label)
    setWidth(String(p.w))
    setHeight(String(p.h))
  }

  const handleProcess = () => {
    if (!selectedFile) return
    const w = parseInt(width) || imgW
    const h = parseInt(height) || imgH
    if (w < 1 || h < 1 || w > 8000 || h > 8000) {
      setError('Width and height must be between 1 and 8000 pixels.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('qt_file_data',   reader.result as string)
      sessionStorage.setItem('qt_file_name',   selectedFile.name)
      sessionStorage.setItem('qt_file_size',   String(selectedFile.size))
      sessionStorage.setItem('qt_file_type',   selectedFile.type)
      sessionStorage.setItem('qt_tool_name',   'Image Resizer')
      sessionStorage.setItem('qt_tool_slug',   'image-resizer')
      sessionStorage.setItem('qt_output_ext',  outputFmt)
      sessionStorage.setItem('qt_tool_path',   '/tools/image-resizer')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      // Custom resize params
      sessionStorage.setItem('qt_resize_w',    String(w))
      sessionStorage.setItem('qt_resize_h',    String(h))
      sessionStorage.setItem('qt_quality',     String(quality))
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(selectedFile)
  }

  const scalePct = imgW > 0
    ? Math.round((parseInt(width) || imgW) / imgW * 100)
    : 100

  return (
    <section className="uploader-section">
      {!selectedFile ? (
        <>
          <div
            className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
            onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
          >
            <div className="uploader-icon-wrap">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </div>
            <h3 className="uploader-title">Upload Your Image</h3>
            <p className="uploader-subtitle">Drag &amp; drop your image here or click to browse</p>
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleChange} className="uploader-input" id="resizer-upload"/>
            <label htmlFor="resizer-upload" className="uploader-btn" style={{ background: 'linear-gradient(135deg,#2563eb,#1d4ed8)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Choose Image File
            </label>
            <p className="uploader-maxsize">Supports PNG, JPG, WebP · Max 20MB</p>
          </div>
          {error && <p className="uploader-error">{error}</p>}
        </>
      ) : (
        <div className="resizer-layout">

          {/* ── Left: Preview ── */}
          <div className="resizer-preview-col">
            <div className="resizer-preview-box">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview!} alt="Preview" className="resizer-preview-img"/>
              <div className="resizer-preview-badge">
                {imgW} × {imgH}px · {selectedFile.name}
              </div>
            </div>
            <button className="uploader-change-btn" style={{marginTop:'0.7rem'}} onClick={() => { setSelectedFile(null); setPreview(null); setActivePreset(null) }}>
              ← Choose different image
            </button>
          </div>

          {/* ── Right: Controls ── */}
          <div className="resizer-controls-col">

            {/* Dimensions */}
            <div className="resizer-card">
              <h4 className="resizer-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
                Custom Dimensions
              </h4>
              <div className="resizer-dim-row">
                <div className="resizer-dim-input">
                  <label>Width (px)</label>
                  <input
                    type="number" min="1" max="8000"
                    value={width}
                    onChange={e => onWidthChange(e.target.value)}
                    className="resizer-input"
                    placeholder="Width"
                  />
                </div>

                {/* Lock button */}
                <button
                  className={`resizer-lock-btn ${lockRatio ? 'resizer-lock-active' : ''}`}
                  onClick={() => setLockRatio(l => !l)}
                  title={lockRatio ? 'Aspect ratio locked' : 'Aspect ratio unlocked'}
                >
                  {lockRatio ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 019.9-1"/></svg>
                  )}
                </button>

                <div className="resizer-dim-input">
                  <label>Height (px)</label>
                  <input
                    type="number" min="1" max="8000"
                    value={height}
                    onChange={e => onHeightChange(e.target.value)}
                    className="resizer-input"
                    placeholder="Height"
                  />
                </div>
              </div>

              {/* Scale info */}
              {imgW > 0 && (
                <div className="resizer-scale-info">
                  <span className={`resizer-scale-badge ${scalePct > 100 ? 'rsb-up' : scalePct < 100 ? 'rsb-down' : 'rsb-same'}`}>
                    {scalePct > 100 ? '⬆' : scalePct < 100 ? '⬇' : '='} {scalePct}%
                  </span>
                  <span className="resizer-scale-text">
                    {width} × {height} px · {outputFmt.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {/* Quality + Format */}
            <div className="resizer-card">
              <h4 className="resizer-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></svg>
                Output Settings
              </h4>
              <div className="resizer-settings-row">
                <div className="resizer-fmt-group">
                  <label className="resizer-setting-label">Format</label>
                  <div className="resizer-fmt-btns">
                    {(['jpg','png','webp'] as const).map(f => (
                      <button key={f} className={`resizer-fmt-btn ${outputFmt === f ? 'resizer-fmt-active' : ''}`} onClick={() => setOutputFmt(f)}>
                        {f.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="resizer-quality-group">
                  <label className="resizer-setting-label">Quality: <strong>{quality}%</strong></label>
                  <input
                    type="range" min="10" max="100" step="5"
                    value={quality}
                    onChange={e => setQuality(Number(e.target.value))}
                    className="resizer-quality-slider"
                    style={{ '--q': `${quality}%` } as React.CSSProperties}
                  />
                  <div className="resizer-quality-labels">
                    <span>Smaller</span><span>Best Quality</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Presets */}
            <div className="resizer-card">
              <h4 className="resizer-card-title">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
                Social Media Presets
              </h4>
              <div className="resizer-presets-grid">
                {PRESETS.map(p => (
                  <button
                    key={p.label}
                    className={`resizer-preset-btn ${activePreset === p.label ? 'resizer-preset-active' : ''}`}
                    onClick={() => applyPreset(p)}
                  >
                    <span className="rpb-icon">{p.icon}</span>
                    <span className="rpb-label">{p.label}</span>
                    <span className="rpb-size">{p.w}×{p.h}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Process button */}
            {error && <p className="uploader-error">{error}</p>}
            <button
              className="resizer-process-btn"
              onClick={handleProcess}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              Resize to {width} × {height}px
            </button>
          </div>
        </div>
      )}

      {/* Trust badges */}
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
    </section>
  )
}
