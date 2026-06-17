'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

type ConversionMode = 'svg-to-png' | 'png-to-svg'

const ACCENT_SVG = '#8b5cf6'
const ACCENT_PNG = '#7c3aed'
const MAX_MB = 50

export default function SvgPngClient() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [mode, setMode] = useState<ConversionMode>('svg-to-png')
  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [scale, setScale] = useState(2)
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const modeInfo = {
    'svg-to-png': {
      title: 'SVG to PNG',
      desc: 'Convert vector SVG to raster PNG',
      accept: ['image/svg+xml', '.svg'],
      accent: ACCENT_SVG,
      bg: '#f5f3ff',
      badge: 'SVG',
    },
    'png-to-svg': {
      title: 'PNG to SVG',
      desc: 'Convert raster PNG to vector SVG',
      accept: ['image/png', '.png'],
      accent: ACCENT_PNG,
      bg: '#ede9fe',
      badge: 'PNG',
    },
  }

  const handleFile = useCallback((f: File) => {
    setError(null)
    const accepted = modeInfo[mode].accept
    const isValid = accepted.some(a => f.type === a || f.name.toLowerCase().endsWith(a))
    if (!isValid) {
      setError(`Invalid file type. Expected ${mode === 'svg-to-png' ? 'SVG' : 'PNG'}.`)
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size is ${MAX_MB}MB.`)
      return
    }
    setFile(f)
  }, [mode])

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
      sessionStorage.setItem('qt_file_type', file.type || (mode === 'svg-to-png' ? 'image/svg+xml' : 'image/png'))
      sessionStorage.setItem('qt_tool_name', mode === 'svg-to-png' ? 'SVG to PNG' : 'PNG to SVG')
      sessionStorage.setItem('qt_tool_slug', mode === 'svg-to-png' ? 'svg-to-png' : 'png-to-svg')
      sessionStorage.setItem('qt_conversion_mode', mode)
      sessionStorage.setItem('qt_output_ext', mode === 'svg-to-png' ? 'png' : 'svg')
      sessionStorage.setItem('qt_scale', String(scale))
      sessionStorage.setItem('qt_tool_path', '/tools/svg-to-png')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      router.push('/tools/processing')
    }
    reader.readAsDataURL(file)
  }

  const reset = () => {
    setFile(null)
    setError(null)
    setIsProcessing(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleModeSwitch = (newMode: ConversionMode) => {
    setMode(newMode)
    reset()
  }

  const fileSizeStr = file
    ? file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(0)} KB`
    : ''

  const info = modeInfo[mode]

  if (!file) {
    return (
      <section className="uploader-section" aria-label="SVG PNG Converter">
        {/* Mode Toggle */}
        <div className="mode-toggle-wrapper" style={{ marginBottom: '2rem' }}>
          <div className="mode-toggle" role="tablist" aria-label="Conversion mode">
            {(['svg-to-png', 'png-to-svg'] as ConversionMode[]).map(m => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => handleModeSwitch(m)}
                className={`mode-toggle-btn ${mode === m ? 'mode-toggle-active' : ''}`}
                style={mode === m ? { backgroundColor: modeInfo[m].bg, color: modeInfo[m].accent, borderColor: modeInfo[m].accent } : {}}
              >
                {modeInfo[m].title}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
          role="region"
          aria-label={`Drop zone for ${mode === 'svg-to-png' ? 'SVG' : 'PNG'} files`}
        >
          <div className="uploader-icon" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={info.accent} strokeWidth="1.4">
              <rect x="3" y="3" width="18" height="18" rx="2"/>
              <rect x="8" y="8" width="3" height="3" fill={info.accent}/>
              <path d="M21 9l-6-6M3 21l6-6"/>
            </svg>
          </div>
          <h2 className="uploader-title">Upload {mode === 'svg-to-png' ? 'SVG' : 'PNG'} File</h2>
          <p className="uploader-sub">Drag & drop {mode === 'svg-to-png' ? 'SVG' : 'PNG'} file here, or click to browse</p>

          <input
            ref={inputRef}
            type="file"
            accept={mode === 'svg-to-png' ? 'image/svg+xml,.svg' : 'image/png,.png'}
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
            aria-label={`Choose ${mode === 'svg-to-png' ? 'SVG' : 'PNG'} file`}
          />
          <label className="uploader-choose-btn" onClick={e => e.stopPropagation()}>
            Choose {mode === 'svg-to-png' ? 'SVG' : 'PNG'} File
          </label>
          <p className="uploader-hint">Supports {mode === 'svg-to-png' ? 'SVG' : 'PNG'} · Max {MAX_MB}MB · 100% Free · No signup</p>
        </div>

        {error && <p className="uploader-error" role="alert">{error}</p>}
      </section>
    )
  }

  return (
    <section className="uploader-section" aria-label={`${info.title} — file ready`}>
      <div className="uploader-layout">
        <div className="uploader-file-col">
          <p className="wpc-col-label">
            <span className="wpc-dot" style={{ background: info.accent }} aria-hidden="true"/>
            File Ready
          </p>
          <div className="uploader-file-card">
            <div className="uploader-file-icon" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" fill={info.bg}/>
                <path d="M8 8h3v3H8z" fill={info.accent}/>
                <path d="M21 9l-6-6M3 21l6-6" stroke={info.accent} strokeWidth="1.5"/>
              </svg>
              <span className="uploader-file-type-badge">{info.badge}</span>
            </div>
            <div className="uploader-file-info">
              <p className="uploader-file-name" title={file.name}>{file.name}</p>
              <p className="uploader-file-size">{fileSizeStr}</p>
              <p className="uploader-file-src">{mode === 'svg-to-png' ? 'Vector Graphic' : 'Raster Image'}</p>
            </div>
          </div>

          <button className="wpc-change-btn" onClick={reset} aria-label="Choose a different file">
            Change File
          </button>
        </div>

        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={info.accent} strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        <div className="uploader-settings-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-green" aria-hidden="true"/>
            Conversion Settings
          </p>

          {mode === 'svg-to-png' && (
            <div className="uploader-settings-group">
              <label className="uploader-setting-label">Scale Resolution</label>
              <div className="scale-select">
                <select value={scale} onChange={e => setScale(Number(e.target.value))} aria-label="Select scale">
                  <option value={1}>1x (original)</option>
                  <option value={2}>2x (high DPI)</option>
                  <option value={3}>3x (ultra high)</option>
                  <option value={4}>4x (max quality)</option>
                </select>
              </div>
            </div>
          )}

          <div className="wpc-conversion-preview" aria-label={`Converting ${mode === 'svg-to-png' ? 'SVG to PNG' : 'PNG to SVG'}`}>
            <span className="wpc-conv-from" style={{ color: mode === 'svg-to-png' ? ACCENT_SVG : ACCENT_PNG }}>
              {mode === 'svg-to-png' ? 'SVG' : 'PNG'}
            </span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
            <span className="wpc-conv-to" style={{ color: mode === 'svg-to-png' ? ACCENT_PNG : ACCENT_SVG, background: mode === 'svg-to-png' ? '#ede9fe' : '#f5f3ff' }}>
              {mode === 'svg-to-png' ? 'PNG' : 'SVG'}
            </span>
          </div>

          <button
            className="convert-btn"
            onClick={handleProcess}
            disabled={isProcessing}
            aria-label={`Convert to ${mode === 'svg-to-png' ? 'PNG' : 'SVG'}`}
          >
            {isProcessing ? `Converting...` : `Convert to ${mode === 'svg-to-png' ? 'PNG' : 'SVG'} — Free`}
          </button>

          {error && <p className="uploader-error" role="alert">{error}</p>}
        </div>
      </div>
    </section>
  )
}
