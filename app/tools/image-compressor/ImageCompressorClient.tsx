'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

type OutputFmt = 'jpg' | 'png' | 'webp'

export default function ImageCompressorClient() {
  const router = useRouter()
  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [origW, setOrigW] = useState(0)
  const [origH, setOrigH] = useState(0)
  const [error, setError] = useState<string | null>(null)

  // Compression settings
  const [quality, setQuality] = useState(80)
  const [outputFmt, setOutputFmt] = useState<OutputFmt>('jpg')
  const [targetKB, setTargetKB] = useState('')
  const [targetUnit, setTargetUnit] = useState<'KB' | 'MB'>('KB')

  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(f.type)) {
      setError('Only PNG, JPG, WebP files are supported.'); return
    }
    if (f.size > 20 * 1024 * 1024) { setError('Max file size is 20MB.'); return }
    setFile(f)
    const url = URL.createObjectURL(f)
    setPreview(url)
    const img = new Image()
    img.onload = () => { setOrigW(img.naturalWidth); setOrigH(img.naturalHeight) }
    img.src = url
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const estSize = file
    ? Math.round((file.size / 1024) * (quality / 100))
    : 0

  const savings = file && estSize
    ? Math.round(100 - (estSize / (file.size / 1024)) * 100)
    : 0

  const handleProcess = () => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('qt_file_data',   reader.result as string)
      sessionStorage.setItem('qt_file_name',   file.name)
      sessionStorage.setItem('qt_file_size',   String(file.size))
      sessionStorage.setItem('qt_file_type',   file.type)
      sessionStorage.setItem('qt_tool_name',   'Image Compressor')
      sessionStorage.setItem('qt_tool_slug',   'image-compressor')
      sessionStorage.setItem('qt_output_ext',  outputFmt)
      sessionStorage.setItem('qt_tool_path',   '/tools/image-compressor')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.setItem('qt_quality',     String(quality))
      if (targetKB) {
        const bytes = targetUnit === 'MB'
          ? parseFloat(targetKB) * 1024 * 1024
          : parseFloat(targetKB) * 1024
        sessionStorage.setItem('qt_target_bytes', String(Math.round(bytes)))
      } else {
        sessionStorage.removeItem('qt_target_bytes')
      }
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(file)
  }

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
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>
          <h3 className="uploader-title">Upload Image to Compress</h3>
          <p className="uploader-subtitle">Drag &amp; drop your JPG, PNG or WebP here or click to browse</p>
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} className="uploader-input" id="comp-upload"/>
          <label htmlFor="comp-upload" className="uploader-btn" style={{ background: 'linear-gradient(135deg,#16a34a,#15803d)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose Image File
          </label>
          <p className="uploader-maxsize">Supports PNG, JPG, WebP Â· Max 20MB</p>
        </div>
        {error && <p className="uploader-error">{error}</p>}
        <TrustBadges />
      </section>
    )
  }

  return (
    <section className="uploader-section">
      <div className="ic-layout">

        {/* LEFT: Preview */}
        <div className="ic-preview-col">
          <p className="rs-preview-label">Preview</p>
          <div className="ic-preview-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview!} alt="Uploaded image preview — Image Compressor" className="ic-preview-img"/>
            <div className="ic-preview-info">
              <span>{origW} Ã— {origH}px Â· {(file.size / 1024).toFixed(0)} KB</span>
            </div>
          </div>

          {/* Estimated output */}
          <div className="ic-estimate-card">
            <div className="ic-est-row">
              <div className="ic-est-item">
                <span className="ic-est-label">Original</span>
                <span className="ic-est-val ic-est-orig">{(file.size / 1024).toFixed(0)} KB</span>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              <div className="ic-est-item">
                <span className="ic-est-label">Estimated</span>
                <span className="ic-est-val ic-est-new">~{estSize} KB</span>
              </div>
            </div>
            <div className="ic-savings-bar-wrap">
              <div className="ic-savings-bar" style={{ width: `${Math.min(savings, 100)}%` }}/>
            </div>
            <p className="ic-savings-text">~{savings}% smaller than original</p>
          </div>

          <button className="uploader-change-btn" style={{marginTop:'0.5rem',alignSelf:'center'}}
            onClick={() => { setFile(null); setPreview(null) }}>
            â† Choose different image
          </button>
        </div>

        {/* RIGHT: Controls */}
        <div className="ic-controls-col">

          {/* Compression Level */}
          <div className="rs-section">
            <h3 className="rs-section-title">Compression Settings</h3>

            <div className="ic-quality-block">
              <div className="ic-quality-header">
                <label className="rs-label">Compression Level</label>
                <div className="ic-quality-presets">
                  {[
                    { label: 'Low',    q: 90, color: '#16a34a' },
                    { label: 'Medium', q: 75, color: '#d97706' },
                    { label: 'High',   q: 50, color: '#ef4444' },
                    { label: 'Max',    q: 20, color: '#7c3aed' },
                  ].map(p => (
                    <button key={p.label}
                      className={`ic-preset-btn ${quality === p.q ? 'ic-preset-active' : ''}`}
                      style={quality === p.q ? { background: p.color, borderColor: p.color } : {}}
                      onClick={() => setQuality(p.q)}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quality slider */}
              <div className="ic-slider-row">
                <span className="ic-slider-label">Quality</span>
                <div className="rs-pct-slider-wrap">
                  <input type="range" min="10" max="100" step="5" value={quality}
                    onChange={e => setQuality(Number(e.target.value))}
                    className="rs-pct-slider"
                    style={{ '--pct': `${(quality - 10) / 90 * 100}%` } as React.CSSProperties}
                  />
                  <span className="rs-pct-val">{quality}%</span>
                </div>
              </div>
              <div className="ic-slider-hints">
                <span>Max Compression</span><span>Best Quality</span>
              </div>
            </div>

            {/* Output Format */}
            <div className="rs-field" style={{marginTop:'1rem'}}>
              <label className="rs-label">Output Format</label>
              <div className="rs-fmt-btns">
                {(['jpg','png','webp'] as OutputFmt[]).map(f => (
                  <button key={f} className={`rs-fmt-btn ${outputFmt === f ? 'rs-fmt-active' : ''}`}
                    onClick={() => setOutputFmt(f)}>
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
              <p className="ic-fmt-hint">
                {outputFmt === 'jpg' ? 'âœ“ Best for photos. Smallest file size.' :
                 outputFmt === 'png' ? 'âœ“ Lossless. Supports transparency.' :
                 'âœ“ Modern format. 30% smaller than JPG.'}
              </p>
            </div>
          </div>

          {/* Target File Size */}
          <div className="rs-section">
            <h3 className="rs-section-title">Target File Size <span className="rs-optional">(optional)</span></h3>
            <p className="ic-target-desc">Compress to a specific size like 50KB, 100KB, 200KB or 1MB</p>
            <div className="rs-size-row">
              <input className="rs-input" type="number" min="1" placeholder="e.g. 100"
                value={targetKB} onChange={e => setTargetKB(e.target.value)}/>
              <select className="rs-unit-select rs-size-unit" value={targetUnit}
                onChange={e => setTargetUnit(e.target.value as 'KB' | 'MB')}>
                <option value="KB">KB</option>
                <option value="MB">MB</option>
              </select>
            </div>
            {/* Quick target buttons */}
            <div className="ic-target-btns">
              {['50KB','100KB','200KB','500KB','1MB'].map(t => {
                const isKB = t.endsWith('KB')
                const val  = t.replace('KB','').replace('MB','')
                const unit = isKB ? 'KB' : 'MB'
                const active = targetKB === val && targetUnit === unit
                return (
                  <button key={t}
                    className={`ic-target-quick ${active ? 'ic-target-quick-active' : ''}`}
                    onClick={() => { setTargetKB(val); setTargetUnit(unit) }}>
                    {t}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Process button */}
          {error && <p className="uploader-error">{error}</p>}
          <button className="ic-compress-btn" onClick={handleProcess}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/>
            </svg>
            Compress Image â€” Save ~{savings}%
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
        <div><p className="uti-title">Secure Processing</p><p className="uti-desc">Runs in your browser â€” never uploaded</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon uti-blue">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
        </div>
        <div><p className="uti-title">Up to 90% Smaller</p><p className="uti-desc">Smart compression with no visible quality loss</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon uti-red">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg>
        </div>
        <div><p className="uti-title">100% Free</p><p className="uti-desc">No limits, no signup, no watermark ever</p></div>
      </div>
    </div>
  )
}
