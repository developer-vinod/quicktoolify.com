'use client'
import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'
import StickySkyscraper from '@/components/StickySkyscraper'

const STEPS = [
  'Loading PDF file...',
  'Parsing document structure...',
  'Extracting text content...',
  'Analyzing page layout...',
  'Preserving formatting...',
  'Building Word document...',
  'Finalizing output...',
]

const MIN_DISPLAY_MS = 10000

export default function PdfToWordProcessingPage() {
  const router = useRouter()
  const [progress, setProgress] = useState(0)
  const [stepIndex, setStepIndex] = useState(0)
  const [statusMsg, setStatusMsg] = useState(STEPS[0])
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState('your file')
  const [fileSize, setFileSize] = useState('')
  const startTimeRef = useRef<number>(Date.now())
  const doneRef = useRef(false)

  useEffect(() => {
    const fileData = sessionStorage.getItem('ptw_file_data')
    const name = sessionStorage.getItem('ptw_file_name') || 'document.pdf'
    const size = sessionStorage.getItem('ptw_file_size')
    setFileName(name)
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')

    if (!fileData) {
      router.replace('/tools/pdf-to-word-converter')
      return
    }

    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 88) { clearInterval(progressInterval); return 88 }
        return prev + Math.random() * 2.5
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

    // Run actual PDF → Word conversion
    const run = async () => {
      try {
        // Dynamically import pdfjs-dist
        const pdfjsLib = await import('pdfjs-dist')
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdn.jsdelivr.net/npm/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`

        // Convert base64 data URL to ArrayBuffer
        const base64 = fileData.split(',')[1]
        const binary = atob(base64)
        const bytes = new Uint8Array(binary.length)
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)

        setStatusMsg('Parsing document structure...')
        setStepIndex(1)

        const pdf = await pdfjsLib.getDocument({ data: bytes }).promise
        const totalPages = pdf.numPages

        // Extract text from every page
        const pageTexts: { lines: string[] }[] = []
        for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
          const page = await pdf.getPage(pageNum)
          const textContent = await page.getTextContent()

          // Group text items into lines by Y position
          const lineMap = new Map<number, string[]>()
          for (const item of textContent.items as any[]) {
            if (!item.str) continue
            const y = Math.round(item.transform[5])
            if (!lineMap.has(y)) lineMap.set(y, [])
            lineMap.get(y)!.push(item.str)
          }

          // Sort lines by Y descending (top to bottom)
          const sortedLines = [...lineMap.entries()]
            .sort((a, b) => b[0] - a[0])
            .map(([, words]) => words.join(' ').trim())
            .filter(l => l.length > 0)

          pageTexts.push({ lines: sortedLines })

          // Update progress as pages are processed
          const pct = Math.round((pageNum / totalPages) * 70) + 15
          setProgress(pct)
        }

        setStatusMsg('Building Word document...')
        setStepIndex(5)

        // Build .docx using docx library
        const { Document, Paragraph, TextRun, HeadingLevel, PageBreak } = await import('docx')

        const children: any[] = []

        for (let i = 0; i < pageTexts.length; i++) {
          const { lines } = pageTexts[i]

          for (let j = 0; j < lines.length; j++) {
            const line = lines[j]
            const isHeading = j === 0 && line.length < 80 && line === line.toUpperCase() && line.length > 3

            if (isHeading) {
              children.push(
                new Paragraph({
                  text: line,
                  heading: HeadingLevel.HEADING_2,
                  spacing: { before: 200, after: 100 },
                })
              )
            } else {
              children.push(
                new Paragraph({
                  children: [new TextRun({ text: line, size: 24 })],
                  spacing: { after: 80 },
                })
              )
            }
          }

          // Add page break between PDF pages (except after last page)
          if (i < pageTexts.length - 1) {
            children.push(
              new Paragraph({ children: [new PageBreak()] })
            )
          }
        }

        const doc = new Document({
          sections: [{
            properties: {},
            children,
          }],
        })

        // Export to blob
        const { Packer } = await import('docx')
        const blob = await Packer.toBlob(doc)
        const resultUrl = URL.createObjectURL(blob)

        sessionStorage.setItem('ptw_result_url', resultUrl)
        sessionStorage.setItem('ptw_result_ready', '1')
        doneRef.current = true

        const elapsed = Date.now() - startTimeRef.current
        const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed)

        setTimeout(() => {
          setProgress(100)
          setStatusMsg('Done! Redirecting...')
          setTimeout(() => {
            router.push('/tools/pdf-to-word-converter/result')
          }, 800)
        }, remaining)

      } catch (err) {
        console.error(err)
        setError('Conversion failed. Please try a different PDF file.')
        setProgress(0)
      }
    }

    run()

    return () => {
      clearInterval(progressInterval)
      clearInterval(stepInterval)
    }
  }, [router])

  const circumference = 2 * Math.PI * 54
  const dashOffset = circumference - (progress / 100) * circumference

  return (
    <div className="proc-page">
      <StickySkyscraper />
      <main className="proc-main container">
        {/* Breadcrumb */}
        <nav className="proc-breadcrumb proc-breadcrumb-top">
          <Link href="/">Home</Link><span>›</span>
          <Link href="/category/pdf-tools">PDF Tools</Link><span>›</span>
          <Link href="/tools/pdf-to-word-converter">PDF to Word Converter</Link><span>›</span>
          <span className="proc-bc-active">Processing</span>
        </nav>

        {/* Hero */}
        <div className="proc-hero">
          <h1 className="proc-hero-title">Converting Your PDF <span className="proc-sparkle">✦</span></h1>
          <p className="proc-hero-sub">Hang tight! We're extracting your content and building the Word document.</p>
        </div>

        <ToolAdSlots type="728x90" className="proc-ad-top" />

        <div className="proc-grid">
          {/* LEFT */}
          <aside className="proc-sidebar-left">
            <div className="proc-detail-card">
              <h3 className="proc-detail-title">Processing Details</h3>
              <ul className="proc-detail-list">
                <li>
                  <div className="pdl-icon pdl-red">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <path d="M14 2v6h6"/>
                    </svg>
                  </div>
                  <div><span className="pdl-label">Tool</span><span className="pdl-val">PDF to Word Converter</span></div>
                </li>
                <li>
                  <div className="pdl-icon pdl-blue">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <path d="M13 2v6h6"/>
                    </svg>
                  </div>
                  <div><span className="pdl-label">File Name</span><span className="pdl-val">{fileName}</span></div>
                </li>
                {fileSize && (
                  <li>
                    <div className="pdl-icon pdl-green">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>
                      </svg>
                    </div>
                    <div><span className="pdl-label">File Size</span><span className="pdl-val">{fileSize}</span></div>
                  </li>
                )}
                <li>
                  <div className="pdl-icon pdl-purple">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                      <path d="M14 2v6h6"/>
                      <path d="M9 13h6M9 17h4"/>
                    </svg>
                  </div>
                  <div><span className="pdl-label">Output</span><span className="pdl-val">.docx (Word)</span></div>
                </li>
                <li>
                  <div className="pdl-icon pdl-orange">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div><span className="pdl-label">Status</span><span className="pdl-val">In Progress</span></div>
                </li>
              </ul>
            </div>

            <div className="proc-trust-card">
              <div className="ptc-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="ptc-title">Your data is safe with us</p>
                <p className="ptc-sub">Processing happens entirely in your browser. Files are never uploaded.</p>
              </div>
            </div>
          </aside>

          {/* CENTER */}
          <div className="proc-center">
            <div className="proc-progress-card">
              <h2 className="proc-progress-title">Converting Your PDF...</h2>
              <p className="proc-progress-sub">Please don't close this page or refresh the browser.</p>

              {error ? (
                <div className="proc-error">
                  <p>{error}</p>
                  <Link href="/tools/pdf-to-word-converter" className="proc-retry-btn">← Try Again</Link>
                </div>
              ) : (
                <>
                  <div className="proc-circle-wrap">
                    <svg width="140" height="140" viewBox="0 0 140 140">
                      <circle cx="70" cy="70" r="54" fill="none" stroke="#e2e8f0" strokeWidth="10"/>
                      <circle
                        cx="70" cy="70" r="54"
                        fill="none"
                        stroke="url(#ptwGrad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        transform="rotate(-90 70 70)"
                        style={{ transition: 'stroke-dashoffset 0.4s ease' }}
                      />
                      <defs>
                        <linearGradient id="ptwGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#ef4444"/>
                          <stop offset="100%" stopColor="#dc2626"/>
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="proc-circle-pct">{Math.round(progress)}%</div>
                  </div>

                  <p className="proc-status-msg">{statusMsg}</p>

                  <div className="proc-steps">
                    {['Reading PDF', 'Extracting Content', 'Building Word File'].map((s, i) => {
                      const done = stepIndex > i * 2
                      const active = !done && stepIndex >= i * 2
                      return (
                        <div key={i} className={`proc-step ${done ? 'proc-step-done' : active ? 'proc-step-active' : 'proc-step-pending'}`}>
                          <div className="proc-step-dot">
                            {done
                              ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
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
              <h3 className="proc-tips-title">Conversion Tips <span className="proc-tips-star">✦</span></h3>
              <ul className="proc-tips-list">
                <li>
                  <div className="ptl-icon ptl-blue">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
                    </svg>
                  </div>
                  <div><p className="ptl-title">Stay on this page</p><p className="ptl-sub">Don't close or refresh while we convert your file.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-orange">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div><p className="ptl-title">Multi-page PDFs</p><p className="ptl-sub">Large PDFs with many pages may take a moment longer.</p></div>
                </li>
                <li>
                  <div className="ptl-icon ptl-green">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <div><p className="ptl-title">100% Private</p><p className="ptl-sub">Your PDF is never uploaded. Everything runs locally.</p></div>
                </li>
              </ul>
            </div>
            <ToolAdSlots type="300x250" />
          </aside>
        </div>

        <ToolAdSlots type="native" className="proc-ad-bottom" />

        <div className="proc-why-section">
          <h2 className="proc-why-title">Why Users Trust <span className="proc-why-purple">QuickToolify</span></h2>
          <div className="proc-why-grid">
            {[
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V6a4 4 0 018 0v2"/></svg>, bg: '#ede9fe', title: 'AI-Powered Accuracy', description: 'Smart extraction preserves text and layout.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>, bg: '#dbeafe', title: 'Lightning Fast', description: 'Most PDFs converted in under 10 seconds.' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, bg: '#dcfce7', title: 'Secure &amp; Private', description: "Files never leave your device." },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, bg: '#ffedd5', title: 'Works on Any Device', description: 'Desktop, tablet, or mobile — always free.' },
            ].map((item, i) => (
              <div key={i} className="proc-why-card">
                <div className="proc-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="proc-notice">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          Please wait while we convert your PDF. You will be automatically redirected to the download page once done.
        </div>
      </main>
    </div>
  )
}
