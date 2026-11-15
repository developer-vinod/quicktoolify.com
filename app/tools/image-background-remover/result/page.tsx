'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'
import { getBrandedFilename, triggerDownload } from '@/lib/downloadUtils'
import StickySkyscraper from '@/components/StickySkyscraper'
import MotivationalPopup from '@/components/MotivationalPopup'

export default function ResultPage() {
  const router = useRouter()
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [originalUrl, setOriginalUrl] = useState<string | null>(null)
  const [originalFileName, setOriginalFileName] = useState('image')
  const [fileName, setFileName] = useState('result')
  const [fileSize, setFileSize] = useState('')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    const result = sessionStorage.getItem('bgr_result_url')
    const original = sessionStorage.getItem('bgr_file_data')
    const name = sessionStorage.getItem('bgr_file_name') || 'image'
    const size = sessionStorage.getItem('bgr_file_size')

    if (!result) { router.replace('/tools/image-background-remover'); return }

    setResultUrl(result)
    setOriginalFileName(name)
    if (original) setOriginalUrl(original)
    setFileName(name.replace(/\.[^.]+$/, '') + '_no_bg.png')
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')
  }, [router])

  const handleDownload = () => {
    if (!resultUrl) return
    const branded = getBrandedFilename(
      'image-background-remover',
      originalFileName,
      'png'
    )
    triggerDownload(resultUrl, branded)
    setDownloaded(true)
  }

  const handleNewFile = () => {
    sessionStorage.removeItem('bgr_file_data')
    sessionStorage.removeItem('bgr_result_url')
    sessionStorage.removeItem('bgr_result_ready')
    router.push('/tools/image-background-remover')
  }

  if (!resultUrl) return null

  return (
    <div className="result-page">
      <StickySkyscraper />
      <MotivationalPopup toolName="Image Background Remover" />
      <main className="result-main container">
        {/* Breadcrumb */}
        <nav className="proc-breadcrumb proc-breadcrumb-top">
          <Link href="/">Home</Link><span>›</span>
          <Link href="/category/image-tools">Image Tools</Link><span>›</span>
          <Link href="/tools/image-background-remover">Image Background Remover</Link><span>›</span>
          <span className="proc-bc-active">Result</span>
        </nav>

        {/* Hero */}
        <div className="result-hero">
          <div className="result-hero-confetti" aria-hidden="true">
            {['✦','◆','✦','◆','✦','◆'].map((s,i) => <span key={i} className={`rh-conf rh-conf-${i+1}`}>{s}</span>)}
          </div>
          <h1 className="result-hero-title">All Done! Your File is <span className="result-hero-purple">Ready</span> 🎉</h1>
          <p className="result-hero-sub">Your background has been successfully removed.</p>
          <div className="result-hero-badges">
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> 100% Secure</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> High Accuracy</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Instant Result</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Private &amp; Safe</span>
          </div>
        </div>

        {/* 3-column layout */}
        <ToolAdSlots type="728x90" className="result-ad-top" />

        <div className="result-grid">

          {/* LEFT sidebar */}
          <aside className="result-sidebar-left">
            <div className="result-detail-card">
              <h3 className="result-detail-title">Conversion Details</h3>
              <ul className="result-detail-list">
                <li><span className="rdl-label">Tool Used</span><span className="rdl-val">Image Background Remover</span></li>
                <li><span className="rdl-label">Original File</span><span className="rdl-val rdl-file">{originalFileName}</span></li>
                <li><span className="rdl-label">Output File</span><span className="rdl-val rdl-file">{fileName}</span></li>
                {fileSize && <li><span className="rdl-label">File Size</span><span className="rdl-val">{fileSize}</span></li>}
                <li><span className="rdl-label">Format</span><span className="rdl-val">PNG (Transparent)</span></li>
                <li><span className="rdl-label">Status</span><span className="rdl-val rdl-status">✓ Completed</span></li>
              </ul>
            </div>

            {/* What's next */}
            <div className="result-next-card">
              <h3 className="result-next-title">What's Next?</h3>
              <ul className="result-next-list">
                {[
                  { name: 'Image Compressor', description: 'Reduce image file size', slug: 'image-compressor', bg: '#dcfce7', color: '#16a34a' },
                  { name: 'Image Resizer', description: 'Resize to any dimension', slug: 'image-resizer', bg: '#dbeafe', color: '#2563eb' },
                  { name: 'Add Watermark', description: 'Add text or logo watermark', slug: 'add-watermark', bg: '#ede9fe', color: '#7c3aed' },
                  { name: 'JPG to PNG', description: 'Convert image formats', slug: 'jpg-to-png', bg: '#fef3c7', color: '#d97706' },
                ].map((t, i) => (
                  <li key={i}>
                    <Link href={`/tools/${t.slug}`} className="result-next-item">
                      <div className="rni-icon" style={{ background: t.bg }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.color} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill={t.color} stroke="none"/><path d="M21 15l-5-5L5 21"/></svg>
                      </div>
                      <div><p className="rni-name">{t.name}</p><p className="rni-desc">{t.description}</p></div>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/tools/image-background-remover" className="result-explore-btn">Explore More Tools →</Link>
            </div>
          </aside>

          {/* CENTER — result */}
          <div className="result-center">
            {/* Success indicator */}
            <div className="result-success-wrap">
              <div className="result-success-circle">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h2 className="result-success-title">Background Removed Successfully!</h2>
              <p className="result-success-sub">Your file is ready to download.</p>
            </div>

            {/* Image comparison */}
            <div className="result-img-compare">
              {originalUrl && (
                <div className="ric-item">
                  <span className="ric-label">Original</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={originalUrl} alt="Original" className="ric-img ric-img-original"/>
                </div>
              )}
              <div className="ric-arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </div>
              <div className="ric-item">
                <span className="ric-label ric-label-result">Result</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resultUrl} alt="Result" className="ric-img ric-img-result"/>
              </div>
            </div>

            {/* File info row */}
            <div className="result-file-row">
              <div className="rfr-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5" fill="#3b82f6" stroke="none"/><path d="M21 15l-5-5L5 21"/></svg>
              </div>
              <div className="rfr-info">
                <p className="rfr-name">{fileName}</p>
                <p className="rfr-meta">Transparent PNG · {fileSize}</p>
              </div>
              <span className="rfr-badge">Safe &amp; Secure</span>
            </div>

            {/* Action buttons */}
            <div className="result-actions">
              <button className="result-download-btn" onClick={handleDownload}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                {downloaded ? '✓ Downloaded!' : 'Download File'}
              </button>
              <button className="result-new-btn" onClick={handleNewFile}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>
                Remove Another
              </button>
            </div>

            {/* Rating */}
            <div className="result-rating">
              <p className="result-rating-title">How was your experience?</p>
              <p className="result-rating-sub">Your feedback helps us improve our tools.</p>
              <div className="result-stars">
                {[1,2,3,4,5].map(s => (
                  <button key={s} className={`result-star ${s <= (hoverRating || rating) ? 'result-star-active' : ''}`}
                    onMouseEnter={() => setHoverRating(s)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(s)}
                  >★</button>
                ))}
              </div>
              {rating > 0 && <p className="result-rating-thanks">Thanks for your feedback! ❤️</p>}
            </div>
          </div>

          {/* RIGHT sidebar — stay updated */}
          <aside className="result-sidebar-right">
            <div className="result-update-card">
              <h3 className="result-update-title">Stay Updated</h3>
              <p className="result-update-sub">Subscribe to get the latest tools, features and productivity tips.</p>
              <div className="result-email-form">
                <label htmlFor="result-email-input" className="sr-only">Your email address</label>
                <input id="result-email-input" type="email" placeholder="Enter your email" className="result-email-input" aria-label="Your email address"/>
                <button className="result-email-btn" aria-label="Subscribe to newsletter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                </button>
              </div>
            </div>
            {/* 300×250 sidebar ad — high CPM placement */}
            <ToolAdSlots type="300x250" />
          </aside>

        </div>

        {/* Why users love section */}
        <div className="result-why-section">
          <h2 className="result-why-title">Why Users Love <span className="result-why-purple">QuickToolify</span></h2>
          <div className="result-why-grid">
            {[
              { icon: '⚡', bg: '#dbeafe', title: 'Lightning Fast', description: 'AI processes your files in seconds, not minutes.' },
              { icon: '🎯', bg: '#ede9fe', title: 'High Accuracy', description: 'AI ensures perfect edge detection every time.' },
              { icon: '🔒', bg: '#dcfce7', title: '100% Secure', description: 'Files stay in your browser. Never uploaded.' },
              { icon: '💻', bg: '#ffedd5', title: 'Works Anywhere', description: 'Access our tools on any device, anytime.' },
            ].map((item, i) => (
              <div key={i} className="result-why-card">
                <div className="result-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Native banner between sections — high CTR */}
        <ToolAdSlots type="native" className="result-ad-mid" />

        {/* FAQ */}
        <div className="result-faq-section">
          <h2 className="result-faq-title">Frequently Asked Questions</h2>
          <div className="result-faq-grid">
            {[
              { question: 'Is my file data secure?', answer: 'Yes. Your image is securely processed via the remove.bg AI API and the result returned to you instantly. Files are never stored or retained after processing.' },
              { question: 'Do you store my files?', answer: 'No. Files are immediately discarded after processing. Nothing is retained on any server.' },
              { question: 'Can I edit the result file?', answer: 'Yes! Download the transparent PNG and open it in any image editor like Canva, Photoshop, or GIMP.' },
              { question: 'Can I remove multiple files at once?', answer: 'Currently one file at a time. Batch processing is coming soon.' },
              { question: 'What if my file is large?', answer: 'Large files may take a bit longer but are fully supported up to 20MB.' },
              { question: 'What formats are supported?', answer: 'PNG, JPG, JPEG, and WebP are all supported as input.' },
            ].map((faq, i) => (
              <div key={i} className="result-faq-item">
                <p className="result-faq-q">{faq.question}</p>
                <p className="result-faq-a">{faq.answer}</p>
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
              <p>Explore 240+ AI-powered tools to simplify your work.</p>
            </div>
            <Link href="/" className="result-cta-btn">Explore All Tools →</Link>
          </div>
        </div>

      </main>
    </div>
  )
}
