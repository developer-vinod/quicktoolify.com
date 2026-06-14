'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

const ACCENT  = '#15803d'
const MAX_MB  = 20

type UpscaleFactor = 2 | 4

const FACTOR_INFO: Record<UpscaleFactor, { label: string; desc: string; badge: string }> = {
  2: { label: '2x Upscale', desc: 'Double resolution — best for most images', badge: '2×' },
  4: { label: '4x Upscale', desc: 'Quadruple resolution — maximum quality boost', badge: '4×' },
}

export default function AiUpscalerClient() {
  const router   = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [isDragOver,   setIsDragOver]   = useState(false)
  const [file,         setFile]         = useState<File | null>(null)
  const [preview,      setPreview]      = useState<string | null>(null)
  const [origW,        setOrigW]        = useState(0)
  const [origH,        setOrigH]        = useState(0)
  const [factor,       setFactor]       = useState<UpscaleFactor>(2)
  const [error,        setError]        = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  /* ── File validation ── */
  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(f.type)) {
      setError('Please upload a JPG, PNG or WebP image.')
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size is ${MAX_MB}MB.`)
      return
    }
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

  /* ── Start processing → go to processing page ── */
  const handleProcess = () => {
    if (!file || isProcessing) return
    setIsProcessing(true)
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('qt_file_data',      reader.result as string)
      sessionStorage.setItem('qt_file_name',      file.name)
      sessionStorage.setItem('qt_file_size',      String(file.size))
      sessionStorage.setItem('qt_file_type',      file.type)
      sessionStorage.setItem('qt_tool_name',      'AI Image Upscaler')
      sessionStorage.setItem('qt_tool_slug',      'ai-image-upscaler')
      sessionStorage.setItem('qt_output_ext',     'png')
      sessionStorage.setItem('qt_tool_path',      '/tools/ai-image-upscaler')
      sessionStorage.setItem('qt_result_path',    '/tools/result')
      sessionStorage.setItem('qt_upscale_factor', String(factor))
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(file)
  }

  const reset = () => {
    setFile(null); setPreview(null); setError(null); setIsProcessing(false)
    setOrigW(0); setOrigH(0)
    if (inputRef.current) inputRef.current.value = ''
  }

  const newW = origW * factor
  const newH = origH * factor
  const fileSizeStr = file
    ? file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(0)} KB`
    : ''

  /* ══════════ DROPZONE ══════════ */
  if (!file) {
    return (
      <section className="uploader-section" aria-label="AI Image Upscaler">
        <div
          className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
          role="region"
          aria-label="Drop zone for image files"
        >
          <div className="uploader-icon-wrap" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.4">
              <rect x="2" y="2" width="20" height="20" rx="3"/>
              <circle cx="8.5" cy="8.5" r="1.5" fill={ACCENT} stroke="none"/>
              <path d="M21 15l-5-5L5 21"/>
              <path d="M18 8l3 3-3 3" strokeWidth="1.8"/>
            </svg>
          </div>
          <h2 className="uploader-title">
            {isDragOver ? '🖼️ Drop to Upscale!' : 'Upload Image to Upscale with AI'}
          </h2>
          <p className="uploader-subtitle">Cloudinary AI upscales your image 2x or 4x — no pixelation</p>

          {/* Factor preview badges */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', margin: '0.75rem 0' }}>
            {([2, 4] as UpscaleFactor[]).map(f => (
              <span key={f} style={{
                background: f === 2 ? '#f0fdf4' : '#dcfce7',
                color: ACCENT, border: `1.5px solid ${ACCENT}40`,
                borderRadius: 8, padding: '4px 14px', fontSize: '0.85rem', fontWeight: 700,
              }}>
                {f}x Upscale Available
              </span>
            ))}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,.jpg,.jpeg,.png,.webp"
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
            id="upscaler-upload"
            aria-label="Choose image to upscale"
          />
          <label
            htmlFor="upscaler-upload"
            className="uploader-btn"
            style={{ background: `linear-gradient(135deg, ${ACCENT}, #166534)` }}
            onClick={e => e.stopPropagation()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose Image to Upscale
          </label>
          <p className="uploader-maxsize">Supports JPG, PNG, WebP · Max {MAX_MB}MB · 100% Free</p>
        </div>

        {error && (
          <p className="uploader-error" role="alert">{error}</p>
        )}
        <TrustBadges />
      </section>
    )
  }

  /* ══════════ SETTINGS UI ══════════ */
  return (
    <section className="uploader-section" aria-label="AI Upscaler settings">
      <div className="wpc-convert-layout">

        {/* LEFT — preview */}
        <div className="wpc-file-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-green" aria-hidden="true" />
            Original Image
          </p>
          <div className="wpc-preview-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview!} alt={`Preview of ${file.name}`} className="wpc-preview-img" />
            {origW > 0 && (
              <div className="wpc-preview-format" style={{ background: '#f0fdf4', color: ACCENT }}>
                {origW} × {origH}
              </div>
            )}
          </div>
          <div className="wpc-file-meta">
            <p className="wpc-meta-name" title={file.name}>{file.name}</p>
            <p className="wpc-meta-size">{fileSizeStr}</p>
          </div>
          <button className="wpc-change-btn" onClick={reset} aria-label="Choose a different file">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
            </svg>
            Change Image
          </button>
        </div>

        {/* CENTER — arrow */}
        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        {/* RIGHT — factor selector + button */}
        <div className="wpc-output-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-green" aria-hidden="true" />
            Choose Upscale Factor
          </p>

          {/* Factor selector */}
          <div className="wpc-fmt-selector" role="radiogroup" aria-label="Upscale factor">
            {([2, 4] as UpscaleFactor[]).map(f => {
              const info = FACTOR_INFO[f]
              const active = factor === f
              return (
                <button
                  key={f}
                  role="radio"
                  aria-checked={active}
                  className={`wpc-fmt-option ${active ? 'wpc-fmt-active' : ''}`}
                  style={active ? { borderColor: ACCENT, background: '#f0fdf4' } : {}}
                  onClick={() => setFactor(f)}
                >
                  <div className="wpc-fmt-top">
                    <span className="wpc-fmt-name" style={active ? { color: ACCENT } : {}}>
                      {info.badge} — {info.label}
                    </span>
                    {active && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </div>
                  <p className="wpc-fmt-desc">{info.desc}</p>
                </button>
              )
            })}
          </div>

          {/* Output size preview */}
          {origW > 0 && (
            <div className="wpc-conversion-preview" aria-label={`Upscaling from ${origW}×${origH} to ${newW}×${newH}`}>
              <span className="wpc-conv-from">{origW} × {origH}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
              <span className="wpc-conv-to" style={{ color: ACCENT, background: '#f0fdf4' }}>
                {newW} × {newH}
              </span>
            </div>
          )}

          {/* Process button */}
          <button
            className="wpc-convert-btn"
            style={{ background: `linear-gradient(135deg, ${ACCENT}, #166534)` }}
            onClick={handleProcess}
            disabled={isProcessing}
            aria-label={`Upscale image ${factor}x`}
          >
            {isProcessing ? (
              <>
                <span className="wpc-btn-spinner" aria-hidden="true" />
                Upscaling...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M18 8l3 3-3 3M3 12h18"/>
                  <path d="M6 5l-3 3 3 3" opacity="0.5"/>
                </svg>
                Upscale {factor}x — Free
              </>
            )}
          </button>

          {/* Info note */}
          <p style={{ fontSize: '0.75rem', color: '#64748b', textAlign: 'center', margin: '0.5rem 0 0' }}>
            🤖 Powered by Cloudinary AI · Output: PNG (lossless)
          </p>

          {error && <p className="uploader-error" role="alert">{error}</p>}
        </div>
      </div>

      <TrustBadges />
    </section>
  )
}

function TrustBadges() {
  return (
    <div className="uploader-trust-row" role="list" aria-label="Security features">
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">Real AI Upscaling</p>
          <p className="uti-desc">Cloudinary AI — not just CSS resize</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon" style={{ background: '#f0fdf4' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
            <path d="M18 8l3 3-3 3M3 12h18"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">2x or 4x Resolution</p>
          <p className="uti-desc">No pixelation, sharp edges preserved</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-blue">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill="#2563eb" stroke="none"/>
            <path d="M21 15l-5-5L5 21"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">PNG Output</p>
          <p className="uti-desc">Lossless format — zero quality loss</p>
        </div>
      </div>
    </div>
  )
}
