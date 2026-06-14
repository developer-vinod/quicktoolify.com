'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

const ACCENT = '#7c3aed'
const MAX_MB = 20
const ACCEPTED = ['image/jpeg', 'image/jpg']

export default function JpgToPngUploaderClient() {
  const router = useRouter()
  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [imgDims, setImgDims] = useState({ w: 0, h: 0 })
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!ACCEPTED.includes(f.type) && !f.name.toLowerCase().match(/\.(jpg|jpeg)$/)) {
      setError('Please upload a JPG or JPEG image file.')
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
    img.onload = () => setImgDims({ w: img.naturalWidth, h: img.naturalHeight })
    img.src = url
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const handleProcess = () => {
    if (!file || isProcessing) return
    setIsProcessing(true)
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('qt_file_data', reader.result as string)
      sessionStorage.setItem('qt_file_name', file.name)
      sessionStorage.setItem('qt_file_size', String(file.size))
      sessionStorage.setItem('qt_file_type', file.type)
      sessionStorage.setItem('qt_tool_name', 'JPG to PNG Converter')
      sessionStorage.setItem('qt_tool_slug', 'jpg-to-png')
      sessionStorage.setItem('qt_output_ext', 'png')
      sessionStorage.setItem('qt_tool_path', '/tools/jpg-to-png')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(file)
  }

  const reset = () => {
    setFile(null)
    setPreview(null)
    setImgDims({ w: 0, h: 0 })
    setError(null)
    setIsProcessing(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const fileSizeStr = file
    ? file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(0)} KB`
    : ''

  /* ── DROPZONE STATE ── */
  if (!file) {
    return (
      <section className="uploader-section" aria-label="JPG to PNG file uploader">
        <div
          role="region"
          aria-label="Drop zone for JPG images"
          className={`j2p-dropzone ${isDragOver ? 'j2p-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        >
          {/* Upload icon */}
          <div className="j2p-drop-icon" aria-hidden="true">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.4">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
          </div>

          <h2 className="j2p-drop-title">
            {isDragOver ? '📂 Drop your JPG here!' : 'Upload JPG to Convert to PNG'}
          </h2>
          <p className="j2p-drop-sub">Drag &amp; drop your JPG / JPEG file here, or click to browse</p>

          {/* Format badges */}
          <div className="j2p-format-badges" aria-label="Supported formats">
            <span className="j2p-fmt-badge j2p-fmt-jpg">JPG</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            <span className="j2p-fmt-badge j2p-fmt-png">PNG</span>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/jpg,.jpg,.jpeg"
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
            id="j2p-upload"
            aria-label="Choose JPG image file"
          />
          <label
            htmlFor="j2p-upload"
            className="j2p-choose-btn"
            onClick={e => e.stopPropagation()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose JPG File
          </label>
          <p className="j2p-drop-hint">Supports JPG, JPEG · Max {MAX_MB}MB · Free forever</p>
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

        {/* Quick feature chips */}
        <div className="j2p-feature-chips" role="list" aria-label="Tool features">
          {[
            { ico: '🔒', label: 'No Upload — 100% Private' },
            { ico: '⚡', label: 'Instant Conversion' },
            { ico: '✨', label: 'Lossless PNG Quality' },
            { ico: '🆓', label: 'Forever Free' },
          ].map((f, i) => (
            <div key={i} className="j2p-chip" role="listitem">
              <span aria-hidden="true">{f.ico}</span> {f.label}
            </div>
          ))}
        </div>
      </section>
    )
  }

  /* ── PREVIEW + CONVERT STATE ── */
  return (
    <section className="uploader-section" aria-label="JPG to PNG converter — file ready">
      <div className="j2p-preview-layout">

        {/* LEFT — original preview */}
        <div className="j2p-preview-col">
          <p className="j2p-preview-label">
            <span className="j2p-preview-dot j2p-dot-orange" aria-hidden="true" />
            Original JPG
          </p>
          <div className="j2p-preview-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview!} alt={`Preview of ${file.name}`} className="j2p-preview-img" />
            <div className="j2p-preview-dims" aria-label={`Image dimensions: ${imgDims.w} by ${imgDims.h} pixels`}>
              {imgDims.w > 0 ? `${imgDims.w} × ${imgDims.h}px` : ''}
            </div>
          </div>

          {/* File meta */}
          <div className="j2p-file-meta" aria-label="File information">
            <div className="j2p-meta-row">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5" fill="#7c3aed" stroke="none"/>
                <path d="M21 15l-5-5L5 21"/>
              </svg>
              <span className="j2p-meta-name" title={file.name}>{file.name}</span>
            </div>
            <div className="j2p-meta-row">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" aria-hidden="true">
                <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M13 2v6h6"/>
              </svg>
              <span className="j2p-meta-size">{fileSizeStr} · JPEG</span>
            </div>
          </div>
        </div>

        {/* CENTER — arrow + convert info */}
        <div className="j2p-convert-center" aria-hidden="true">
          <div className="j2p-arrow-wrap">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
          <div className="j2p-convert-info">
            <div className="j2p-ci-row">
              <span className="j2p-ci-from">JPEG</span>
              <span className="j2p-ci-sep">→</span>
              <span className="j2p-ci-to">PNG</span>
            </div>
            <p className="j2p-ci-note">Lossless · No watermark</p>
          </div>
        </div>

        {/* RIGHT — output info + actions */}
        <div className="j2p-action-col">
          <p className="j2p-preview-label">
            <span className="j2p-preview-dot j2p-dot-purple" aria-hidden="true" />
            Output PNG
          </p>

          {/* Output preview card */}
          <div className="j2p-output-card" role="region" aria-label="Output file details">
            <div className="j2p-output-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="4" fill="#ede9fe"/>
                <path d="M8 12l3 3 5-5" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="j2p-output-details">
              <p className="j2p-out-name">{file.name.replace(/\.(jpg|jpeg)$/i, '')}.png</p>
              <ul className="j2p-out-props">
                <li><span>Format</span><strong>PNG (Lossless)</strong></li>
                <li><span>Transparency</span><strong>Supported ✓</strong></li>
                <li><span>Quality</span><strong>100% — Zero Loss</strong></li>
                {imgDims.w > 0 && <li><span>Dimensions</span><strong>{imgDims.w} × {imgDims.h}px</strong></li>}
              </ul>
            </div>
          </div>

          {/* Action buttons */}
          <button
            className="j2p-convert-btn"
            onClick={handleProcess}
            disabled={isProcessing}
            aria-label="Convert JPG to PNG and download"
          >
            {isProcessing ? (
              <>
                <span className="j2p-btn-spinner" aria-hidden="true" />
                Converting...
              </>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
                Convert to PNG — Free
              </>
            )}
          </button>

          <button className="j2p-change-btn" onClick={reset} aria-label="Choose a different image file">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
            </svg>
            Choose Different Image
          </button>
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
        <div className="uti-icon uti-green" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">Browser-Based Processing</p>
          <p className="uti-desc">Image never leaves your device — 100% private</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-purple" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">Lossless PNG Output</p>
          <p className="uti-desc">Zero quality loss — pixel-perfect conversion</p>
        </div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-blue" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <div>
          <p className="uti-title">Instant — Under 2 Seconds</p>
          <p className="uti-desc">No server upload — instant local conversion</p>
        </div>
      </div>
    </div>
  )
}
