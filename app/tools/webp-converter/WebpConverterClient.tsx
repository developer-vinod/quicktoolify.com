'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

type OutputFmt = 'jpg' | 'png' | 'webp'

const ACCEPTED_TYPES = ['image/webp', 'image/jpeg', 'image/jpg', 'image/png']
const MAX_MB = 20

/* Map: input mime → suggested output formats */
const suggestOutput = (mime: string): OutputFmt => {
  if (mime === 'image/webp') return 'jpg'   // WebP → JPG (most common need)
  if (mime === 'image/png')  return 'webp'  // PNG → WebP (web perf)
  return 'webp'                              // JPG → WebP (web perf)
}

export default function WebpConverterClient() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [isDragOver, setIsDragOver]   = useState(false)
  const [file, setFile]               = useState<File | null>(null)
  const [preview, setPreview]         = useState<string | null>(null)
  const [outputFmt, setOutputFmt]     = useState<OutputFmt>('jpg')
  const [error, setError]             = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!ACCEPTED_TYPES.includes(f.type)) {
      setError('Please upload a WebP, JPG or PNG image.')
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size is ${MAX_MB}MB.`)
      return
    }
    setFile(f)
    setPreview(URL.createObjectURL(f))
    setOutputFmt(suggestOutput(f.type))
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const handleProcess = () => {
    if (!file || isProcessing) return
    setIsProcessing(true)
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('qt_file_data',   reader.result as string)
      sessionStorage.setItem('qt_file_name',   file.name)
      sessionStorage.setItem('qt_file_size',   String(file.size))
      sessionStorage.setItem('qt_file_type',   file.type)
      sessionStorage.setItem('qt_tool_name',   'WebP Converter')
      sessionStorage.setItem('qt_tool_slug',   'webp-converter')
      sessionStorage.setItem('qt_output_ext',  outputFmt)
      sessionStorage.setItem('qt_tool_path',   '/tools/webp-converter')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(file)
  }

  const reset = () => {
    setFile(null); setPreview(null)
    setError(null); setIsProcessing(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const inputExt  = file ? file.type.split('/')[1].toUpperCase().replace('JPEG','JPG') : ''
  const fileSizeStr = file
    ? file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(0)} KB`
    : ''

  const fmtInfo: Record<OutputFmt, { label: string; desc: string; accent: string; bg: string }> = {
    jpg:  { label: 'JPG',  desc: 'Universal — works everywhere', accent: '#d97706', bg: '#fef3c7' },
    png:  { label: 'PNG',  desc: 'Lossless — supports transparency', accent: '#7c3aed', bg: '#ede9fe' },
    webp: { label: 'WebP', desc: 'Web optimised — 30% smaller', accent: '#0284c7', bg: '#e0f2fe' },
  }

  /* ── DROPZONE ── */
  if (!file) {
    return (
      <section className="uploader-section" aria-label="WebP Converter file uploader">
        <div
          className={`wpc-dropzone ${isDragOver ? 'wpc-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
          role="region"
          aria-label="Drop zone for image files"
        >
          <div className="wpc-drop-icon" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.4">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>

          <h2 className="wpc-drop-title">
            {isDragOver ? '📂 Drop to convert!' : 'Upload Image to Convert'}
          </h2>
          <p className="wpc-drop-sub">WebP → JPG · WebP → PNG · JPG → WebP · PNG → WebP</p>

          {/* Format direction badges */}
          <div className="wpc-format-badges" aria-label="Supported conversions">
            {[
              { from: 'WebP', to: 'JPG', color: '#d97706', bg: '#fef3c7' },
              { from: 'JPG',  to: 'WebP', color: '#0284c7', bg: '#e0f2fe' },
              { from: 'PNG',  to: 'WebP', color: '#0284c7', bg: '#e0f2fe' },
              { from: 'WebP', to: 'PNG', color: '#7c3aed', bg: '#ede9fe' },
            ].map((b, i) => (
              <span key={i} className="wpc-fmt-badge">
                <span style={{ color: '#64748b' }}>{b.from}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
                <span style={{ color: b.color, fontWeight: 800, background: b.bg, padding: '1px 6px', borderRadius: 5 }}>{b.to}</span>
              </span>
            ))}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/webp,image/jpeg,image/jpg,image/png,.webp,.jpg,.jpeg,.png"
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
            id="wpc-upload"
            aria-label="Choose image file"
          />
          <label htmlFor="wpc-upload" className="wpc-choose-btn" onClick={e => e.stopPropagation()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose Image File
          </label>
          <p className="wpc-drop-hint">Supports WebP, JPG, PNG · Max {MAX_MB}MB · 100% Free</p>
        </div>

        {error && (
          <p className="uploader-error" role="alert">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </p>
        )}

        {/* Trust row */}
        <TrustRow />
      </section>
    )
  }

  /* ── CONVERT UI ── */
  return (
    <section className="uploader-section" aria-label="WebP Converter — file ready">
      <div className="wpc-convert-layout">

        {/* LEFT — file info */}
        <div className="wpc-file-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-blue" aria-hidden="true"/>
            Input File
          </p>
          <div className="wpc-preview-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview!} alt={`Preview of ${file.name}`} className="wpc-preview-img"/>
            <div className="wpc-preview-format">{inputExt}</div>
          </div>
          <div className="wpc-file-meta">
            <p className="wpc-meta-name" title={file.name}>{file.name}</p>
            <p className="wpc-meta-size">{fileSizeStr}</p>
          </div>
          <button className="wpc-change-btn" onClick={reset} aria-label="Choose a different file">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
            </svg>
            Change File
          </button>
        </div>

        {/* CENTER — arrow */}
        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        {/* RIGHT — output format + convert */}
        <div className="wpc-output-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-green" aria-hidden="true"/>
            Choose Output Format
          </p>

          {/* Format selector */}
          <div className="wpc-fmt-selector" role="radiogroup" aria-label="Output format">
            {(Object.entries(fmtInfo) as [OutputFmt, typeof fmtInfo[OutputFmt]][]).map(([fmt, info]) => (
              <button
                key={fmt}
                role="radio"
                aria-checked={outputFmt === fmt}
                className={`wpc-fmt-option ${outputFmt === fmt ? 'wpc-fmt-active' : ''}`}
                style={outputFmt === fmt ? { borderColor: info.accent, background: info.bg } : {}}
                onClick={() => setOutputFmt(fmt)}
              >
                <div className="wpc-fmt-top">
                  <span
                    className="wpc-fmt-name"
                    style={outputFmt === fmt ? { color: info.accent } : {}}
                  >
                    {info.label}
                  </span>
                  {outputFmt === fmt && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={info.accent} strokeWidth="2.5" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                </div>
                <p className="wpc-fmt-desc">{info.desc}</p>
              </button>
            ))}
          </div>

          {/* Conversion preview */}
          <div className="wpc-conversion-preview" aria-label={`Converting from ${inputExt} to ${outputFmt.toUpperCase()}`}>
            <span className="wpc-conv-from">{inputExt}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            <span
              className="wpc-conv-to"
              style={{ color: fmtInfo[outputFmt].accent, background: fmtInfo[outputFmt].bg }}
            >
              {outputFmt.toUpperCase()}
            </span>
          </div>

          {/* Convert button */}
          <button
            className="wpc-convert-btn"
            style={{ background: `linear-gradient(135deg, ${fmtInfo[outputFmt].accent}, ${fmtInfo[outputFmt].accent}cc)` }}
            onClick={handleProcess}
            disabled={isProcessing}
            aria-label={`Convert to ${outputFmt.toUpperCase()}`}
          >
            {isProcessing ? (
              <>
                <span className="wpc-btn-spinner" aria-hidden="true"/>
                Converting...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
                Convert to {outputFmt.toUpperCase()} — Free
              </>
            )}
          </button>

          {error && <p className="uploader-error" role="alert">{error}</p>}
        </div>
      </div>

      <TrustRow />
    </section>
  )
}

function TrustRow() {
  return (
    <div className="uploader-trust-row" role="list" aria-label="Security features">
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">Browser-Based</p>
          <p className="uti-desc">Image never uploaded — 100% private</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon" style={{ background: '#e0f2fe' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">Instant Conversion</p>
          <p className="uti-desc">WebP ↔ JPG ↔ PNG in under 2 seconds</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-red">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">No Watermark</p>
          <p className="uti-desc">Clean output, unlimited free conversions</p>
        </div>
      </div>
    </div>
  )
}
