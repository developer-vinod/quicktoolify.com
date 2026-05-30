'use client'
import { useState } from 'react'

interface ToolUploaderProps {
  title: string
  subtitle: string
  maxFileSize: string
  accept?: string
  acceptLabel?: string
  buttonLabel?: string
}

export default function ToolUploader({
  title,
  subtitle,
  maxFileSize,
  accept = '.pdf',
  acceptLabel = 'PDF',
  buttonLabel = 'Choose PDF File',
}: ToolUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(true) }
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(false) }
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files.length > 0) setSelectedFile(e.dataTransfer.files[0])
  }
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) setSelectedFile(e.target.files[0])
  }

  return (
    <section className="uploader-section">

      {/* Drop zone */}
      <div
        className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {selectedFile ? (
          <>
            {/* File selected state */}
            <div className="uploader-file-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <path d="M14 2v6h6"/>
              </svg>
            </div>
            <p className="uploader-filename">{selectedFile.name}</p>
            <p className="uploader-filesize">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            <button className="uploader-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              {buttonLabel}
            </button>
          </>
        ) : (
          <>
            {/* Upload icon */}
            <div className="uploader-icon-wrap">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </div>

            <h3 className="uploader-title">{title}</h3>
            <p className="uploader-subtitle">{subtitle}</p>

            <input
              type="file"
              accept={accept}
              onChange={handleFileSelect}
              className="uploader-input"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="uploader-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              {buttonLabel}
            </label>

            <p className="uploader-maxsize">Maximum file size: {maxFileSize}</p>
          </>
        )}
      </div>

      {/* 3 trust badges below the drop zone */}
      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div>
            <p className="uti-title">Secure Processing</p>
            <p className="uti-desc">Your files are protected with 256-bit SSL, very secure</p>
          </div>
        </div>

        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <div>
            <p className="uti-title">Instant Conversion</p>
            <p className="uti-desc">Get your results in just a few seconds</p>
          </div>
        </div>

        <div className="uploader-trust-item">
          <div className="uti-icon uti-red">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
            </svg>
          </div>
          <div>
            <p className="uti-title">100% Private</p>
            <p className="uti-desc">Files are automatically deleted after 1 hour</p>
          </div>
        </div>
      </div>

    </section>
  )
}
