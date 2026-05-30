'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'

const STEPS = [
  'Loading AI model...',
  'Analyzing image content...',
  'Detecting subject edges...',
  'Removing background pixels...',
  'Refining edge details...',
  'Generating transparent PNG...',
  'Finalizing output...',
]

const MIN_DISPLAY_MS = 12000 // minimum 12 seconds on this page

export default function ProcessingPage() {
  const router = useRouter()
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [statusMsg, setStatusMsg] = useState(STEPS[0])
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState('your image')
  const [fileSize, setFileSize] = useState('')
  const startTimeRef = useRef<number>(Date.now())
  const doneRef = useRef(false)

  useEffect(() => {
    const fileData = sessionStorage.getItem('bgr_file_data')
    const name = sessionStorage.getItem('bgr_file_name') || 'image'
    const size = sessionStorage.getItem('bgr_file_size')
    setFileName(name)
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')

    if (!fileData) {
      router.replace('/tools/image-background-remover')
      return
    }

    // Animate progress bar independently of actual processing
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) { clearInterval(progressInterval); return 90 }
        return prev + Math.random() * 3
      })
    }, 300)

    // Cycle through step messages
    const stepInterval = setInterval(() => {
      setStepIndex(prev => {
        const next = Math.min(prev + 1, STEPS.length - 1)
        setStatusMsg(STEPS[next])
        return next
      })
    }, MIN_DISPLAY_MS / STEPS.length)

    // Run actual background removal
    const run = async () => {
      try {
        const { removeBackground } = await import('@imgly/background-removal')

        // Convert base64 to blob
        const res = await fetch(fileData)
        const blob = await res.blob()

        const resultBlob = await removeBackground(blob, {
          model: 'isnet',
          output: { format: 'image/png', quality: 1 },
          progress: (key: string, current: number, total: number) => {
            if (total > 0) {
              const pct = Math.round((current / total) * 85)
              setProgress(Math.max(pct, 10))
            }
          },
        })

        // Store result
        const resultUrl = URL.createObjectURL(resultBlob)
        sessionStorage.setItem('bgr_result_url', resultUrl)
        sessionStorage.setItem('bgr_result_ready', '1')

        doneRef.current = true

        // Ensure minimum display time
        const elapsed = Date.now() - startTimeRef.current
        const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed)

        setTimeout(() => {
          setProgress(100)
          setStatusMsg('Done! Redirecting...')
          setTimeout(() => {
            router.push('/tools/image-background-remover/result')
          }, 800)
        }, remaining)

      } catch (err) {
        console.error(err)
        setError('Something went wrong. Please try again.')
        setProgress(0)
      }
    }

    run()

    return () => {
      clearInterval(progressInterval)
      clearInterval(stepInterval)
    }
  }, [router])

  const circumference = 2 * Math.PI * 54 // r=54
  const dashOffset = circumference - (progress / 100) * circumference

  return (
    <div className="proc-page">
      {/* Header */}
      <header className="proc-header">
        <div className="container proc-header-inner">
          <Link href="/" className="proc-brand">
            <div className="proc-brand-logo">Q</div>
            <span><span className="proc-brand-q">Quick</span><span className="proc-brand-t">Toolify</span></span>
          </Link>
          <nav className="proc-breadcrumb">
            <Link href="/">Home</Link><span>›</span>
            <Link href="/category/image-tools">Image Tools</Link><span>›</span>
            <Link href="/tools/image-background-remover">Image Background Remover</Link><span>›</span>
            <span className="proc-bc-active">Processing</span>
          </nav>
        </div>
      </header>

      <main className="proc-main container">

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
                <p className="ptc-title">Your data is safe with us</p>
                <p className="ptc-sub">We never store your files. Processing happens entirely in your browser.</p>
              </div>
            </div>
          </aside>

          {/* CENTER — progress */}
          <div className="proc-center">
            <div className="proc-progress-card">
              <h2 className="proc-progress-title">Processing Your File...</h2>
              <p className="proc-progress-sub">Please don't close this page or refresh the browser.</p>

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

          {/* RIGHT — tips */}
          <aside className="proc-sidebar-right">
            <div className="proc-tips-card">
              <h3 className="proc-tips-title">Processing Tips <span className="proc-tips-star">✦</span></h3>
              <ul className="proc-tips-list">
                <li>
                  <div className="ptl-icon ptl-blue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
                  <div><p className="ptl-title">Stay on this page</p><p className="ptl-sub">Don't close or refresh the page while we're processing your file.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-orange"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                  <div><p className="ptl-title">Larger files take time</p><p className="ptl-sub">High-resolution images may take a little longer to process.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                  <div><p className="ptl-title">100% Secure</p><p className="ptl-sub">Your file is processed in your browser and never uploaded to any server.</p></div>
                </li>
              </ul>
            </div>
            {/* 300×250 sidebar ad */}
            <ToolAdSlots type="300x250" />
          </aside>

        </div>

        {/* Bottom ad — Native Banner (high CTR between content) */}
        <ToolAdSlots type="native" className="proc-ad-bottom" />

        {/* Why trust section */}
        <div className="proc-why-section">
          <h2 className="proc-why-title">Why Users Trust <span className="proc-why-purple">QuickToolify</span></h2>
          <div className="proc-why-grid">
            {[
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/><circle cx="9" cy="14" r="1" fill="#7c3aed" stroke="none"/><circle cx="15" cy="14" r="1" fill="#7c3aed" stroke="none"/></svg>, bg: '#ede9fe', title: 'AI-Powered Accuracy', desc: 'Smart AI ensures high accuracy and perfect edge detection.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, bg: '#dbeafe', title: 'Lightning Fast', desc: 'Our AI processes files in seconds, not minutes.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, bg: '#dcfce7', title: 'Secure & Private', desc: "We don't store your files. 100% encrypted and private." },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, bg: '#ffedd5', title: 'Works on Any Device', desc: 'Desktop, tablet, or mobile — we\'ve got you covered.' },
            ].map((item, i) => (
              <div key={i} className="proc-why-card">
                <div className="proc-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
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
