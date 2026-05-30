'use client'
import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export default function ImageBgUploaderClient() {
  const router = useRouter()
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const ACCEPTED = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
  const MAX_MB = 20

  const handleFile = useCallback((file: File) => {
    setError(null)
    if (!ACCEPTED.includes(file.type)) {
      setError('Only PNG, JPG, and WebP images are supported.')
      return
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`File too large. Maximum size is ${MAX_MB}MB.`)
      return
    }
    setSelectedFile(file)
    const url = URL.createObjectURL(file)
    setPreview(url)
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) handleFile(e.target.files[0])
  }

  const handleProcess = async () => {
    if (!selectedFile) return
    // Store file as base64 in sessionStorage for the processing page
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('bgr_file_data', reader.result as string)
      sessionStorage.setItem('bgr_file_name', selectedFile.name)
      sessionStorage.setItem('bgr_file_size', String(selectedFile.size))
      sessionStorage.setItem('bgr_file_type', selectedFile.type)
      router.push('/tools/image-background-remover/processing')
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
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </div>
            <h3 className="uploader-title">Upload Your Image</h3>
            <p className="uploader-subtitle">Drag &amp; drop your image here or click to browse</p>
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleChange} className="uploader-input" id="bgr-upload"/>
            <label htmlFor="bgr-upload" className="uploader-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Choose Image File
            </label>
            <p className="uploader-maxsize">Supports PNG, JPG, WebP · Max {MAX_MB}MB</p>
          </div>
          {error && <p className="uploader-error">{error}</p>}
        </>
      ) : (
        <div className="uploader-preview-wrap">
          <div className="uploader-preview-img-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview!} alt="Preview" className="uploader-preview-img" />
            <div className="uploader-preview-overlay">
              <span className="uploader-preview-badge">Original</span>
            </div>
          </div>
          <div className="uploader-preview-info">
            <div className="uploader-file-meta">
              <div className="ufm-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="#7c3aed" stroke="none"/><path d="M21 15l-5-5L5 21"/></svg>
                <span className="ufm-name">{selectedFile.name}</span>
              </div>
              <div className="ufm-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M13 2v6h6"/></svg>
                <span className="ufm-size">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB · {selectedFile.type.split('/')[1].toUpperCase()}</span>
              </div>
            </div>
            <button className="uploader-btn uploader-process-btn" onClick={handleProcess}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              Remove Background
            </button>
            <button className="uploader-change-btn" onClick={() => { setSelectedFile(null); setPreview(null) }}>
              ← Choose different image
            </button>
          </div>
        </div>
      )}

      {/* Trust badges */}
      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div><p className="uti-title">Secure Processing</p><p className="uti-desc">Runs entirely in your browser — never uploaded</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <div><p className="uti-title">AI-Powered</p><p className="uti-desc">Smart edge detection for clean cutouts</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-red">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
          </div>
          <div><p className="uti-title">100% Private</p><p className="uti-desc">Image stays on your device, auto-cleared after</p></div>
        </div>
      </div>
    </section>
  )
}
