'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

type ConversionMode = 'csv-to-excel' | 'excel-to-csv'

const ACCENT_CSV = '#10b981'
const ACCENT_EXCEL = '#06b6d4'
const MAX_MB = 50

export default function CsvExcelClient() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [mode, setMode] = useState<ConversionMode>('csv-to-excel')
  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [delimiter, setDelimiter] = useState(',')
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const modeInfo = {
    'csv-to-excel': {
      title: 'CSV to Excel',
      accept: ['text/csv', '.csv'],
      accent: ACCENT_CSV,
      bg: '#ecfdf5',
      badge: 'CSV',
    },
    'excel-to-csv': {
      title: 'Excel to CSV',
      accept: ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', '.xls', '.xlsx'],
      accent: ACCENT_EXCEL,
      bg: '#ecf9ff',
      badge: 'XLSX',
    },
  }

  const handleFile = useCallback((f: File) => {
    setError(null)
    const accepted = modeInfo[mode].accept
    const isValid = accepted.some(a => f.type === a || ['.csv', '.xls', '.xlsx'].some(s => f.name.toLowerCase().endsWith(s)))
    if (!isValid) {
      setError(`Invalid file. Expected ${mode === 'csv-to-excel' ? 'CSV' : 'Excel'}.`)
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
      sessionStorage.setItem('qt_delimiter', delimiter)
      sessionStorage.setItem('qt_output_ext', mode === 'csv-to-excel' ? 'xlsx' : 'csv')
      sessionStorage.setItem('qt_tool_path', '/tools/csv-excel-converter')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.removeItem('qt_result_ready')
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
      <section className="uploader-section" aria-label="CSV Excel Converter">
        <div className="mode-toggle-wrapper" style={{ marginBottom: '2rem' }}>
          <div className="mode-toggle" role="tablist" aria-label="Conversion mode">
            {(['csv-to-excel', 'excel-to-csv'] as ConversionMode[]).map(m => (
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
          aria-label={`Drop zone for ${mode === 'csv-to-excel' ? 'CSV' : 'Excel'} files`}
        >
          <div className="uploader-icon" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={info.accent} strokeWidth="1.4">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              <line x1="8" y1="9" x2="16" y2="9"/>
              <line x1="8" y1="13" x2="16" y2="13"/>
            </svg>
          </div>
          <h2 className="uploader-title">Upload {mode === 'csv-to-excel' ? 'CSV' : 'Excel'} File</h2>
          <p className="uploader-sub">Drag & drop {mode === 'csv-to-excel' ? 'CSV' : 'XLS/XLSX'} file here</p>

          <input
            ref={inputRef}
            type="file"
            accept={mode === 'csv-to-excel' ? '.csv' : '.xls,.xlsx'}
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
          />
          <label className="uploader-choose-btn" onClick={e => e.stopPropagation()}>
            Choose {mode === 'csv-to-excel' ? 'CSV' : 'Excel'} File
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
            Conversion Settings
          </p>

          {mode === 'csv-to-excel' && (
            <div className="uploader-settings-group">
              <label className="uploader-setting-label">Delimiter</label>
              <select value={delimiter} onChange={e => setDelimiter(e.target.value)} aria-label="Select delimiter">
                <option value=",">Comma (,)</option>
                <option value=";">Semicolon (;)</option>
                <option value="\t">Tab</option>
                <option value="|">Pipe (|)</option>
              </select>
            </div>
          )}

          <button
            className="convert-btn"
            onClick={handleProcess}
            disabled={isProcessing}
          >
            {isProcessing ? `Converting...` : `Convert to ${mode === 'csv-to-excel' ? 'Excel' : 'CSV'} — Free`}
          </button>

          {error && <p className="uploader-error" role="alert">{error}</p>}
        </div>
      </div>
    </section>
  )
}
