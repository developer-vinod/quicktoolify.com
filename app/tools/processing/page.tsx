'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'
import StickySkyscraper from '@/components/StickySkyscraper'

const STEPS = [
  'Preparing your file...',
  'Loading AI model...',
  'Analyzing content...',
  'Processing file...',
  'Applying AI magic...',
  'Finalizing output...',
  'Almost done...',
]

const MIN_DISPLAY_MS = 5000

/* ─────────────────────────────────────────
   Tools that use Cloudinary (server-side)
   for better quality output
───────────────────────────────────────── */
const CLOUDINARY_TOOLS = new Set([
  'heic-to-jpg',
  'ai-image-upscaler',
  'image-compressor',
  'image-resizer',
  'webp-converter',
  'jpg-to-png',
  'png-to-jpg',
  'image-cropper',
])

/* ─────────────────────────────────────────
   Tools that use Hugging Face API
   (server-side AI processing)
───────────────────────────────────────── */
const HF_TOOLS = new Set([
  'ai-photo-enhancer',
])

/* ─────────────────────────────────────────
   Hugging Face server-side processing
   (AI photo enhancement via swin2SR)
───────────────────────────────────────── */
async function processWithHuggingFace(
  slug: string,
  fileData: string,
): Promise<{ url: string; size: number }> {
  const res = await fetch('/api/hf-image-process', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileData, slug }),
  })

  // Model loading   –   wait and retry once
  if (res.status === 503) {
    const data = await res.json().catch(() => ({}))
    const wait = Math.min((data as { estimated_time?: number }).estimated_time ?? 30, 60)
    await new Promise(r => setTimeout(r, wait * 1000))

    const res2 = await fetch('/api/hf-image-process', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileData, slug }),
    })
    if (!res2.ok) {
      let msg = 'HF processing failed after retry'
      try { const d = await res2.json(); if (d?.error) msg = d.error } catch { /* ignore */ }
      throw new Error(msg)
    }
    const blob2 = await res2.blob()
    return { url: URL.createObjectURL(blob2), size: blob2.size }
  }

  if (!res.ok) {
    let msg = 'HF processing failed'
    try { const d = await res.json(); if (d?.error) msg = d.error } catch { /* ignore */ }
    throw new Error(msg)
  }

  const blob = await res.blob()
  return { url: URL.createObjectURL(blob), size: blob.size }
}

/* ─────────────────────────────────────────
   Cloudinary server-side processing
───────────────────────────────────────── */
async function processWithCloudinary(
  slug: string,
  fileData: string,
  outputExt: string,
  extra: {
    resizeW?: number
    resizeH?: number
    quality?: number
    targetBytes?: number
    cropX?: number
    cropY?: number
    cropW?: number
    cropH?: number
    upscaleFactor?: number
  } = {},
): Promise<{ url: string; size: number }> {
  const res = await fetch('/api/cloudinary-process', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileData,
      slug,
      options: {
        outputFormat: outputExt,
        quality: extra.quality,
        width: extra.resizeW,
        height: extra.resizeH,
        targetBytes: extra.targetBytes,
        cropX: extra.cropX,
        cropY: extra.cropY,
        cropW: extra.cropW,
        cropH: extra.cropH,
        upscaleFactor: extra.upscaleFactor,
      },
    }),
  })

  if (!res.ok) {
    let msg = 'Cloudinary processing failed'
    try {
      const d = await res.json()
      if (d?.error) msg = d.error
    } catch { /* ignore */ }
    throw new Error(msg)
  }

  const blob = await res.blob()
  return { url: URL.createObjectURL(blob), size: blob.size }
}

/* ─────────────────────────────────────────
   Browser-side image processing per tool
   (fallback for non-Cloudinary tools)
───────────────────────────────────────── */
async function processImage(
  slug: string,
  fileData: string,
  outputExt: string,
  extra: { resizeW?: number; resizeH?: number; quality?: number } = {},
): Promise<{ url: string; size: number }> {
  // helper: resolve blob → { url, size }
  const fromBlob = (b: Blob | null, reject: (e: Error) => void, resolve: (v: { url: string; size: number }) => void, msg: string) => {
    if (!b) return reject(new Error(msg))
    resolve({ url: URL.createObjectURL(b), size: b.size })
  }

  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width  = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')!

      switch (slug) {
        case 'image-compressor': {
          ctx.drawImage(img, 0, 0)
          const compQuality = (extra.quality ?? 80) / 100
          const targetBytes = (() => {
            try { const v = sessionStorage.getItem('qt_target_bytes'); return v ? parseInt(v) : 0 } catch { return 0 }
          })()
          const mime = outputExt === 'png' ? 'image/png' : outputExt === 'webp' ? 'image/webp' : 'image/jpeg'

          if (targetBytes > 0 && mime !== 'image/png') {
            // Binary search quality to hit target size
            let lo = 0.1, hi = 1.0, best: Blob | null = null
            const tryQuality = (q: number): Promise<Blob | null> =>
              new Promise(res => canvas.toBlob(b => res(b), mime, q))

            ;(async () => {
              for (let i = 0; i < 8; i++) {
                const mid = (lo + hi) / 2
                const blob = await tryQuality(mid)
                if (!blob) break
                best = blob
                if (blob.size <= targetBytes) { lo = mid } else { hi = mid }
                if (Math.abs(blob.size - targetBytes) / targetBytes < 0.05) break
              }
              if (best) fromBlob(best, reject, resolve, 'compress failed')
              else canvas.toBlob(b => fromBlob(b, reject, resolve, 'compress failed'), mime, compQuality)
            })()
          } else {
            canvas.toBlob(b => fromBlob(b, reject, resolve, 'compress failed'), mime, compQuality)
          }
          break
        }
        case 'image-resizer': {
          const MAX = 1280
          let w = extra.resizeW || img.naturalWidth
          let h = extra.resizeH || img.naturalHeight
          // fallback: if no custom size, scale to max 1280
          if (!extra.resizeW && !extra.resizeH) {
            if (w > MAX || h > MAX) {
              if (w > h) { h = Math.round(h * MAX / w); w = MAX }
              else        { w = Math.round(w * MAX / h); h = MAX }
            }
          }
          canvas.width = w; canvas.height = h
          ctx.imageSmoothingEnabled = true
          ctx.imageSmoothingQuality = 'high'
          ctx.drawImage(img, 0, 0, w, h)
          const q = (extra.quality ?? 92) / 100
          const mime = outputExt === 'png' ? 'image/png' : outputExt === 'webp' ? 'image/webp' : 'image/jpeg'
          canvas.toBlob(b => fromBlob(b, reject, resolve, 'resize failed'), mime, q)
          break
        }
        case 'jpg-to-png': {
          ctx.drawImage(img, 0, 0)
          canvas.toBlob(b => fromBlob(b, reject, resolve, 'convert failed'), 'image/png')
          break
        }
        case 'png-to-jpg': {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(img, 0, 0)
          canvas.toBlob(b => fromBlob(b, reject, resolve, 'convert failed'), 'image/jpeg', 0.92)
          break
        }
        case 'image-to-pdf': {
          ;(async () => {
            try {
              const { PDFDocument } = await import('pdf-lib')
              const pdfDoc = await PDFDocument.create()
              const imgBytes = await fetch(fileData).then(r => r.arrayBuffer())
              const mimeType = fileData.split(';')[0].split(':')[1]
              const embedded = mimeType === 'image/png'
                ? await pdfDoc.embedPng(imgBytes)
                : await pdfDoc.embedJpg(imgBytes)
              const page = pdfDoc.addPage([embedded.width, embedded.height])
              page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height })
              const pdfBytes = await pdfDoc.save()
              const blob = new Blob([pdfBytes], { type: 'application/pdf' })
              resolve({ url: URL.createObjectURL(blob), size: blob.size })
            } catch (e) { reject(e) }
          })()
          break
        }
        case 'pdf-to-image': {
          ;(async () => {
            try {
              const pdfjsLib = await import('pdfjs-dist')
import SimpleAdSlots from '@/components/SimpleAdSlots'
import GlobalAds from '@/components/GlobalAds'
              pdfjsLib.GlobalWorkerOptions.workerSrc =
                `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`
              const base64 = fileData.split(',')[1]
              const binary = atob(base64)
              const bytes = new Uint8Array(binary.length)
              for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
              const pdf = await pdfjsLib.getDocument({ data: bytes }).promise
              const pg  = await pdf.getPage(1)
              const vp  = pg.getViewport({ scale: 2 })
              const c   = document.createElement('canvas')
              c.width   = vp.width; c.height = vp.height
              await pg.render({ canvasContext: c.getContext('2d')!, canvas: c, viewport: vp } as any).promise
              c.toBlob(b => fromBlob(b, reject, resolve, 'render failed'), 'image/jpeg', 0.92)
            } catch (e) { reject(e) }
          })()
          break
        }
        case 'image-cropper': {
          // Crop coordinates stored separately
          const cropX = (() => { try { return parseInt(sessionStorage.getItem('qt_crop_x') || '0') } catch { return 0 } })()
          const cropY = (() => { try { return parseInt(sessionStorage.getItem('qt_crop_y') || '0') } catch { return 0 } })()
          const cropW = (() => { try { return parseInt(sessionStorage.getItem('qt_crop_w') || '0') } catch { return 0 } })()
          const cropH = (() => { try { return parseInt(sessionStorage.getItem('qt_crop_h') || '0') } catch { return 0 } })()
          const cw = cropW || img.naturalWidth
          const ch = cropH || img.naturalHeight
          canvas.width = cw; canvas.height = ch
          ctx.imageSmoothingEnabled = true
          ctx.imageSmoothingQuality = 'high'
          if (outputExt === 'jpg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cw, ch) }
          ctx.drawImage(img, cropX, cropY, cw, ch, 0, 0, cw, ch)
          const mime = outputExt === 'png' ? 'image/png' : 'image/jpeg'
          const q = (extra.quality ?? 95) / 100
          canvas.toBlob(b => fromBlob(b, reject, resolve, 'crop failed'), mime, q)
          break
        }
        case 'ai-image-upscaler': {
          canvas.width  = img.naturalWidth  * 2
          canvas.height = img.naturalHeight * 2
          ctx.imageSmoothingEnabled = true
          ctx.imageSmoothingQuality = 'high'
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
          canvas.toBlob(b => fromBlob(b, reject, resolve, 'upscale failed'), 'image/png')
          break
        }
        case 'heic-to-jpg':
        case 'webp-converter':
        default: {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(img, 0, 0)
          const outMime = outputExt === 'png' ? 'image/png' : 'image/jpeg'
          canvas.toBlob(b => fromBlob(b, reject, resolve, 'convert failed'), outMime, 0.92)
          break
        }
      }
    }
    img.onerror = () => reject(new Error('Image load failed'))
    img.crossOrigin = 'anonymous'
    img.src = fileData
  })
}

export default function GenericProcessingPage() {
  const router = useRouter()
  const [progress, setProgress]   = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [fileName, setFileName]   = useState('your file')
  const [fileSize, setFileSize]   = useState('')
  const [toolName, setToolName]   = useState('AI Tool')
  const [resultPath, setResultPath] = useState('')
  const [error, setError]         = useState<string | null>(null)
  const startRef  = useRef(Date.now())
  const doneRef   = useRef(false)

  useEffect(() => {
    const fileData   = sessionStorage.getItem('qt_file_data')
    const name       = sessionStorage.getItem('qt_file_name') || 'file'
    const size       = sessionStorage.getItem('qt_file_size')
    const tool       = sessionStorage.getItem('qt_tool_name') || 'AI Tool'
    const slug       = sessionStorage.getItem('qt_tool_slug') || ''
    const outputExt  = sessionStorage.getItem('qt_output_ext') || 'jpg'
    const result     = sessionStorage.getItem('qt_result_path') || '/tools/result'
    const resizeW      = parseInt(sessionStorage.getItem('qt_resize_w')      || '0') || undefined
    const resizeH      = parseInt(sessionStorage.getItem('qt_resize_h')      || '0') || undefined
    const quality      = parseInt(sessionStorage.getItem('qt_quality')       || '0') || undefined
    const upscaleFactor = parseInt(sessionStorage.getItem('qt_upscale_factor') || '2') as 2 | 4
    if (!fileData) { router.replace('/'); return }

    setFileName(name)
    setToolName(tool)
    setResultPath(result)
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')

    const cropX      = parseInt(sessionStorage.getItem('qt_crop_x') || '0') || undefined
    const cropY      = parseInt(sessionStorage.getItem('qt_crop_y') || '0') || undefined
    const cropW      = parseInt(sessionStorage.getItem('qt_crop_w') || '0') || undefined
    const cropH      = parseInt(sessionStorage.getItem('qt_crop_h') || '0') || undefined
    const targetBytes = parseInt(sessionStorage.getItem('qt_target_bytes') || '0') || undefined

    // Progress animation
    const prog = setInterval(() => {
      setProgress(p => p >= 88 ? (clearInterval(prog), 88) : p + Math.random() * 3)
    }, 300)

    // Step cycle
    const step = setInterval(() => {
      setStepIndex(i => Math.min(i + 1, STEPS.length - 1))
    }, MIN_DISPLAY_MS / STEPS.length)

    const finish = (url: string, outputSize: number) => {
      if (doneRef.current) return
      doneRef.current = true
      clearInterval(prog)
      clearInterval(step)
      sessionStorage.setItem('qt_result_url', url)
      sessionStorage.setItem('qt_result_size', String(outputSize))
      sessionStorage.setItem('qt_result_ready', '1')

      const elapsed  = Date.now() - startRef.current
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed)
      setTimeout(() => {
        setProgress(100)
        setTimeout(() => router.push(result), 600)
      }, remaining)
    }

    // ── Route to correct backend ──
    const runProcessing = async () => {
      // 1. Try Hugging Face for HF tools
      if (HF_TOOLS.has(slug)) {
        try {
          const { url: hUrl, size: hSize } = await processWithHuggingFace(slug, fileData)
          finish(hUrl, hSize)
          return
        } catch (hfErr) {
          console.warn('[HuggingFace] failed, falling back to browser:', hfErr)
          // Fall through to browser
        }
      }

      // 2. Try Cloudinary for cloudinary tools
      if (CLOUDINARY_TOOLS.has(slug)) {
        try {
          const { url: cUrl, size: cSize } = await processWithCloudinary(
            slug, fileData, outputExt,
            { resizeW, resizeH, quality, targetBytes, cropX, cropY, cropW, cropH, upscaleFactor },
          )
          finish(cUrl, cSize)
          return
        } catch (cloudErr) {
          console.warn('[Cloudinary] failed, falling back to browser:', cloudErr)
          // Fall through to browser processing
        }
      }

      // 3. Browser-side fallback
      const { url, size: outSize } = await processImage(slug, fileData, outputExt, { resizeW, resizeH, quality })
      finish(url, outSize)
    }

    runProcessing()
      .catch(err => {
        console.error(err)
        clearInterval(prog)
        clearInterval(step)
        setError('Processing failed. Please try a different file.')
        setProgress(0)
      })

    return () => { clearInterval(prog); clearInterval(step) }
  }, [router])

  const circ = 2 * Math.PI * 54
  const dash = circ - (progress / 100) * circ

  return (
    <div className="proc-page">
      <StickySkyscraper />
      <main className="proc-main container">
        <nav className="proc-breadcrumb proc-breadcrumb-top">
          <Link href="/">Home</Link><span>›</span>
          <span className="proc-bc-active">Processing</span>
        </nav>

        <div className="proc-hero">
          <h1 className="proc-hero-title">Your File is Being Processed <span className="proc-sparkle">✦</span></h1>
          <p className="proc-hero-sub">Hang tight! Our AI is working its magic on your file.</p>
        </div>

        {/* ── TOP BANNER AD   –   728×90 ── */}
        <div className="page-banner-ad-wrap">
          <span className="page-banner-ad-label">ADVERTISEMENT</span>
          <ToolAdSlots type="728x90" className="proc-ad-top" />
        </div>

        <div className="proc-grid">
          {/* LEFT */}
          <aside className="proc-sidebar-left">
            <div className="proc-detail-card">
              <h3 className="proc-detail-title">Processing Details</h3>
              <ul className="proc-detail-list">
                <li>
                  <div className="pdl-icon pdl-purple">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
                  </div>
                  <div><span className="pdl-label">Tool</span><span className="pdl-val">{toolName}</span></div>
                </li>
                <li>
                  <div className="pdl-icon pdl-blue">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/></svg>
                  </div>
                  <div><span className="pdl-label">File Name</span><span className="pdl-val">{fileName}</span></div>
                </li>
                {fileSize && (
                  <li>
                    <div className="pdl-icon pdl-green">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>
                    </div>
                    <div><span className="pdl-label">File Size</span><span className="pdl-val">{fileSize}</span></div>
                  </li>
                )}
                <li>
                  <div className="pdl-icon pdl-orange">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <div><span className="pdl-label">Status</span><span className="pdl-val">In Progress</span></div>
                </li>
              </ul>
            </div>
            <div className="proc-trust-card">
              <div className="ptc-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10" strokeLinecap="round"/></svg>
              </div>
              <div><p className="ptc-title">Your data is safe with us</p><p className="ptc-sub">Files are processed entirely in your browser and never uploaded.</p></div>
            </div>
          </aside>

          {/* CENTER */}
          <div className="proc-center">
            <div className="proc-progress-card">
              <h2 className="proc-progress-title">Processing Your File...</h2>
              <p className="proc-progress-sub">Please don't close this page or refresh the browser.</p>

              {error ? (
                <div className="proc-error">
                  <p>{error}</p>
                  <button className="proc-retry-btn" onClick={() => router.back()}>← Go Back</button>
                </div>
              ) : (
                <>
                  <div className="proc-circle-wrap">
                    <svg width="140" height="140" viewBox="0 0 140 140">
                      <circle cx="70" cy="70" r="54" fill="none" stroke="#e2e8f0" strokeWidth="10"/>
                      <circle cx="70" cy="70" r="54" fill="none" stroke="url(#pg)" strokeWidth="10"
                        strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
                        transform="rotate(-90 70 70)" style={{ transition: 'stroke-dashoffset 0.4s ease' }}/>
                      <defs>
                        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#7c3aed"/>
                          <stop offset="100%" stopColor="#4f46e5"/>
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="proc-circle-pct">{Math.round(progress)}%</div>
                  </div>

                  <p className="proc-status-msg">{STEPS[stepIndex]}</p>

                  <div className="proc-steps">
                    {['Uploading File', 'Processing File', 'Generating Output'].map((s, i) => {
                      const done   = stepIndex > i * 2
                      const active = !done && stepIndex >= i * 2
                      return (
                        <div key={i} className={`proc-step ${done ? 'proc-step-done' : active ? 'proc-step-active' : 'proc-step-pending'}`}>
                          <div className="proc-step-dot">
                            {done   ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                             : active ? <div className="proc-step-spinner"/> : null}
                          </div>
                          <span>{s}</span>
                          <span className="proc-step-status">{done ? 'Completed' : active ? 'In Progress' : 'Pending'}</span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="proc-happening">
                    <h4>What's happening?</h4>
                    <ul>
                      {STEPS.slice(0, stepIndex + 1).map((s, i) => (
                        <li key={i} className={i === stepIndex ? 'proc-hap-active' : 'proc-hap-done'}>
                          {i < stepIndex
                            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                            : <div className="proc-hap-spinner"/>}
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <aside className="proc-sidebar-right">
            <div className="proc-tips-card">
              <h3 className="proc-tips-title">Processing Tips <span className="proc-tips-star">✦</span></h3>
              <ul className="proc-tips-list">
                <li>
                  <div className="ptl-icon ptl-blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
                  <div><p className="ptl-title">Stay on this page</p><p className="ptl-sub">Don't close or refresh while we process your file.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-orange"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                  <div><p className="ptl-title">Larger files take time</p><p className="ptl-sub">High-res images may take a bit longer to process.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                  <div><p className="ptl-title">100% Secure</p><p className="ptl-sub">Your file never leaves your browser. Zero uploads.</p></div>
                </li>
              </ul>
            </div>
            <ToolAdSlots type="300x250" />
          </aside>
        </div>

        <div className="proc-notice">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Please wait while we process your file. You will be automatically redirected to the results page once done.
        </div>

        {/* ── BOTTOM BANNER AD 728×90 ── */}
        <div className="page-banner-ad-wrap">
          <span className="page-banner-ad-label">ADVERTISEMENT</span>
          <ToolAdSlots type="728x90" className="proc-ad-bottom-banner" />
        </div>

      </main>
    </div>
  )
}
