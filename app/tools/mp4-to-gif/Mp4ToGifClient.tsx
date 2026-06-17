'use client'
import { useState, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'

const ACCENT = '#ec4899'
const MAX_MB = 200

export default function Mp4ToGifClient() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const [isDragOver, setIsDragOver] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [fps, setFps] = useState(10)
  const [quality, setQuality] = useState(75)
  const [error, setError] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleFile = useCallback((f: File) => {
    setError(null)
    const isVideo = ['video/mp4', 'video/webm', 'video/quicktime'].includes(f.type) || ['.mp4', '.webm', '.mov'].some(s => f.name.toLowerCase().endsWith(s))
    if (!isVideo) {
      setError('Please upload an MP4, WEBM or MOV video file.')
      return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size is ${MAX_MB}MB.`)
      return
    }
    setFile(f)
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
      sessionStorage.setItem('qt_tool_slug', 'mp4-to-gif')
      sessionStorage.setItem('qt_fps', String(fps))
      sessionStorage.setItem('qt_quality', String(quality))
      sessionStorage.setItem('qt_output_ext', 'gif')
      sessionStorage.setItem('qt_tool_path', '/tools/mp4-to-gif')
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

  const fileSizeStr = file
    ? file.size > 1024 * 1024
      ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(0)} KB`
    : ''

  if (!file) {
    return (
      <section className="uploader-section" aria-label="MP4 to GIF Converter">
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
              <circle cx="9" cy="11" r="2" fill={ACCENT}/>
              <circle cx="15" cy="11" r="2" fill={ACCENT}/>
            </svg>
          </div>
          <h2 className="uploader-title">Convert Video to GIF</h2>
          <p className="uploader-sub">Drag & drop MP4, WEBM or MOV videos to create animated GIF</p>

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
          <p className="uploader-hint">Supports MP4, WEBM, MOV · Max {MAX_MB}MB · 100% Free · No signup</p>
        </div>

        {error && <p className="uploader-error" role="alert">{error}</p>}
      </section>
    )
  }

  return (
    <section className="uploader-section" aria-label="MP4 to GIF — ready to convert">
      <div className="uploader-layout">
        <div className="uploader-file-col">
          <p className="wpc-col-label">
            <span className="wpc-dot" style={{ background: ACCENT }} aria-hidden="true"/>
            Video Ready
          </p>
          <div className="uploader-file-card">
            <div className="uploader-file-info">
              <p className="uploader-file-name" title={file.name}>{file.name}</p>
              <p className="uploader-file-size">{fileSizeStr}</p>
              <p className="uploader-file-src">Video file</p>
            </div>
          </div>
          <button className="wpc-change-btn" onClick={reset}>Change File</button>
        </div>

        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>

        <div className="uploader-settings-col">
          <p className="wpc-col-label">
            <span className="wpc-dot wpc-dot-green" aria-hidden="true"/>
            GIF Settings
          </p>

          <div className="uploader-settings-group">
            <label className="uploader-setting-label">Frame Rate (FPS)</label>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={fps}
              onChange={e => setFps(Number(e.target.value))}
              className="uploader-slider"
              aria-label="Frame rate"
            />
            <p style={{ fontSize: '0.875rem', color: '#666' }}>{fps} frames per second</p>
          </div>

          <div className="uploader-settings-group">
            <label className="uploader-setting-label">Quality</label>
            <input
              type="range"
              min="50"
              max="100"
              step="5"
              value={quality}
              onChange={e => setQuality(Number(e.target.value))}
              className="uploader-slider"
              aria-label="Quality"
            />
            <p style={{ fontSize: '0.875rem', color: '#666' }}>{quality}% quality</p>
          </div>

          <button
            className="convert-btn"
            onClick={handleProcess}
            disabled={isProcessing}
            aria-label="Convert to GIF"
          >
            {isProcessing ? `Converting...` : `Convert to GIF — Free`}
          </button>

          {error && <p className="uploader-error" role="alert">{error}</p>}
        </div>
      </div>
    </section>
  )
}
