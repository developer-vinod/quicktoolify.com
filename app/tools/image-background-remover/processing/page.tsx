'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'
import StickySkyscraper from '@/components/StickySkyscraper'

const STEPS = [
  'Uploading image to AI...',
  'Analyzing image content...',
  'Detecting subject edges...',
  'Removing background pixels...',
  'Refining edge details...',
  'Generating transparent PNG...',
  'Finalizing output...',
]

export default function ProcessingPage() {
  const router = useRouter()
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [statusMsg, setStatusMsg] = useState(STEPS[0])
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState('your image')
  const [fileSize, setFileSize] = useState('')
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const stepIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    const fileData = sessionStorage.getItem('bgr_file_data')
    const name = sessionStorage.getItem('bgr_file_name') || 'image'
    const size = sessionStorage.getItem('bgr_file_size')
    const fileType = sessionStorage.getItem('bgr_file_type') || 'image/png'

    setFileName(name)
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')

    if (!fileData) {
      router.replace('/tools/image-background-remover')
      return
    }

    // Animate progress bar (fake progress up to 85% while waiting for API)
    progressIntervalRef.current = setInterval(() => {
      setProgress(prev => {
        if (prev >= 85) {
          clearInterval(progressIntervalRef.current!)
          return 85
        }
        return prev + Math.random() * 2.5
      })
    }, 400)

    // Cycle step messages every ~2 seconds
    stepIntervalRef.current = setInterval(() => {
      setStepIndex(prev => {
        const next = Math.min(prev + 1, STEPS.length - 1)
        setStatusMsg(STEPS[next])
        return next
      })
    }, 2000)

    // Run background removal via API
    const run = async () => {
      try {
        // Convert data URL or object URL → Blob
        let blob: Blob
        if (fileData.startsWith('data:')) {
          // base64 data URL
          const base64 = fileData.split(',')[1]
          const binaryString = atob(base64)
          const bytes = new Uint8Array(binaryString.length)
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i)
          }
          blob = new Blob([bytes], { type: fileType })
        } else {
          // object URL (blob:) — fetch it directly
          const res = await fetch(fileData)
          blob = await res.blob()
        }
        const file = new File([blob], name, { type: fileType })

        // Build FormData for API
        const formData = new FormData()
        formData.append('image', file)

        // Call our Next.js API route
        const response = await fetch('/api/remove-background', {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          let errorMsg = 'Background removal failed. Please try again.'
          try {
            const errData = await response.json()
            if (errData?.error) errorMsg = errData.error
          } catch {
            // ignore
          }
          throw new Error(errorMsg)
        }

        // Get result as blob
        const resultBlob = await response.blob()
        const resultUrl = URL.createObjectURL(resultBlob)

        // Store result in sessionStorage
        sessionStorage.setItem('bgr_result_ready', '1')

        // Store result as base64 so result page can access it
        const reader = new FileReader()
        reader.onload = () => {
          sessionStorage.setItem('bgr_result_url', reader.result as string)
          
          // Clear intervals and show 100%
          clearInterval(progressIntervalRef.current!)
          clearInterval(stepIntervalRef.current!)

          setProgress(100)
          setStepIndex(STEPS.length - 1)
          setStatusMsg('Done! Redirecting...')

          // Revoke object URL after storing as base64
          URL.revokeObjectURL(resultUrl)

          setTimeout(() => {
            router.push('/tools/image-background-remover/result')
          }, 800)
        }
        reader.readAsDataURL(resultBlob)

      } catch (err) {
        clearInterval(progressIntervalRef.current!)
        clearInterval(stepIntervalRef.current!)
        console.error('Background removal error:', err)
        const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.'
        setError(msg)
        setProgress(0)
      }
    }

    run()

    return () => {
      clearInterval(progressIntervalRef.current!)
      clearInterval(stepIntervalRef.current!)
    }
  }, [router])

  const circumference = 2 * Math.PI * 54 // r=54
  const dashOffset = circumference - (progress / 100) * circumference

  return (
    <div className="proc-page">
      <StickySkyscraper />
      <main className="proc-main container">
        {/* Breadcrumb */}
        <nav className="proc-breadcrumb proc-breadcrumb-top">
          <Link href="/">Home</Link><span>›</span>
          <Link href="/category/image-tools">Image Tools</Link><span>›</span>
          <Link href="/tools/image-background-remover">Image Background Remover</Link><span>›</span>
          <span className="proc-bc-active">Processing</span>
        </nav>

        {/* Hero title */}
        <div className="proc-hero">
          <h1 className="proc-hero-title">Your File is Being Processed <span className="proc-sparkle">✦</span></h1>
          <p className="proc-hero-sub">Hang tight! Our AI is working its magic to remove the background.</p>
        </div>

        {/* Ad banner */}
        <ToolAdSlots type="728x90" className="proc-ad-top" />

        {/* 3-column layout */}
        <div className="proc-grid">

          {/* LEFT — file details */}
          <aside className="proc-sidebar-left">
            <div className="proc-detail-card">
              <h3 className="proc-detail-title">Processing Details</h3>
              <ul className="proc-detail-list">
                <li>
                  <div className="pdl-icon pdl-purple"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg></div>
                  <div><span className="pdl-label">Tool</span><span className="pdl-val">Image Background Remover</span></div>
                </li>
                <li>
                  <div className="pdl-icon pdl-blue"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none"/><path d="M21 15l-5-5L5 21"/></svg></div>
                  <div><span className="pdl-label">File Name</span><span className="pdl-val">{fileName}</span></div>
                </li>
                {fileSize && (
                  <li>
                    <div className="pdl-icon pdl-green"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg></div>
                    <div><span className="pdl-label">File Size</span><span className="pdl-val">{fileSize}</span></div>
                  </li>
                )}
                <li>
                  <div className="pdl-icon pdl-orange"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                  <div><span className="pdl-label">Processing</span><span className="pdl-val">In Progress</span></div>
                </li>
              </ul>
            </div>

            {/* Trust card */}
            <div className="proc-trust-card">
              <div className="ptc-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10" strokeLinecap="round"/></svg>
              </div>
              <div>
                <p className="ptc-title">Powered by remove.bg AI</p>
                <p className="ptc-sub">Industry-leading AI ensures crisp, clean edges every time. Your image is processed securely.</p>
              </div>
            </div>
          </aside>

          {/* CENTER — progress */}
          <div className="proc-center">
            <div className="proc-progress-card">
              <h2 className="proc-progress-title">Processing Your File...</h2>
              <p className="proc-progress-sub">Please don&apos;t close this page or refresh the browser.</p>

              {error ? (
                <div className="proc-error">
                  <p>{error}</p>
                  <Link href="/tools/image-background-remover" className="proc-retry-btn">← Try Again</Link>
                </div>
              ) : (
                <>
                  {/* Circular progress */}
                  <div className="proc-circle-wrap">
                    <svg width="140" height="140" viewBox="0 0 140 140">
                      <circle cx="70" cy="70" r="54" fill="none" stroke="#e2e8f0" strokeWidth="10"/>
                      <circle
                        cx="70" cy="70" r="54"
                        fill="none"
                        stroke="url(#procGrad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        transform="rotate(-90 70 70)"
                        style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                      />
                      <defs>
                        <linearGradient id="procGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#7c3aed"/>
                          <stop offset="100%" stopColor="#4f46e5"/>
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="proc-circle-pct">{Math.round(progress)}%</div>
                  </div>

                  <p className="proc-status-msg">{statusMsg}</p>

                  {/* Step indicators */}
                  <div className="proc-steps">
                    {['Uploading File', 'Processing File', 'Generating Output'].map((s, i) => {
                      const done = stepIndex > i * 2
                      const active = !done && stepIndex >= i * 2
                      return (
                        <div key={i} className={`proc-step ${done ? 'proc-step-done' : active ? 'proc-step-active' : 'proc-step-pending'}`}>
                          <div className="proc-step-dot">
                            {done ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                              : active ? <div className="proc-step-spinner"/> : null}
                          </div>
                          <span>{s}</span>
                          <span className="proc-step-status">{done ? 'Completed' : active ? 'In Progress' : 'Pending'}</span>
                        </div>
                      )
                    })}
                  </div>

                  {/* What's happening */}
                  <div className="proc-happening">
                    <h4>What&apos;s happening?</h4>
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

          {/* RIGHT — tips */}
          <aside className="proc-sidebar-right">
            <div className="proc-tips-card">
              <h3 className="proc-tips-title">Processing Tips <span className="proc-tips-star">✦</span></h3>
              <ul className="proc-tips-list">
                <li>
                  <div className="ptl-icon ptl-blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
                  <div><p className="ptl-title">Stay on this page</p><p className="ptl-sub">Don&apos;t close or refresh the page while we&apos;re processing your file.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-orange"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                  <div><p className="ptl-title">Larger files take time</p><p className="ptl-sub">High-resolution images may take a little longer to process.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                  <div><p className="ptl-title">remove.bg Powered</p><p className="ptl-sub">Industry-leading AI for clean, precise background removal.</p></div>
                </li>
              </ul>
            </div>
            {/* 300×250 sidebar ad */}
            <ToolAdSlots type="300x250" />
          </aside>

        </div>

        {/* Bottom ad */}
        <ToolAdSlots type="native" className="proc-ad-bottom" />

        {/* Why trust section */}
        <div className="proc-why-section">
          <h2 className="proc-why-title">Why Users Trust <span className="proc-why-purple">QuickToolify</span></h2>
          <div className="proc-why-grid">
            {[
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/></svg>, bg: '#ede9fe', title: 'remove.bg API Quality', description: 'Industry-leading AI for the sharpest, cleanest edge detection available.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, bg: '#dbeafe', title: 'Lightning Fast', description: 'Cloud AI processes your image in seconds, not minutes.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, bg: '#dcfce7', title: 'Secure & Private', description: 'Images are processed and immediately discarded. Never stored.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, bg: '#ffedd5', title: 'Works on Any Device', description: 'Desktop, tablet, or mobile — we\'ve got you covered.' },
            ].map((item, i) => (
              <div key={i} className="proc-why-card">
                <div className="proc-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom notice */}
        <div className="proc-notice">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Please wait while we process your file. You will be automatically redirected to the results page once done.
        </div>

      </main>
    </div>
  )
}
