'use client'
import { useState, useCallback, useRef } from 'react'
import JSZip from 'jszip'

type OutputFormat = 'jpg' | 'png'
type Resolution   = '1x' | '2x' | '3x'

interface ConvertedPage {
  pageNum: number
  dataUrl: string
  width: number
  height: number
  sizeKB: number
}

const SCALE_MAP: Record<Resolution, number> = { '1x': 1, '2x': 2, '3x': 3 }
const DPI_MAP:   Record<Resolution, string>  = { '1x': '72 DPI', '2x': '150 DPI', '3x': '300 DPI' }

export default function PdfToImageClient() {
  /* ── state ── */
  const [isDragOver, setIsDragOver]       = useState(false)
  const [file, setFile]                   = useState<File | null>(null)
  const [pageCount, setPageCount]         = useState(0)
  const [format, setFormat]               = useState<OutputFormat>('jpg')
  const [resolution, setResolution]       = useState<Resolution>('2x')
  const [quality, setQuality]             = useState(92)          // only for jpg
  const [pages, setPages]                 = useState<ConvertedPage[]>([])
  const [converting, setConverting]       = useState(false)
  const [progress, setProgress]           = useState(0)           // 0-100
  const [error, setError]                 = useState<string | null>(null)
  const [step, setStep]                   = useState<'upload' | 'options' | 'result'>('upload')
  const [zipping, setZipping]             = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)

  /* ── file validation ── */
  const handleFile = useCallback((f: File) => {
    setError(null)
    if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) {
      setError('Please upload a valid PDF file.')
      return
    }
    if (f.size > 50 * 1024 * 1024) {
      setError('File too large. Maximum size is 50 MB.')
      return
    }
    setFile(f)
    setPages([])
    setProgress(0)
    // Quick page count preview
    countPages(f)
    setStep('options')
  }, [])

  async function countPages(f: File) {
    try {
      const { getDocument } = await import('pdfjs-dist')
      // @ts-expect-error — worker path
      const pdfjsLib = await import('pdfjs-dist')
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`
      const buf = await f.arrayBuffer()
      const doc = await getDocument({ data: buf }).promise
      setPageCount(doc.numPages)
      await doc.destroy()
    } catch {
      setPageCount(0)
    }
  }

  /* ── main convert ── */
  async function convertPdf() {
    if (!file) return
    setConverting(true)
    setError(null)
    setProgress(0)
    setPages([])

    try {
      const pdfjsLib = await import('pdfjs-dist')
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`

      const buf  = await file.arrayBuffer()
      const doc  = await pdfjsLib.getDocument({ data: buf }).promise
      const total = doc.numPages
      setPageCount(total)

      const scale = SCALE_MAP[resolution]
      const results: ConvertedPage[] = []

      for (let i = 1; i <= total; i++) {
        const page      = await doc.getPage(i)
        const viewport  = page.getViewport({ scale })

        const canvas  = document.createElement('canvas')
        canvas.width  = viewport.width
        canvas.height = viewport.height
        const ctx = canvas.getContext('2d')!

        // White bg for JPG
        if (format === 'jpg') {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
        }

        await page.render({ canvasContext: ctx, viewport }).promise

        const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png'
        const qual     = format === 'jpg' ? quality / 100 : undefined
        const dataUrl  = canvas.toDataURL(mimeType, qual)

        // Estimate size
        const base64 = dataUrl.split(',')[1]
        const sizeKB  = Math.round((base64.length * 3) / 4 / 1024)

        results.push({
          pageNum: i,
          dataUrl,
          width:   Math.round(viewport.width),
          height:  Math.round(viewport.height),
          sizeKB,
        })

        setProgress(Math.round((i / total) * 100))
        // Let UI breathe
        await new Promise(r => setTimeout(r, 10))
      }

      await doc.destroy()
      setPages(results)
      setStep('result')
    } catch (err) {
      console.error(err)
      setError('Conversion failed. The PDF may be password-protected or corrupted.')
    } finally {
      setConverting(false)
    }
  }

  /* ── single page download ── */
  function downloadPage(page: ConvertedPage) {
    const baseName = file?.name.replace(/\.pdf$/i, '') ?? 'document'
    const ext      = format === 'jpg' ? 'jpg' : 'png'
    const a        = document.createElement('a')
    a.href         = page.dataUrl
    a.download     = `${baseName}-page-${page.pageNum}.${ext}`
    a.click()
  }

  /* ── ZIP all pages ── */
  async function downloadAll() {
    if (!pages.length) return
    setZipping(true)
    try {
      const zip      = new JSZip()
      const baseName = file?.name.replace(/\.pdf$/i, '') ?? 'document'
      const ext      = format === 'jpg' ? 'jpg' : 'png'
      const folder   = zip.folder(baseName)!
      for (const p of pages) {
        const base64 = p.dataUrl.split(',')[1]
        folder.file(`page-${String(p.pageNum).padStart(3, '0')}.${ext}`, base64, { base64: true })
      }
      const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } })
      const url  = URL.createObjectURL(blob)
      const a    = document.createElement('a')
      a.href     = url
      a.download = `${baseName}-images.zip`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      setError('ZIP creation failed. Try downloading pages individually.')
    } finally {
      setZipping(false)
    }
  }

  /* ── reset ── */
  function reset() {
    setFile(null); setPages([]); setPageCount(0)
    setProgress(0); setError(null); setStep('upload')
    if (inputRef.current) inputRef.current.value = ''
  }

  /* ════════════════════════════════════════
     RENDER
  ════════════════════════════════════════ */
  return (
    <section className="p2i-section">

      {/* ── STEP 1: UPLOAD ── */}
      {step === 'upload' && (
        <div
          className={`p2i-dropzone ${isDragOver ? 'p2i-dropzone-active' : ''}`}
          onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={e => { e.preventDefault(); setIsDragOver(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]) }}
          role="button"
          tabIndex={0}
          aria-label="Upload PDF file"
          onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
          onClick={() => inputRef.current?.click()}
        >
          <div className="p2i-drop-icon">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
              <path d="M14 2v6h6"/>
              <path d="M9 13h6M12 10v6"/>
            </svg>
          </div>
          <h3 className="p2i-drop-title">Drop your PDF here</h3>
          <p className="p2i-drop-sub">or click to browse files — up to 50 MB</p>
          <input
            ref={inputRef}
            type="file"
            accept="application/pdf,.pdf"
            className="p2i-input"
            aria-label="Select PDF file"
            onChange={e => { if (e.target.files?.[0]) handleFile(e.target.files[0]) }}
            onClick={e => e.stopPropagation()}
          />
          <button
            className="p2i-choose-btn"
            type="button"
            onClick={e => { e.stopPropagation(); inputRef.current?.click() }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Choose PDF File
          </button>
          <p className="p2i-drop-hint">PDF only · Max 50 MB · 100% Private — Never Uploaded</p>

          {/* Feature chips */}
          <div className="p2i-chips">
            {['All Pages Converted','JPG & PNG Output','High Resolution','Free Forever','No Signup'].map(c => (
              <span key={c} className="p2i-chip">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {error && <p className="p2i-error" role="alert">{error}</p>}

      {/* ── STEP 2: OPTIONS ── */}
      {step === 'options' && file && (
        <div className="p2i-options-card">
          {/* File info */}
          <div className="p2i-file-info">
            <div className="p2i-fi-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <path d="M14 2v6h6"/>
              </svg>
            </div>
            <div className="p2i-fi-text">
              <p className="p2i-fi-name">{file.name}</p>
              <p className="p2i-fi-meta">
                {(file.size / 1024 / 1024).toFixed(2)} MB
                {pageCount > 0 && ` · ${pageCount} page${pageCount !== 1 ? 's' : ''}`}
              </p>
            </div>
            <button className="p2i-fi-change" onClick={reset} aria-label="Remove file">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          {/* Format choice */}
          <div className="p2i-opt-group">
            <label className="p2i-opt-label">Output Format</label>
            <div className="p2i-fmt-tabs">
              {(['jpg','png'] as OutputFormat[]).map(f => (
                <button
                  key={f}
                  className={`p2i-fmt-tab ${format === f ? 'p2i-fmt-tab-active' : ''}`}
                  onClick={() => setFormat(f)}
                  type="button"
                >
                  <span className={`p2i-fmt-dot p2i-dot-${f}`} />
                  {f.toUpperCase()}
                  <span className="p2i-fmt-hint">
                    {f === 'jpg' ? '· Smaller size' : '· Lossless'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Resolution */}
          <div className="p2i-opt-group">
            <label className="p2i-opt-label">
              Resolution
              <span className="p2i-opt-badge">{DPI_MAP[resolution]}</span>
            </label>
            <div className="p2i-res-tabs">
              {(['1x','2x','3x'] as Resolution[]).map(r => (
                <button
                  key={r}
                  className={`p2i-res-tab ${resolution === r ? 'p2i-res-tab-active' : ''}`}
                  onClick={() => setResolution(r)}
                  type="button"
                >
                  {r}
                  <span className="p2i-res-sub">
                    {r === '1x' ? 'Fast' : r === '2x' ? 'Balanced' : 'Best'}
                  </span>
                </button>
              ))}
            </div>
            <p className="p2i-opt-hint">Higher resolution = larger file size & slower processing</p>
          </div>

          {/* Quality — JPG only */}
          {format === 'jpg' && (
            <div className="p2i-opt-group">
              <label className="p2i-opt-label">
                JPEG Quality
                <span className="p2i-opt-badge">{quality}%</span>
              </label>
              <input
                type="range"
                min={50} max={100} step={1}
                value={quality}
                onChange={e => setQuality(Number(e.target.value))}
                className="p2i-slider"
                aria-label="JPEG quality"
              />
              <div className="p2i-slider-hints">
                <span>50% — Smaller</span>
                <span>100% — Best Quality</span>
              </div>
            </div>
          )}

          {/* Convert button */}
          <button
            className="p2i-convert-btn"
            onClick={convertPdf}
            disabled={converting}
            type="button"
          >
            {converting ? (
              <>
                <span className="p2i-btn-spinner" />
                Converting… {progress > 0 && `(${progress}%)`}
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                  <path d="M14 2v6h6"/><path d="M9 13h6M12 10v6"/>
                </svg>
                Convert {pageCount > 0 ? `All ${pageCount} Pages` : 'to Images'} — Free
              </>
            )}
          </button>

          {/* Progress bar */}
          {converting && (
            <div className="p2i-progress-wrap" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="p2i-progress-bar" style={{ width: `${progress}%` }} />
              <p className="p2i-progress-text">
                Processing page {Math.ceil(pageCount * progress / 100)} of {pageCount}…
              </p>
            </div>
          )}
        </div>
      )}

      {/* ── STEP 3: RESULT ── */}
      {step === 'result' && pages.length > 0 && (
        <div className="p2i-result-wrap">
          {/* Result header */}
          <div className="p2i-result-header">
            <div className="p2i-result-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              Conversion Complete
            </div>
            <div className="p2i-result-meta">
              <span>{pages.length} image{pages.length !== 1 ? 's' : ''} ready</span>
              <span className="p2i-rmt-dot" />
              <span>{format.toUpperCase()} · {DPI_MAP[resolution]}</span>
              <span className="p2i-rmt-dot" />
              <span>{pages.reduce((s, p) => s + p.sizeKB, 0).toLocaleString()} KB total</span>
            </div>
          </div>

          {/* Download all */}
          <div className="p2i-dl-bar">
            <button className="p2i-dl-all-btn" onClick={downloadAll} disabled={zipping} type="button">
              {zipping ? (
                <><span className="p2i-btn-spinner p2i-spinner-white" />Creating ZIP…</>
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download All as ZIP ({pages.length} images)
                </>
              )}
            </button>
            <button className="p2i-convert-again-btn" onClick={reset} type="button">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3 12a9 9 0 1018 0 9 9 0 00-18 0"/><path d="M3 12V6h6"/>
              </svg>
              Convert Another PDF
            </button>
          </div>

          {/* Pages grid */}
          <div className="p2i-pages-grid">
            {pages.map(pg => (
              <div key={pg.pageNum} className="p2i-page-card">
                <div className="p2i-page-thumb-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pg.dataUrl}
                    alt={`PDF page ${pg.pageNum} converted to ${format.toUpperCase()}`}
                    className="p2i-page-thumb"
                    loading="lazy"
                  />
                  <div className="p2i-page-num-badge">Page {pg.pageNum}</div>
                </div>
                <div className="p2i-page-info">
                  <span className="p2i-page-dims">{pg.width} × {pg.height} px</span>
                  <span className="p2i-page-size">{pg.sizeKB} KB</span>
                </div>
                <button
                  className="p2i-dl-page-btn"
                  onClick={() => downloadPage(pg)}
                  type="button"
                  aria-label={`Download page ${pg.pageNum}`}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download {format.toUpperCase()}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Trust row (always shown) ── */}
      {step !== 'result' && (
        <div className="uploader-trust-row" style={{ marginTop: '1.2rem' }}>
          <div className="uploader-trust-item">
            <div className="uti-icon uti-green">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div>
              <p className="uti-title">100% Private</p>
              <p className="uti-desc">PDF never leaves your browser</p>
            </div>
          </div>
          <div className="uploader-trust-item">
            <div className="uti-icon uti-blue">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
            </div>
            <div>
              <p className="uti-title">All Pages at Once</p>
              <p className="uti-desc">Every page converted instantly</p>
            </div>
          </div>
          <div className="uploader-trust-item">
            <div className="uti-icon" style={{ background: 'rgba(124,58,237,0.08)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div>
              <p className="uti-title">Instant &amp; Free</p>
              <p className="uti-desc">No limits, no signup, forever free</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
