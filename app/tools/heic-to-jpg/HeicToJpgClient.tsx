'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

type OutputFmt = 'jpg' | 'png' | 'webp'

const ACCENT   = '#db2777'
const MAX_MB   = 20
const ACCEPTED = ['image/heic', 'image/heif', '.heic', '.heif']

/* Output format info */
const fmtInfo: Record<OutputFmt, { label: string; desc: string; accent: string; bg: string }> = {
  jpg:  { label: 'JPG',  desc: 'Best for sharing — works everywhere',   accent: '#d97706', bg: '#fef3c7' },
  png:  { label: 'PNG',  desc: 'Lossless — supports transparency',       accent: '#7c3aed', bg: '#ede9fe' },
  webp: { label: 'WebP', desc: 'Web optimised — 30% smaller than JPG',  accent: '#0284c7', bg: '#e0f2fe' },
}

export default function HeicToJpgClient() {
  const router  = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [isDragOver,    setIsDragOver]    = useState(false)
  const [file,          setFile]          = useState<File | null>(null)
  const [outputFmt,     setOutputFmt]     = useState<OutputFmt>('jpg')
  const [quality,       setQuality]       = useState(92)
  const [error,         setError]         = useState<string | null>(null)
  const [isProcessing,  setIsProcessing]  = useState(false)

  /* ── File validation ── */
  const isHeic = (f: File) =>
    f.type === 'image/heic' ||
    f.type === 'image/heif' ||
    f.name.toLowerCase().endsWith('.heic') ||
    f.name.toLowerCase().endsWith('.heif')

  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!isHeic(f)) {
      setError('Please upload a HEIC or HEIF file from your iPhone.')
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size is ${MAX_MB}MB.`)
      return
    }
    setFile(f)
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
      sessionStorage.setItem('qt_file_type',   file.type || 'image/heic')
      sessionStorage.setItem('qt_tool_name',   'HEIC to JPG Converter')
      sessionStorage.setItem('qt_tool_slug',   'heic-to-jpg')
      sessionStorage.setItem('qt_output_ext',  outputFmt)
      sessionStorage.setItem('qt_quality',     String(quality))
      sessionStorage.setItem('qt_tool_path',   '/tools/heic-to-jpg')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(file)
  }

  const reset = () => {
    setFile(null); setError(null); setIsProcessing(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const fileSizeStr = file
    ? file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(0)} KB`
    : ''

  /* ═══════════════ DROPZONE ═══════════════ */
  if (!file) {
    return (
      <section className="uploader-section" aria-label="HEIC to JPG Converter">

        <div
          className={`htj-dropzone ${isDragOver ? 'htj-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
          role="region"
          aria-label="Drop zone for HEIC files"
        >
          {/* iPhone icon */}
          <div className="htj-drop-icon" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.4">
              <rect x="5" y="2" width="14" height="20" rx="3"/>
              <path d="M12 18h.01"/>
              <path d="M9 6h6"/>
            </svg>
          </div>

          <h2 className="htj-drop-title">
            {isDragOver ? '📱 Drop your HEIC photos!' : 'Upload iPhone HEIC Photos to Convert'}
          </h2>
          <p className="htj-drop-sub">Drag & drop your HEIC or HEIF file here, or click to browse</p>

          {/* Platform compatibility badges */}
          <div className="htj-platform-badges" role="list" aria-label="Compatible platforms">
            {[
              { icon: '💻', label: 'Windows' },
              { icon: '🍎', label: 'Mac' },
              { icon: '🤖', label: 'Android' },
              { icon: '📱', label: 'iPhone' },
            ].map((p, i) => (
              <span key={i} className="htj-platform-badge" role="listitem">
                {p.icon} {p.label}
              </span>
            ))}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/heic,image/heif,.heic,.heif"
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
            id="htj-upload"
            aria-label="Choose HEIC file"
          />
          <label htmlFor="htj-upload" className="htj-choose-btn" onClick={e => e.stopPropagation()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose HEIC / HEIF File
          </label>
          <p className="htj-drop-hint">Supports HEIC, HEIF · Max {MAX_MB}MB · 100% Free · No Software Needed</p>
        </div>

        {error && (
          <p className="uploader-error" role="alert">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            {error}
          </p>
        )}

        <TrustRow />

        {/* Quick guide */}
        <div className="htj-quick-guide">
          <h3>📱 Find HEIC Files on iPhone</h3>
          <ol>
            <li>Open <strong>Photos</strong> app on iPhone</li>
            <li>Select a photo → tap <strong>Share</strong></li>
            <li>Choose <strong>Save to Files</strong> or <strong>AirDrop to Mac</strong></li>
            <li>Upload the .heic file here to convert instantly</li>
          </ol>
        </div>
      </section>
    )
  }

  /* ═══════════════ CONVERT UI ═══════════════ */
  return (
    <section className="uploader-section" aria-label="HEIC converter — file ready">
      <div className="htj-convert-layout">

        {/* LEFT — file info */}
        <div className="htj-file-col">
          <p className="wpc-col-label">
            <span className="wpc-dot" style={{ background: ACCENT }} aria-hidden="true"/>
            HEIC File Ready
          </p>

          {/* File card */}
          <div className="htj-file-card">
            <div className="htj-file-icon" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="2" width="14" height="20" rx="3" fill="#fce7f3"/>
                <path d="M12 18h.01" stroke={ACCENT} strokeWidth="2" strokeLinecap="round"/>
                <path d="M9 6h6" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span className="htj-file-type-badge">HEIC</span>
            </div>
            <div className="htj-file-info">
              <p className="htj-file-name" title={file.name}>{file.name}</p>
              <p className="htj-file-size">{fileSizeStr}</p>
              <p className="htj-file-src">📱 iPhone Photo</p>
            </div>
          </div>

          <button className="wpc-change-btn" onClick={reset} aria-label="Choose a different file">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="1 4 1 10 7 10"/>
              <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
            </svg>
            Choose Different File
          </button>
        </div>

        {/* CENTER — arrow */}
        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        {/* RIGHT — settings + convert */}
        <div className="htj-settings-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-green" aria-hidden="true"/>
            Conversion Settings
          </p>

          {/* Output format selector */}
          <div className="htj-settings-group">
            <label className="htj-setting-label">Output Format</label>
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
                    <span className="wpc-fmt-name" style={outputFmt === fmt ? { color: info.accent } : {}}>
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
          </div>

          {/* Quality slider (only for JPG/WebP) */}
          {outputFmt !== 'png' && (
            <div className="htj-settings-group">
              <div className="htj-quality-header">
                <label className="htj-setting-label">Quality</label>
                <span className="htj-quality-val">{quality}%</span>
              </div>
              <div className="rs-pct-slider-wrap">
                <input
                  type="range" min="60" max="100" step="2" value={quality}
                  onChange={e => setQuality(Number(e.target.value))}
                  className="rs-pct-slider"
                  style={{ '--pct': `${(quality - 60) / 40 * 100}%` } as React.CSSProperties}
                  aria-label={`Quality: ${quality}%`}
                />
              </div>
              <div className="htj-quality-hints">
                <span>Smaller file</span>
                <span>Best quality</span>
              </div>
            </div>
          )}

          {/* Conversion preview */}
          <div className="wpc-conversion-preview" aria-label={`Converting HEIC to ${outputFmt.toUpperCase()}`}>
            <span className="wpc-conv-from">HEIC</span>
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
            className="htj-convert-btn"
            onClick={handleProcess}
            disabled={isProcessing}
            aria-label={`Convert HEIC to ${outputFmt.toUpperCase()}`}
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
          <p className="uti-title">100% Private — No Upload</p>
          <p className="uti-desc">Your iPhone photos never leave your device</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon" style={{ background: '#fce7f3' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2">
            <rect x="5" y="2" width="14" height="20" rx="3"/>
            <path d="M12 18h.01"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">HEIC &amp; HEIF Supported</p>
          <p className="uti-desc">All iPhone photo formats — iOS 11 and newer</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-blue">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">No Software Needed</p>
          <p className="uti-desc">Works on Windows, Mac, Android — any browser</p>
        </div>
      </div>
    </div>
  )
}
