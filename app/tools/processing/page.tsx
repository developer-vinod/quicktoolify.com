'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'

const STEPS = [
  'Preparing your file...',
  'Loading AI model...',
  'Analyzing content...',
  'Processing file...',
  'Applying AI magic...',
  'Finalizing output...',
  'Almost done...',
]

const MIN_DISPLAY_MS = 12000

export default function GenericProcessingPage() {
  const router = useRouter()
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [fileName, setFileName] = useState('your file')
  const [fileSize, setFileSize] = useState('')
  const [toolName, setToolName] = useState('AI Tool')
  const [resultPath, setResultPath] = useState('')
  const [error, setError] = useState<string | null>(null)
  const startRef = useRef(Date.now())

  useEffect(() => {
    const name    = sessionStorage.getItem('qt_file_name') || 'file'
    const size    = sessionStorage.getItem('qt_file_size')
    const tool    = sessionStorage.getItem('qt_tool_name') || 'AI Tool'
    const result  = sessionStorage.getItem('qt_result_path') || '/tools'
    const hasData = sessionStorage.getItem('qt_file_data')

    if (!hasData) { router.replace('/'); return }

    setFileName(name)
    setToolName(tool)
    setResultPath(result)
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')

    // Animate progress
    const prog = setInterval(() => {
      setProgress(p => p >= 88 ? (clearInterval(prog), 88) : p + Math.random() * 2.5)
    }, 350)

    // Cycle steps
    const step = setInterval(() => {
      setStepIndex(i => Math.min(i + 1, STEPS.length - 1))
    }, MIN_DISPLAY_MS / STEPS.length)

    // Simulate processing (generic — tool-specific logic runs on tool's own page)
    const elapsed = () => Date.now() - startRef.current
    const finish = () => {
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed())
      setTimeout(() => {
        setProgress(100)
        setTimeout(() => router.push(result), 700)
      }, wait)
    }

    // Wait for tool to signal completion OR timeout after 60s
    const poll = setInterval(() => {
      if (sessionStorage.getItem('qt_result_ready') === '1') {
        clearInterval(poll); clearInterval(prog); clearInterval(step)
        finish()
      }
    }, 500)

    const timeout = setTimeout(() => {
      clearInterval(poll)
      if (sessionStorage.getItem('qt_result_ready') !== '1') {
        setError('Processing timed out. Please try again.')
      }
    }, 60000)

    return () => {
      clearInterval(prog); clearInterval(step)
      clearInterval(poll); clearTimeout(timeout)
    }
  }, [router])

  const circ = 2 * Math.PI * 54
  const dash = circ - (progress / 100) * circ

  return (
    <div className="proc-page">
      {/* Minimal header for processing pages */}
      <header className="proc-header">
        <div className="container proc-header-inner">
          <Link href="/" className="proc-brand">
            <div className="proc-brand-logo">Q</div>
            <span><span className="proc-brand-q">Quick</span><span className="proc-brand-t">Toolify</span></span>
          </Link>
          <nav className="proc-breadcrumb">
            <Link href="/">Home</Link><span>›</span>
            <span className="proc-bc-active">Processing</span>
          </nav>
        </div>
      </header>

      <main className="proc-main container">
        <div className="proc-hero">
          <h1 className="proc-hero-title">Your File is Being Processed <span className="proc-sparkle">✦</span></h1>
          <p className="proc-hero-sub">Hang tight! Our AI is working its magic on your file.</p>
        </div>

        <ToolAdSlots type="728x90" className="proc-ad-top" />

        <div className="proc-grid">
          {/* LEFT — details */}
          <aside className="proc-sidebar-left">
            <div className="proc-detail-card">
              <h3 className="proc-detail-title">Processing Details</h3>
              <ul className="proc-detail-list">
                <li>
                  <div className="pdl-icon pdl-purple"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg></div>
                  <div><span className="pdl-label">Tool</span><span className="pdl-val">{toolName}</span></div>
                </li>
                <li>
                  <div className="pdl-icon pdl-blue"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg></div>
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
                  <div><span className="pdl-label">Status</span><span className="pdl-val">In Progress</span></div>
                </li>
              </ul>
            </div>
            <div className="proc-trust-card">
              <div className="ptc-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10" strokeLinecap="round"/></svg></div>
              <div><p className="ptc-title">Your data is safe with us</p><p className="ptc-sub">Files are processed securely and deleted immediately after.</p></div>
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
                  <Link href="/" className="proc-retry-btn">← Go Back</Link>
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

          {/* RIGHT — tips + ad */}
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
                  <div><p className="ptl-title">Larger files take time</p><p className="ptl-sub">High-res or complex files may take a bit longer.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                  <div><p className="ptl-title">100% Secure</p><p className="ptl-sub">Your file is encrypted and auto-deleted after processing.</p></div>
                </li>
              </ul>
            </div>
            <ToolAdSlots type="300x250" />
          </aside>
        </div>

        <ToolAdSlots type="native" className="proc-ad-bottom" />

        {/* Why trust */}
        <div className="proc-why-section">
          <h2 className="proc-why-title">Why Users Trust <span className="proc-why-purple">QuickToolify</span></h2>
          <div className="proc-why-grid">
            {[
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/><circle cx="9" cy="14" r="1" fill="#7c3aed" stroke="none"/><circle cx="15" cy="14" r="1" fill="#7c3aed" stroke="none"/></svg>, bg: '#ede9fe', title: 'AI-Powered Accuracy', desc: 'Smart AI ensures high accuracy every time.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, bg: '#dbeafe', title: 'Lightning Fast', desc: 'Results in seconds, not minutes.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, bg: '#dcfce7', title: 'Secure & Private', desc: "Files deleted immediately after processing." },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, bg: '#ffedd5', title: 'Works on Any Device', desc: 'Desktop, tablet, or mobile.' },
            ].map((item, i) => (
              <div key={i} className="proc-why-card">
                <div className="proc-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="proc-notice">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Please wait while we process your file. You will be automatically redirected to the results page once done.
        </div>
      </main>
    </div>
  )
}
