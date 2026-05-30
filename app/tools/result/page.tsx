'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'
import { getBrandedFilename, triggerDownload } from '@/lib/downloadUtils'

export default function GenericResultPage() {
  const router = useRouter()
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState('result')
  const [fileSize, setFileSize] = useState('')
  const [toolName, setToolName] = useState('AI Tool')
  const [toolSlug, setToolSlug] = useState('')
  const [outputExt, setOutputExt] = useState('png')
  const [toolPath, setToolPath] = useState('/tools')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    const result  = sessionStorage.getItem('qt_result_url')
    const original = sessionStorage.getItem('qt_file_data')
    const name    = sessionStorage.getItem('qt_file_name') || 'file'
    const size    = sessionStorage.getItem('qt_file_size')
    const tool    = sessionStorage.getItem('qt_tool_name') || 'AI Tool'
    const slug    = sessionStorage.getItem('qt_tool_slug') || ''
    const ext     = sessionStorage.getItem('qt_output_ext') || 'png'
    const path    = sessionStorage.getItem('qt_tool_path') || '/tools'

    if (!result) { router.replace('/'); return }

    setResultUrl(result)
    if (original) setOriginalUrl(original)
    setFileName(name)
    setToolName(tool)
    setToolSlug(slug)
    setOutputExt(ext)
    setToolPath(path)
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')
  }, [router])

  const handleDownload = () => {
    if (!resultUrl) return
    const branded = getBrandedFilename(toolSlug, fileName, outputExt)
    triggerDownload(resultUrl, branded)
    setDownloaded(true)
  }

  const handleNewFile = () => {
    ['qt_file_data','qt_result_url','qt_result_ready','qt_file_name',
     'qt_file_size','qt_tool_name','qt_tool_slug','qt_output_ext','qt_tool_path']
      .forEach(k => sessionStorage.removeItem(k))
    router.push(toolPath)
  }

  if (!resultUrl) return null

  return (
    <div className="result-page">
      <header className="proc-header">
        <div className="container proc-header-inner">
          <Link href="/" className="proc-brand">
            <div className="proc-brand-logo">Q</div>
            <span><span className="proc-brand-q">Quick</span><span className="proc-brand-t">Toolify</span></span>
          </Link>
          <nav className="proc-breadcrumb">
            <Link href="/">Home</Link><span>›</span>
            <Link href={toolPath}>{toolName}</Link><span>›</span>
            <span className="proc-bc-active">Result</span>
          </nav>
        </div>
      </header>

      <main className="result-main container">
        {/* Hero */}
        <div className="result-hero">
          <div className="result-hero-confetti" aria-hidden="true">
            {['✦','◆','✦','◆','✦','◆'].map((s,i) => <span key={i} className={`rh-conf rh-conf-${i+1}`}>{s}</span>)}
          </div>
          <h1 className="result-hero-title">All Done! Your File is <span className="result-hero-purple">Ready</span> 🎉</h1>
          <p className="result-hero-sub">Your file has been successfully processed by {toolName}.</p>
          <div className="result-hero-badges">
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> 100% Secure</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> High Accuracy</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Instant Result</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Private &amp; Safe</span>
          </div>
        </div>

        <ToolAdSlots type="728x90" className="result-ad-top" />

        <div className="result-grid">
          {/* LEFT */}
          <aside className="result-sidebar-left">
            <div className="result-detail-card">
              <h3 className="result-detail-title">Conversion Details</h3>
              <ul className="result-detail-list">
                <li><span className="rdl-label">Tool Used</span><span className="rdl-val">{toolName}</span></li>
                <li><span className="rdl-label">Original File</span><span className="rdl-val rdl-file">{fileName}</span></li>
                <li><span className="rdl-label">Output Format</span><span className="rdl-val">{outputExt.toUpperCase()}</span></li>
                {fileSize && <li><span className="rdl-label">File Size</span><span className="rdl-val">{fileSize}</span></li>}
                <li><span className="rdl-label">Status</span><span className="rdl-val rdl-status">✓ Completed</span></li>
              </ul>
            </div>

            <div className="result-next-card">
              <h3 className="result-next-title">What's Next?</h3>
              <ul className="result-next-list">
                {[
                  { name: 'Image Background Remover', desc: 'Remove image backgrounds', slug: 'image-background-remover', bg: '#dbeafe', color: '#2563eb' },
                  { name: 'PDF to Word', desc: 'Convert PDF to editable Word', slug: 'pdf-to-word-converter', bg: '#fee2e2', color: '#ef4444' },
                  { name: 'Image Compressor', desc: 'Compress images without quality loss', slug: 'image-compressor', bg: '#dcfce7', color: '#16a34a' },
                  { name: 'Word Counter', desc: 'Count words and characters', slug: 'word-counter', bg: '#ede9fe', color: '#7c3aed' },
                ].map((t, i) => (
                  <li key={i}>
                    <Link href={`/tools/${t.slug}`} className="result-next-item">
                      <div className="rni-icon" style={{ background: t.bg }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.color} strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
                      </div>
                      <div><p className="rni-name">{t.name}</p><p className="rni-desc">{t.desc}</p></div>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/" className="result-explore-btn">Explore All 211+ Free Tools →</Link>
            </div>
          </aside>

          {/* CENTER */}
          <div className="result-center">
            <div className="result-success-wrap">
              <div className="result-success-circle">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h2 className="result-success-title">Processing Completed Successfully!</h2>
              <p className="result-success-sub">Your file is ready to download.</p>
            </div>

            {/* Image comparison if applicable */}
            {originalUrl && outputExt === 'png' && (
              <div className="result-img-compare">
                <div className="ric-item">
                  <span className="ric-label">Original</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={originalUrl} alt="Original" className="ric-img ric-img-original"/>
                </div>
                <div className="ric-arrow">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
                <div className="ric-item">
                  <span className="ric-label ric-label-result">Result</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={resultUrl} alt="Result" className="ric-img ric-img-result"/>
                </div>
              </div>
            )}

            {/* File info */}
            <div className="result-file-row">
              <div className="rfr-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/></svg>
              </div>
              <div className="rfr-info">
                <p className="rfr-name">{getBrandedFilename(toolSlug, fileName, outputExt)}</p>
                <p className="rfr-meta">{outputExt.toUpperCase()} · {fileSize}</p>
              </div>
              <span className="rfr-badge">Safe &amp; Secure</span>
            </div>

            {/* Actions */}
            <div className="result-actions">
              <button className="result-download-btn" onClick={handleDownload}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                {downloaded ? '✓ Downloaded!' : 'Download File'}
              </button>
              <button className="result-new-btn" onClick={handleNewFile}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>
                Process Another
              </button>
            </div>

            {/* Rating */}
            <div className="result-rating">
              <p className="result-rating-title">How was your experience?</p>
              <p className="result-rating-sub">Your feedback helps us improve our tools.</p>
              <div className="result-stars">
                {[1,2,3,4,5].map(s => (
                  <button key={s}
                    className={`result-star ${s <= (hoverRating || rating) ? 'result-star-active' : ''}`}
                    onMouseEnter={() => setHoverRating(s)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(s)}>★</button>
                ))}
              </div>
              {rating > 0 && <p className="result-rating-thanks">Thanks for your feedback! ❤️</p>}
            </div>
          </div>

          {/* RIGHT */}
          <aside className="result-sidebar-right">
            <div className="result-update-card">
              <h3 className="result-update-title">Stay Updated</h3>
              <p className="result-update-sub">Get the latest tools, features and productivity tips.</p>
              <div className="result-email-form">
                <input type="email" placeholder="Enter your email" className="result-email-input"/>
                <button className="result-email-btn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>
            <ToolAdSlots type="300x250" />
          </aside>
        </div>

        <ToolAdSlots type="native" className="result-ad-mid" />

        {/* Why section */}
        <div className="result-why-section">
          <h2 className="result-why-title">Why Users Love <span className="result-why-purple">QuickToolify</span></h2>
          <div className="result-why-grid">
            {[
              { icon: '⚡', bg: '#dbeafe', title: 'Lightning Fast', desc: 'AI processes your files in seconds.' },
              { icon: '🎯', bg: '#ede9fe', title: 'High Accuracy', desc: 'AI ensures perfect results every time.' },
              { icon: '🔒', bg: '#dcfce7', title: '100% Secure', desc: 'Files stay private. Never stored.' },
              { icon: '💻', bg: '#ffedd5', title: 'Works Anywhere', desc: 'Any device, any browser, anytime.' },
            ].map((item, i) => (
              <div key={i} className="result-why-card">
                <div className="result-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="result-cta-banner">
          <div className="result-cta-inner">
            <div className="result-cta-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
                <path d="M27 10L17 26h8l-4 12 14-18h-8l4-14z" fill="white" fillOpacity="0.9"/>
              </svg>
            </div>
            <div className="result-cta-text">
              <h2>Your Productivity, Supercharged! ⚡</h2>
              <p>Explore 211+ AI-powered tools to simplify your work.</p>
            </div>
            <Link href="/" className="result-cta-btn">Explore All Tools →</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
