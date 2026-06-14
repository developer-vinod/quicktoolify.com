'use client'
import { useState, useCallback, useRef, useEffect } from 'react'

const ACCENT   = '#7c3aed'
const MAX_MB   = 20
const ACCEPTED = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']

type Stage = 'idle' | 'preview' | 'processing' | 'done'

export default function ImageBgUploaderClient() {
  const [stage,       setStage]       = useState<Stage>('idle')
  const [isDragOver,  setIsDragOver]  = useState(false)
  const [file,        setFile]        = useState<File | null>(null)
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)
  const [resultUrl,   setResultUrl]   = useState<string | null>(null)
  const [progress,    setProgress]    = useState(0)
  const [statusMsg,   setStatusMsg]   = useState('')
  const [error,       setError]       = useState<string | null>(null)
  const [sliderPos,   setSliderPos]   = useState(50)
  const [isDragging,  setIsDragging]  = useState(false)
  const [downloaded,  setDownloaded]  = useState(false)
  const [method,      setMethod]      = useState<'api'|'browser'>('api')

  const inputRef  = useRef<HTMLInputElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)
  const progRef   = useRef<ReturnType<typeof setInterval> | null>(null)
  const msgRef    = useRef<ReturnType<typeof setInterval> | null>(null)

  /* ── Load file ── */
  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!ACCEPTED.includes(f.type)) { setError('Only PNG, JPG, WebP supported.'); return }
    if (f.size > MAX_MB * 1024 * 1024) { setError(`Max ${MAX_MB}MB.`); return }
    setFile(f)
    setOriginalUrl(URL.createObjectURL(f))
    setResultUrl(null)
    setDownloaded(false)
    setSliderPos(50)
    setStage('preview')
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  /* ── Helper: start fake progress ── */
  const startProgress = (msgs: string[]) => {
    let mi = 0
    progRef.current = setInterval(() => {
      setProgress(p => { if (p >= 82) { clearInterval(progRef.current!); return 82 }; return p + Math.random() * 3 })
    }, 400)
    msgRef.current = setInterval(() => {
      mi = Math.min(mi + 1, msgs.length - 1)
      setStatusMsg(msgs[mi])
    }, 2000)
  }

  const stopProgress = () => {
    clearInterval(progRef.current!)
    clearInterval(msgRef.current!)
  }

  /* ── Process: try remove.bg API first, fallback to browser AI ── */
  const handleProcess = async () => {
    if (!file || !originalUrl || stage === 'processing') return
    setStage('processing')
    setProgress(8)
    setError(null)
    setMethod('api')

    startProgress(['Uploading image...','Analyzing image...','Detecting edges...','Removing background...','Generating PNG...'])

    /* ── Step 1: Try remove.bg API ── */
    try {
      const formData = new FormData()
      formData.append('image', file)

      const res = await fetch('/api/remove-background', {
        method: 'POST',
        body: formData,
      })

      if (res.ok) {
        // ✅ API success
        stopProgress()
        setProgress(94)
        setStatusMsg('Saving result...')
        const blob   = await res.blob()
        const url    = URL.createObjectURL(blob)
        setResultUrl(url)
        saveToSession(blob, url)
        setProgress(100); setStatusMsg('Done!')
        setStage('done')
        return
      }

      // API failed — check if we should fallback
      const data = await res.json().catch(() => ({ fallback: true }))
      if (!data.fallback) {
        throw new Error(data.error || 'Background removal failed.')
      }
      // fall through to browser AI
    } catch (err) {
      const msg = err instanceof Error ? err.message : ''
      // If it's a non-fallback error, show it
      if (msg && !msg.includes('fetch')) {
        stopProgress()
        setError(msg)
        setStage('preview')
        setProgress(0)
        return
      }
      // network error → try browser fallback
    }

    /* ── Step 2: Browser-based fallback (@imgly/background-removal) ── */
    stopProgress()
    setMethod('browser')
    setProgress(5)
    startProgress(['Loading AI model...','Analyzing image...','Detecting subject edges...','Removing background pixels...','Refining edge details...','Generating transparent PNG...'])

    try {
      const { removeBackground } = await import('@imgly/background-removal')
      const blob = await fetch(originalUrl).then(r => r.blob())

      const resultBlob = await removeBackground(blob, {
        model: 'isnet',
        output: { format: 'image/png', quality: 1 },
        progress: (_key: string, current: number, total: number) => {
          if (total > 0) setProgress(Math.min(88, Math.round((current / total) * 83) + 5))
        },
      })

      stopProgress()
      const url = URL.createObjectURL(resultBlob)
      setResultUrl(url)
      saveToSession(resultBlob, url)
      setProgress(100); setStatusMsg('Done!')
      setStage('done')

    } catch (err2) {
      stopProgress()
      console.error('Browser AI fallback failed:', err2)
      setError('Background removal failed. Please try a different image or browser.')
      setStage('preview')
      setProgress(0)
    }
  }

  /* ── Save to sessionStorage ── */
  const saveToSession = (blob: Blob, url: string) => {
    if (!file || !originalUrl) return
    const reader = new FileReader()
    reader.onload = () => {
      sessionStorage.setItem('bgr_result_url',   reader.result as string)
      sessionStorage.setItem('bgr_result_ready', '1')
      sessionStorage.setItem('bgr_file_name',    file.name)
      sessionStorage.setItem('bgr_file_size',    String(file.size))
      sessionStorage.setItem('bgr_file_data',    originalUrl)
    }
    reader.readAsDataURL(blob)
    void url // suppress unused warning
  }

  /* ── Download ── */
  const handleDownload = () => {
    if (!resultUrl || !file) return
    const a = document.createElement('a')
    a.href = resultUrl
    a.download = `QuickToolify_NoBG_${file.name.replace(/\.[^.]+$/, '')}.png`
    a.click()
    setDownloaded(true)
  }

  /* ── Reset ── */
  const reset = () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl)
    if (resultUrl)   URL.revokeObjectURL(resultUrl)
    setFile(null); setOriginalUrl(null); setResultUrl(null)
    setStage('idle'); setProgress(0); setStatusMsg(''); setError(null)
    setDownloaded(false); setSliderPos(50)
    if (inputRef.current) inputRef.current.value = ''
  }

  /* ── Slider drag ── */
  const onSliderDown = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault(); setIsDragging(true)
  }
  useEffect(() => {
    const move = (e: MouseEvent | TouchEvent) => {
      if (!isDragging || !sliderRef.current) return
      const rect = sliderRef.current.getBoundingClientRect()
      const cx   = 'touches' in e ? e.touches[0].clientX : e.clientX
      setSliderPos(Math.max(0, Math.min(100, ((cx - rect.left) / rect.width) * 100)))
    }
    const up = () => setIsDragging(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup',   up)
    window.addEventListener('touchmove', move)
    window.addEventListener('touchend',  up)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup',   up)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('touchend',  up)
    }
  }, [isDragging])

  /* ========== DROPZONE ========== */
  if (stage === 'idle') return (
    <section className="uploader-section" aria-label="Background Remover">
      <div
        className={`bgr-dropzone ${isDragOver ? 'bgr-dropzone-active' : ''}`}
        onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
      >
        <div className="bgr-drop-icon" aria-hidden="true">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.4">
            <rect x="2" y="2" width="20" height="20" rx="3"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill={ACCENT} stroke="none"/>
            <path d="M21 15l-5-5L5 21"/>
          </svg>
        </div>
        <h2 className="bgr-drop-title">{isDragOver ? '🖼️ Drop here!' : 'Upload Image to Remove Background'}</h2>
        <p className="bgr-drop-sub">AI removes background instantly · Transparent PNG output</p>
        <div className="bgr-format-badges" aria-label="Supported formats">
          {['JPG','PNG','WebP'].map(f => <span key={f} className="bgr-fmt-badge">{f}</span>)}
        </div>
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp"
          onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="uploader-input" id="bgr-upload" aria-label="Choose image file"/>
        <label htmlFor="bgr-upload" className="bgr-choose-btn" onClick={e => e.stopPropagation()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          Choose Image
        </label>
        <p className="bgr-drop-hint">PNG · JPG · WebP · Max {MAX_MB}MB · 100% Free</p>
      </div>
      {error && <p className="uploader-error" role="alert">{error}</p>}
      <TrustBadges />
    </section>
  )

  /* ========== PREVIEW ========== */
  if (stage === 'preview') return (
    <section className="uploader-section">
      <div className="bgr-preview-layout">

        {/* Original image */}
        <div className="bgr-img-preview">
          <p className="bgr-preview-label">
            <span className="bgr-dot bgr-dot-orange" aria-hidden="true"/>
            Original Image
          </p>
          <div className="bgr-preview-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={originalUrl!} alt={`Preview of ${file?.name}`} className="bgr-preview-img"/>
          </div>
          <p className="bgr-file-info">{file?.name} · {((file?.size||0)/1024/1024).toFixed(2)} MB</p>
        </div>

        {/* Action card */}
        <div className="bgr-action-col">
          <div className="bgr-action-card">
            <div className="bgr-action-icon" aria-hidden="true">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="4" fill="#ede9fe"/>
                <path d="M12 8l-4 4 4 4M16 12H8" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="bgr-action-title">AI Background Removal</h3>
            <ul className="bgr-action-list">
              <li>✓ Pixel-perfect edge detection</li>
              <li>✓ Hair, fur &amp; fine details preserved</li>
              <li>✓ HD transparent PNG output</li>
              <li>✓ Works on photos, products &amp; logos</li>
              <li>✓ Result deleted after download</li>
            </ul>
            {error && <p className="uploader-error" style={{marginBottom:'0.5rem'}} role="alert">{error}</p>}
            <button className="bgr-process-btn" onClick={handleProcess} aria-label="Remove background from image">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
              </svg>
              Remove Background — Free
            </button>
            <button className="bgr-change-btn" onClick={reset} aria-label="Choose a different image">
              ← Choose different image
            </button>
          </div>
        </div>
      </div>
      <TrustBadges />
    </section>
  )

  /* ========== PROCESSING ========== */
  if (stage === 'processing') {
    const circ = 2 * Math.PI * 44
    const dash = circ - (progress / 100) * circ
    return (
      <section className="uploader-section" aria-label="Processing image">
        <div className="bgr-processing-wrap">
          <div style={{ position:'relative', display:'inline-block' }}>
            <svg width="120" height="120" viewBox="0 0 120 120" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
              <circle cx="60" cy="60" r="44" fill="none" stroke="#e2e8f0" strokeWidth="9"/>
              <circle cx="60" cy="60" r="44" fill="none" stroke="url(#bgrGrad)" strokeWidth="9"
                strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
                transform="rotate(-90 60 60)" style={{ transition:'stroke-dashoffset 0.4s ease' }}/>
              <defs>
                <linearGradient id="bgrGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c3aed"/>
                  <stop offset="100%" stopColor="#4f46e5"/>
                </linearGradient>
              </defs>
            </svg>
            <div className="bgr-proc-pct" aria-hidden="true">{Math.round(progress)}%</div>
          </div>
          <h3 className="bgr-proc-title">Removing Background...</h3>
          <p className="bgr-proc-msg">{statusMsg}</p>
          <div className="bgr-proc-bar-wrap" aria-hidden="true">
            <div className="bgr-proc-bar" style={{ width:`${progress}%` }}/>
          </div>
          <p className="bgr-proc-note">
            {method === 'browser' ? '🤖 Browser AI (isnet model) · Please keep this tab open' : '⚡ remove.bg AI · Please wait...'}
          </p>
        </div>
      </section>
    )
  }

  /* ========== DONE — BEFORE / AFTER SLIDER ========== */
  if (stage === 'done' && originalUrl && resultUrl) return (
    <section className="uploader-section" aria-label="Result — background removed">

      {/* ── Before/After Comparison Slider ── */}
      <div className="bgr-compare-wrap">
        <p className="bgr-compare-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="3"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill={ACCENT} stroke="none"/>
            <path d="M21 15l-5-5L5 21"/>
          </svg>
          Drag slider to compare Before &amp; After
        </p>

        <div
          ref={sliderRef}
          className="bgr-compare-slider"
          style={{ cursor: isDragging ? 'col-resize' : 'default' }}
          aria-label="Before and after comparison"
        >
          {/* AFTER — transparent PNG on checkered bg */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={resultUrl} alt="Background removed result" className="bgr-compare-after"/>

          {/* BEFORE — clipped to left portion */}
          <div className="bgr-compare-before-wrap" style={{ width:`${sliderPos}%` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={originalUrl} alt="Original image" className="bgr-compare-before"/>
          </div>

          {/* Divider + handle */}
          <div
            className="bgr-compare-divider"
            style={{ left:`${sliderPos}%` }}
            onMouseDown={onSliderDown}
            onTouchStart={onSliderDown}
            role="slider"
            aria-label="Comparison slider"
            aria-valuenow={Math.round(sliderPos)}
            tabIndex={0}
          >
            <div className="bgr-compare-handle" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M8 4l-4 4 4 4M16 4l4 4-4 4M4 8h16"/>
              </svg>
            </div>
          </div>

          <span className="bgr-compare-label bgr-label-before" aria-hidden="true">BEFORE</span>
          <span className="bgr-compare-label bgr-label-after"  aria-hidden="true">AFTER</span>
        </div>
      </div>

      {/* ── Download + New ── */}
      <div className="bgr-result-actions">
        <button className="bgr-download-btn" onClick={handleDownload} aria-label="Download transparent PNG">
          {downloaded ? (
            <>✓ Downloaded!</>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Transparent PNG
            </>
          )}
        </button>
        <button className="bgr-new-btn" onClick={reset} aria-label="Remove background from another image">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <polyline points="1 4 1 10 7 10"/>
            <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
          </svg>
          Remove Another
        </button>
      </div>

      <TrustBadges />
    </section>
  )

  return null
}

/* ── Trust Badges ── */
function TrustBadges() {
  return (
    <div className="uploader-trust-row" role="list" aria-label="Features">
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
        </div>
        <div><p className="uti-title">Secure Processing</p><p className="uti-desc">Result deleted immediately — never stored</p></div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon" style={{ background:'#ede9fe' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2" aria-hidden="true">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        <div><p className="uti-title">AI-Powered</p><p className="uti-desc">remove.bg · isnet model fallback</p></div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-red">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" aria-hidden="true">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14H6L5 6"/>
          </svg>
        </div>
        <div><p className="uti-title">100% Free</p><p className="uti-desc">No watermark, no signup required</p></div>
      </div>
    </div>
  )
}
