'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

const ACCENT = '#d97706'
const MAX_MB = 200
const ACCEPTED = ['video/mp4', 'video/webm', 'video/quicktime', '.mp4', '.mov', '.webm']

export default function VideoToMp3Client() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [bitrate, setBitrate] = useState(192)
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const isVideo = (f: File) => ACCEPTED.some(a => f.type === a) || ['.mp4', '.mov', '.webm'].some(s => f.name.toLowerCase().endsWith(s))

  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!isVideo(f)) {
      setError('Please upload a valid video file (MP4 / MOV / WEBM).')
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
      sessionStorage.setItem('qt_file_data', reader.result as string)
      sessionStorage.setItem('qt_file_name', file.name)
      sessionStorage.setItem('qt_file_size', String(file.size))
      sessionStorage.setItem('qt_file_type', file.type || 'video/mp4')
      sessionStorage.setItem('qt_tool_name', 'Video to MP3 Converter')
      sessionStorage.setItem('qt_tool_slug', 'video-to-mp3')
      sessionStorage.setItem('qt_output_ext', 'mp3')
      sessionStorage.setItem('qt_bitrate', String(bitrate))
      sessionStorage.setItem('qt_tool_path', '/tools/video-to-mp3')
      sessionStorage.setItem('qt_result_path', '/tools/result')
      sessionStorage.removeItem('qt_result_ready')
      sessionStorage.removeItem('qt_result_url')
      // Navigate to processing page which will handle conversion (WASM/server)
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

  if (!file) {
    return (
      <section className="uploader-section" aria-label="Video to MP3 Converter">
        <div
          className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
          role="region"
          aria-label="Drop zone for video files"
        >
          <div className="uploader-icon" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.4">
              <rect x="3" y="4" width="18" height="14" rx="2"/>
              <path d="M10 9v6l5-3-5-3z"/>
            </svg>
          </div>
          <h2 className="uploader-title">Upload Video to Extract MP3</h2>
          <p className="uploader-sub">Drag & drop MP4 / MOV / WEBM files here, or click to browse</p>

          <input
            ref={inputRef}
            type="file"
            accept="video/*"
            onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="uploader-input"
            aria-label="Choose video file"
          />
          <label className="uploader-choose-btn" onClick={e => e.stopPropagation()}>
            Choose Video File
          </label>
          <p className="uploader-hint">Supports MP4, MOV, WEBM · Max {MAX_MB}MB · 100% Free · No signup</p>
        </div>

        {error && (
          <p className="uploader-error" role="alert">{error}</p>
        )}

      </section>
    )
  }

  return (
    <section className="uploader-section" aria-label="Video to MP3 — file ready">
      <div className="uploader-layout">
        <div className="uploader-file-col">
          <p className="wpc-col-label"><span className="wpc-dot" style={{ background: ACCENT }} aria-hidden="true"/> Video File Ready</p>
          <div className="uploader-file-card">
            <div className="uploader-file-icon" aria-hidden="true">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="14" rx="2" fill="#fff6ed"/><path d="M10 9v6l5-3-5-3z" stroke={ACCENT} strokeWidth="1.6"/></svg>
              <span className="uploader-file-type-badge">VIDEO</span>
            </div>
            <div className="uploader-file-info">
              <p className="uploader-file-name" title={file.name}>{file.name}</p>
              <p className="uploader-file-size">{fileSizeStr}</p>
              <p className="uploader-file-src">{file.type || 'video file'}</p>
            </div>
          </div>

          <button className="wpc-change-btn" onClick={reset} aria-label="Choose a different file">Choose Different File</button>
        </div>

        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>

        <div className="uploader-settings-col">
          <p className="wpc-col-label"><span className="wpc-dot wpc-dot-green" aria-hidden="true"/> Conversion Settings</p>

          <div className="uploader-settings-group">
            <label className="uploader-setting-label">Bitrate (kbps)</label>
            <div className="bitrate-select">
              <select value={bitrate} onChange={e => setBitrate(Number(e.target.value))} aria-label="Select bitrate">
                <option value={64}>64 kbps (low)</option>
                <option value={128}>128 kbps (standard)</option>
                <option value={192}>192 kbps (high)</option>
                <option value={256}>256 kbps (very high)</option>
              </select>
            </div>
          </div>

          <div className="wpc-conversion-preview" aria-label="Converting video to MP3">
            <span className="wpc-conv-from">VIDEO</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            <span className="wpc-conv-to" style={{ color: '#d97706', background: '#fff7ed' }}>MP3</span>
          </div>

          <button className="convert-btn" onClick={handleProcess} disabled={isProcessing} aria-label="Convert to MP3">
            {isProcessing ? 'Converting...' : 'Convert to MP3 — Free'}
          </button>

          {error && <p className="uploader-error" role="alert">{error}</p>}
        </div>
      </div>
    </section>
  )
}
