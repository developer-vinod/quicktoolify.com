'use client'
import { useState, useCallback, useRef } from 'react'

const ACCENT  = '#0891b2'
const MAX_MB  = 10 // HF image processing limit

type Stage = 'idle' | 'preview' | 'processing' | 'done' | 'error'

export default function AiPhotoEnhancerClient() {
  const [stage,       setStage]       = useState<Stage>('idle')
  const [isDragOver,  setIsDragOver]  = useState(false)
  const [file,        setFile]        = useState<File | null>(null)
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)
  const [resultUrl,   setResultUrl]   = useState<string | null>(null)
  const [progress,    setProgress]    = useState(0)
  const [statusMsg,   setStatusMsg]   = useState('')
  const [error,       setError]       = useState<string | null>(null)
  const [downloaded,  setDownloaded]  = useState(false)
  const inputRef  = useRef<HTMLInputElement>(null)
  const progRef   = useRef<ReturnType<typeof setInterval> | null>(null)
  const msgRef    = useRef<ReturnType<typeof setInterval> | null>(null)

  const MSGS = ['Uploading image...', 'Loading AI model...', 'Analyzing image quality...', 'Enhancing details...', 'Sharpening edges...', 'Finalizing output...']

  const handleFile = useCallback((f: File) => {
    setError(null)
    if (!['image/png','image/jpeg','image/jpg','image/webp'].includes(f.type)) {
      setError('Only PNG, JPG, WebP supported.'); return
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setError(`Max ${MAX_MB}MB allowed for AI enhancement.`); return
    }
    setFile(f)
    setOriginalUrl(URL.createObjectURL(f))
    setResultUrl(null); setDownloaded(false); setStage('preview')
  }, [])

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setIsDragOver(false)
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
  }

  const startProgress = () => {
    let i = 0
    setProgress(5); setStatusMsg(MSGS[0])
    progRef.current = setInterval(() => {
      setProgress(p => p >= 82 ? (clearInterval(progRef.current!), 82) : p + Math.random() * 3)
    }, 500)
    msgRef.current = setInterval(() => {
      i = Math.min(i + 1, MSGS.length - 1); setStatusMsg(MSGS[i])
    }, 5000)
  }

  const stopProgress = () => { clearInterval(progRef.current!); clearInterval(msgRef.current!) }

  const handleProcess = async () => {
    if (!file || stage === 'processing') return
    setStage('processing'); setError(null); setProgress(5)
    startProgress()

    try {
      // Convert file to base64
      const fileData: string = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () => reject(new Error('File read failed'))
        reader.readAsDataURL(file)
      })

      const res = await fetch('/api/hf-image-process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileData, slug: 'ai-photo-enhancer' }),
      })

      // Model loading — wait and retry once
      if (res.status === 503) {
        const data = await res.json()
        const wait = Math.min(data.estimated_time ?? 30, 60)
        stopProgress()
        setStatusMsg(`AI model warming up... retrying in ${wait}s`)
        setProgress(10)
        await new Promise(r => setTimeout(r, wait * 1000))
        startProgress()

        const res2 = await fetch('/api/hf-image-process', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fileData, slug: 'ai-photo-enhancer' }),
        })
        if (!res2.ok) {
          const d = await res2.json().catch(() => ({}))
          throw new Error((d as { error?: string }).error || 'Enhancement failed after retry')
        }
        stopProgress(); setProgress(92); setStatusMsg('Saving enhanced photo...')
        const blob2 = await res2.blob()
        const url2  = URL.createObjectURL(blob2)
        setResultUrl(url2); setProgress(100); setStatusMsg('Done!'); setStage('done')
        return
      }

      if (!res.ok) {
        const d = await res.json().catch(() => ({}))
        throw new Error((d as { error?: string }).error || 'Enhancement failed')
      }

      stopProgress(); setProgress(92); setStatusMsg('Saving enhanced photo...')
      const blob = await res.blob()
      const url  = URL.createObjectURL(blob)
      setResultUrl(url); setProgress(100); setStatusMsg('Done!'); setStage('done')
    } catch (err) {
      stopProgress()
      setError(err instanceof Error ? err.message : 'Enhancement failed. Please try again.')
      setStage('error'); setProgress(0)
    }
  }

  const handleDownload = () => {
    if (!resultUrl || !file) return
    const a = document.createElement('a')
    a.href = resultUrl
    a.download = `QuickToolify_Enhanced_${file.name.replace(/\.[^.]+$/, '')}.png`
    a.click(); setDownloaded(true)
  }

  const reset = () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl)
    if (resultUrl)   URL.revokeObjectURL(resultUrl)
    setFile(null); setOriginalUrl(null); setResultUrl(null)
    setStage('idle'); setProgress(0); setStatusMsg(''); setError(null); setDownloaded(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const circ = 2 * Math.PI * 44
  const dash = circ - (progress / 100) * circ

  /* ── DROPZONE ── */
  if (stage === 'idle') return (
    <section className="uploader-section" aria-label="AI Photo Enhancer">
      <div className={`uploader-dropzone ${isDragOver ? 'uploader-dropzone-active' : ''}`}
        onDragOver={e => { e.preventDefault(); setIsDragOver(true) }}
        onDragLeave={() => setIsDragOver(false)} onDrop={handleDrop}
        onClick={() => inputRef.current?.click()} tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        role="region" aria-label="Drop zone for image enhancement">
        <div className="uploader-icon-wrap" aria-hidden="true">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="1.4">
            <rect x="2" y="2" width="20" height="20" rx="3"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill={ACCENT} stroke="none"/>
            <path d="M21 15l-5-5L5 21"/>
            <path d="M18 8l3 3-3 3" strokeWidth="1.8"/>
          </svg>
        </div>
        <h2 className="uploader-title">{isDragOver ? '📸 Drop to Enhance!' : 'Upload Photo to Enhance with AI'}</h2>
        <p className="uploader-subtitle">AI sharpens, denoises & enhances image quality — powered by Hugging Face</p>
        <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap', margin: '0.5rem 0' }}>
          {['Sharpen', 'Denoise', 'Enhance Details', 'Upscale 2x'].map(f => (
            <span key={f} style={{ background: '#e0f7fa', color: ACCENT, border: `1px solid ${ACCENT}33`, borderRadius: 8, padding: '3px 10px', fontSize: '0.8rem', fontWeight: 600 }}>{f}</span>
          ))}
        </div>
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp"
          onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="uploader-input" id="enhancer-upload" aria-label="Choose photo to enhance"/>
        <label htmlFor="enhancer-upload" className="uploader-btn"
          style={{ background: `linear-gradient(135deg, ${ACCENT}, #0e7490)` }}
          onClick={e => e.stopPropagation()}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          Choose Photo to Enhance
        </label>
        <p className="uploader-maxsize">Supports JPG, PNG, WebP · Max {MAX_MB}MB · 100% Free</p>
      </div>
      {error && <p className="uploader-error" role="alert">{error}</p>}
      <TrustBadges />
    </section>
  )

  /* ── PREVIEW ── */
  if (stage === 'preview') return (
    <section className="uploader-section">
      <div className="wpc-convert-layout">
        <div className="wpc-file-col">
          <p className="wpc-col-label"><span className="wpc-dot" style={{ background: '#f59e0b' }} aria-hidden="true"/>Original Photo</p>
          <div className="wpc-preview-box">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={originalUrl!} alt={`Preview of ${file?.name}`} className="wpc-preview-img"/>
          </div>
          <div className="wpc-file-meta">
            <p className="wpc-meta-name" title={file?.name}>{file?.name}</p>
            <p className="wpc-meta-size">{((file?.size||0)/1024/1024).toFixed(2)} MB</p>
          </div>
          <button className="wpc-change-btn" onClick={reset}>← Change Photo</button>
        </div>
        <div className="wpc-arrow-col" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={ACCENT} strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </div>
        <div className="wpc-output-col">
          <p className="wpc-col-label"><span className="wpc-dot wpc-dot-green" aria-hidden="true"/>AI Enhanced Output</p>
          <div style={{ background: '#e0f7fa', borderRadius: 12, padding: '1.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            <p style={{ fontWeight: 600, color: ACCENT, fontSize: '0.9rem' }}>What AI Enhancement Does:</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0.75rem 0 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              {['✓ 2x super-resolution upscaling', '✓ Edge sharpening & detail recovery', '✓ Noise reduction', '✓ Clarity enhancement', '✓ PNG output (lossless)'].map((t, i) => (
                <li key={i} style={{ fontSize: '0.85rem', color: '#0e7490' }}>{t}</li>
              ))}
            </ul>
          </div>
          {error && <p className="uploader-error" role="alert">{error}</p>}
          <button className="wpc-convert-btn" style={{ background: `linear-gradient(135deg, ${ACCENT}, #0e7490)` }}
            onClick={handleProcess} aria-label="Enhance photo with AI">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Enhance Photo — Free
          </button>
          <p style={{ fontSize: '0.75rem', color: '#64748b', textAlign: 'center', margin: '0.5rem 0 0' }}>
            🤖 Powered by Hugging Face AI · May take 20–60s
          </p>
        </div>
      </div>
      <TrustBadges />
    </section>
  )

  /* ── PROCESSING ── */
  if (stage === 'processing') return (
    <section className="uploader-section" aria-label="Enhancing photo">
      <div className="bgr-processing-wrap">
        <svg width="120" height="120" viewBox="0 0 120 120" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <circle cx="60" cy="60" r="44" fill="none" stroke="#e2e8f0" strokeWidth="9"/>
          <circle cx="60" cy="60" r="44" fill="none" stroke="url(#enhGrad)" strokeWidth="9"
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
            transform="rotate(-90 60 60)" style={{ transition: 'stroke-dashoffset 0.4s ease' }}/>
          <defs><linearGradient id="enhGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor={ACCENT}/><stop offset="100%" stopColor="#0e7490"/></linearGradient></defs>
        </svg>
        <div className="bgr-proc-pct" aria-hidden="true" style={{ marginTop: '-3.5rem', marginBottom: '2.5rem', color: ACCENT }}>{Math.round(progress)}%</div>
        <h3 className="bgr-proc-title">Enhancing Photo with AI...</h3>
        <p className="bgr-proc-msg">{statusMsg}</p>
        <div className="bgr-proc-bar-wrap" aria-hidden="true"><div className="bgr-proc-bar" style={{ width:`${progress}%`, background: ACCENT }}/></div>
        <p className="bgr-proc-note">🤖 Hugging Face swin2SR model · Keep tab open</p>
      </div>
    </section>
  )

  /* ── ERROR ── */
  if (stage === 'error') return (
    <section className="uploader-section">
      <div style={{ background: '#fef2f2', border: '1.5px solid #fca5a5', borderRadius: 12, padding: '1.5rem', textAlign: 'center' }}>
        <p style={{ color: '#dc2626', fontWeight: 600, marginBottom: '0.75rem' }}>⚠️ {error}</p>
        <button onClick={reset} style={{ padding: '0.7rem 1.5rem', background: ACCENT, color: '#fff', border: 'none', borderRadius: 8, fontWeight: 600, cursor: 'pointer' }}>
          Try Another Image
        </button>
      </div>
    </section>
  )

  /* ── DONE ── */
  if (stage === 'done' && originalUrl && resultUrl) return (
    <section className="uploader-section">
      <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 16, padding: '1.5rem' }}>
        <p style={{ fontWeight: 700, color: '#1e293b', marginBottom: '0.75rem', textAlign: 'center' }}>
          ✅ Photo Enhanced Successfully!
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', marginBottom: '0.4rem', textAlign: 'center' }}>BEFORE</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={originalUrl} alt="Original photo" style={{ width: '100%', borderRadius: 10, border: '1px solid #e2e8f0' }}/>
          </div>
          <div>
            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: ACCENT, marginBottom: '0.4rem', textAlign: 'center' }}>AFTER (AI Enhanced)</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={resultUrl} alt="AI enhanced photo" style={{ width: '100%', borderRadius: 10, border: `1.5px solid ${ACCENT}` }}/>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button onClick={handleDownload} style={{ flex: 1, padding: '0.8rem', background: `linear-gradient(135deg, ${ACCENT}, #0e7490)`, color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            {downloaded ? '✓ Downloaded!' : (<><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Download Enhanced Photo</>)}
          </button>
          <button onClick={reset} style={{ padding: '0.8rem 1.2rem', background: '#f1f5f9', border: '1.5px solid #e2e8f0', borderRadius: 10, fontWeight: 600, cursor: 'pointer', color: '#475569' }}>
            Enhance Another
          </button>
        </div>
      </div>
      <TrustBadges />
    </section>
  )

  return null
}

function TrustBadges() {
  return (
    <div className="uploader-trust-row" role="list" aria-label="Features">
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon" style={{ background: '#e0f7fa' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0891b2" strokeWidth="2" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
        </div>
        <div><p className="uti-title">swin2SR AI Model</p><p className="uti-desc">Hugging Face super-resolution</p></div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-green"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></div>
        <div><p className="uti-title">2x Super-Resolution</p><p className="uti-desc">Real AI enhancement — not CSS filter</p></div>
      </div>
      <div className="uploader-trust-item" role="listitem">
        <div className="uti-icon uti-blue"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
        <div><p className="uti-title">PNG Output</p><p className="uti-desc">Lossless — maximum quality</p></div>
      </div>
    </div>
  )
}
