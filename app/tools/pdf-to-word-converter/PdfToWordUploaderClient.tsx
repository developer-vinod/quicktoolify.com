'use client'
import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export default function PdfToWordUploaderClient() {
  const router = useRouter()
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)

  const MAX_MB = 50

  const handleFile = useCallback((file: File) => {
    setError(null)
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF files are supported.')
      return
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size is ${MAX_MB}MB.`)
      return
    }
    setSelectedFile(file)
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0])
  }

  const handleProcess = async () => {
    if (!selectedFile) return
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('ptw_file_data', reader.result as string)
      sessionStorage.setItem('ptw_file_name', selectedFile.name)
      sessionStorage.setItem('ptw_file_size', String(selectedFile.size))
      router.push('/tools/pdf-to-word-converter/processing')
    }
    reader.readAsDataURL(selectedFile)
  }

  return (
    <section className="uploader-section">
      {!selectedFile ? (
        <>
          <div
            className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true) }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
          >
            <div className="uploader-icon-wrap">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <path d="M14 2v6h6"/>
                <path d="M9 13h6M9 17h4"/>
              </svg>
            </div>
            <h3 className="uploader-title">Upload Your PDF File</h3>
            <p className="uploader-subtitle">Drag &amp; drop your PDF here or click to browse</p>
            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={handleChange}
              className="uploader-input"
              id="ptw-upload"
            />
            <label htmlFor="ptw-upload" className="uploader-btn uploader-btn-red">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Choose PDF File
            </label>
            <p className="uploader-maxsize">Supports PDF · Max {MAX_MB}MB</p>
          </div>
          {error && <p className="uploader-error">{error}</p>}
        </>
      ) : (
        <div className="uploader-preview-wrap">
          <div className="uploader-preview-img-wrap uploader-pdf-wrap">
            <div className="uploader-pdf-icon">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" fill="#fee2e2"/>
                <path d="M14 2v6h6"/>
                <path d="M9 13h6M9 17h4"/>
              </svg>
              <span className="uploader-pdf-label">PDF</span>
            </div>
            <div className="uploader-preview-overlay">
              <span className="uploader-preview-badge">Ready</span>
            </div>
          </div>
          <div className="uploader-preview-info">
            <div className="uploader-file-meta">
              <div className="ufm-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                  <path d="M14 2v6h6"/>
                </svg>
                <span className="ufm-name">{selectedFile.name}</span>
              </div>
              <div className="ufm-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                  <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                  <path d="M13 2v6h6"/>
                </svg>
                <span className="ufm-size">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB · PDF</span>
              </div>
            </div>
            <button className="uploader-btn uploader-process-btn uploader-btn-red" onClick={handleProcess}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              Convert to Word
            </button>
            <button className="uploader-change-btn" onClick={() => setSelectedFile(null)}>
              ← Choose different file
            </button>
          </div>
        </div>
      )}

      {/* Trust badges */}
      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div><p className="uti-title">Secure Processing</p><p className="uti-desc">Your file is processed in-browser, never uploaded</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <div><p className="uti-title">AI-Powered</p><p className="uti-desc">Smart text extraction with layout preservation</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-red">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
            </svg>
          </div>
          <div><p className="uti-title">100% Private</p><p className="uti-desc">File stays on your device, auto-cleared after use</p></div>
        </div>
      </div>
    </section>
  )
}
