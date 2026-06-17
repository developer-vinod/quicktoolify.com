'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

type ConversionMode = 'epub-to-pdf' | 'pdf-to-epub'

const ACCENT_EPUB = '#f59e0b'
const ACCENT_PDF = '#ef4444'
const MAX_MB = 100

export default function EpubPdfClient() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [mode, setMode] = useState<ConversionMode>('epub-to-pdf')
  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const modeInfo = {
    'epub-to-pdf': {
      title: 'EPUB to PDF',
      accept: ['application/epub+zip', '.epub'],
      accent: ACCENT_EPUB,
      bg: '#fffbeb',
      badge: 'EPUB',
    },
    'pdf-to-epub': {
      title: 'PDF to EPUB',
      accept: ['application/pdf', '.pdf'],
      accent: ACCENT_PDF,
      bg: '#fee2e2',
      badge: 'PDF',
    },
  }

  const handleFile = useCallback((f: File) => {
    setError(null)
    const accepted = modeInfo[mode].accept
    const isValid = accepted.some(a => f.type === a || f.name.toLowerCase().endsWith(a))
    if (!isValid) {
      setError(`Invalid file. Expected ${mode === 'epub-to-pdf' ? 'EPUB' : 'PDF'}.`)
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`File size exceeds ${MAX_MB}MB limit.`)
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
      sessionStorage.setItem('qt_conversion_mode', mode)
      sessionStorage.setItem('qt_tool_slug', mode)
      sessionStorage.setItem('qt_output_ext', mode === 'epub-to-pdf' ? 'pdf' : 'epub')
      sessionStorage.setItem('qt_tool_path', '/tools/epub-pdf-converter')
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
      <section className="uploader-section" aria-label="EPUB PDF Converter">
        <div className="mode-toggle-wrapper" style={{ marginBottom: '2rem' }}>
          <div className="mode-toggle" role="tablist" aria-label="Conversion mode">
            {(['epub-to-pdf', 'pdf-to-epub'] as ConversionMode[]).map(m => (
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
          aria-label={`Drop zone for ${mode === 'epub-to-pdf' ? 'EPUB' : 'PDF'} files`}
        >
          <div className="uploader-icon" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={info.accent} strokeWidth="1.4">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V10z"/>
              <polyline points="14 2 14 10 22 10"/>
              <line x1="12" y1="19" x2="12" y2="19.01"/>
            </svg>
          </div>
          <h2 className="uploader-title">Upload {mode === 'epub-to-pdf' ? 'EPUB' : 'PDF'} File</h2>
          <p className="uploader-sub">Drag & drop {mode === 'epub-to-pdf' ? 'EPUB e-book' : 'PDF document'} here</p>

          <input
            ref={inputRef}
            type="file"
            accept={mode === 'epub-to-pdf' ? '.epub' : '.pdf'}
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
          />
          <label className="uploader-choose-btn" onClick={e => e.stopPropagation()}>
            Choose {mode === 'epub-to-pdf' ? 'EPUB' : 'PDF'} File
          </label>
          <p className="uploader-hint">Max {MAX_MB}MB · 100% Free · No signup</p>
        </div>

        {error && <p className="uploader-error" role="alert">{error}</p>}
      </section>
    )
  }

  return (
    <section className="uploader-section" aria-label="File ready for conversion">
      <div className="uploader-layout">
        <div className="uploader-file-col">
          <p className="wpc-col-label">
            <span className="wpc-dot" style={{ background: info.accent }} aria-hidden="true"/>
            File Ready
          </p>
          <div className="uploader-file-card">
            <div className="uploader-file-info">
              <p className="uploader-file-name" title={file.name}>{file.name}</p>
              <p className="uploader-file-size">{fileSizeStr}</p>
            </div>
          </div>
          <button className="wpc-change-btn" onClick={reset}>Change File</button>
        </div>

        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={info.accent} strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        <div className="uploader-settings-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-green" aria-hidden="true"/>
            Ready to Convert
          </p>

          <button
            className="convert-btn"
            onClick={handleProcess}
            disabled={isProcessing}
          >
            {isProcessing ? `Converting...` : `Convert to ${mode === 'epub-to-pdf' ? 'PDF' : 'EPUB'} — Free`}
          </button>

          {error && <p className="uploader-error" role="alert">{error}</p>}
        </div>
      </div>
    </section>
  )
}
