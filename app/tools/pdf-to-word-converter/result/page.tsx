'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ToolAdSlots from '@/components/ToolAdSlots'
import { getBrandedFilename, triggerDownload } from '@/lib/downloadUtils'
import StickySkyscraper from '@/components/StickySkyscraper'
import MotivationalPopup from '@/components/MotivationalPopup'

export default function PdfToWordResultPage() {
  const router = useRouter()
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [fileName, setFileName] = useState('converted.docx')
  const [fileSize, setFileSize] = useState('')
  const [originalName, setOriginalName] = useState('')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    const result = sessionStorage.getItem('ptw_result_url')
    const name = sessionStorage.getItem('ptw_file_name') || 'document.pdf'
    const size = sessionStorage.getItem('ptw_file_size')

    if (!result) { router.replace('/tools/pdf-to-word-converter'); return }

    setResultUrl(result)
    setOriginalName(name)
    setFileName(name.replace(/\.pdf$/i, '') + '.docx')
    if (size) setFileSize((parseInt(size) / 1024 / 1024).toFixed(2) + ' MB')
  }, [router])

  const handleDownload = () => {
    if (!resultUrl) return
    const branded = getBrandedFilename(
      'pdf-to-word-converter',
      sessionStorage.getItem('ptw_file_name') || 'document',
      'docx'
    )
    triggerDownload(resultUrl, branded)
    setDownloaded(true)
  }

  const handleNewFile = () => {
    sessionStorage.removeItem('ptw_file_data')
    sessionStorage.removeItem('ptw_result_url')
    sessionStorage.removeItem('ptw_result_ready')
    sessionStorage.removeItem('ptw_file_name')
    sessionStorage.removeItem('ptw_file_size')
    router.push('/tools/pdf-to-word-converter')
  }

  if (!resultUrl) return null

  return (
    <div className="result-page">
      <StickySkyscraper />
      <MotivationalPopup toolName="PDF to Word Converter" />

      <main className="result-main container">
        {/* Breadcrumb */}
        <nav className="proc-breadcrumb proc-breadcrumb-top">
          <Link href="/">Home</Link><span>›</span>
          <Link href="/category/pdf-tools">PDF Tools</Link><span>›</span>
          <Link href="/tools/pdf-to-word-converter">PDF to Word Converter</Link><span>›</span>
          <span className="proc-bc-active">Result</span>
        </nav>

        {/* Hero */}
        <div className="result-hero">
          <div className="result-hero-confetti" aria-hidden="true">
            {['✦','◆','✦','◆','✦','◆'].map((s, i) => (
              <span key={i} className={`rh-conf rh-conf-${i + 1}`}>{s}</span>
            ))}
          </div>
          <h1 className="result-hero-title">All Done! Your Word File is <span className="result-hero-purple">Ready</span> 🎉</h1>
          <p className="result-hero-sub">Your PDF has been successfully converted to an editable Word document.</p>
          <div className="result-hero-badges">
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> 100% Secure</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Editable DOCX</span>
            <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Instant Download</span>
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
                <li><span className="rdl-label">Tool Used</span><span className="rdl-val">PDF to Word Converter</span></li>
                <li><span className="rdl-label">Original File</span><span className="rdl-val rdl-file">{originalName}</span></li>
                <li><span className="rdl-label">Output File</span><span className="rdl-val rdl-file">{fileName}</span></li>
                {fileSize && <li><span className="rdl-label">File Size</span><span className="rdl-val">{fileSize}</span></li>}
                <li><span className="rdl-label">Format</span><span className="rdl-val">DOCX (Word)</span></li>
                <li><span className="rdl-label">Status</span><span className="rdl-val rdl-status">✓ Completed</span></li>
              </ul>
            </div>

            <div className="result-next-card">
              <h3 className="result-next-title">More PDF Tools</h3>
              <ul className="result-next-list">
                {[
                  { name: 'PDF Compressor',  description: 'Reduce PDF file size',           slug: 'pdf-compressor', bg: '#ede9fe', color: '#7c3aed' },
                  { name: 'PDF Merger',       description: 'Combine multiple PDFs into one', slug: 'pdf-merger',     bg: '#dbeafe', color: '#2563eb' },
                  { name: 'PDF Splitter',     description: 'Split PDF into separate pages',  slug: 'pdf-splitter',   bg: '#dcfce7', color: '#16a34a' },
                  { name: 'JPG to PDF',       description: 'Convert images to PDF',          slug: 'jpg-to-pdf',     bg: '#fef3c7', color: '#d97706' },
                ].map((t, i) => (
                  <li key={i}>
                    <Link href={`/tools/${t.slug}`} className="result-next-item">
                      <div className="rni-icon" style={{ background: t.bg }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={t.color} strokeWidth="2">
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                          <path d="M14 2v6h6"/>
                        </svg>
                      </div>
                      <div><p className="rni-name">{t.name}</p><p className="rni-desc">{t.description}</p></div>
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
              <div className="result-success-circle" style={{ background: 'linear-gradient(135deg,#ef4444,#dc2626)' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h2 className="result-success-title">PDF Converted Successfully!</h2>
              <p className="result-success-sub">Your Word document is ready to download and edit.</p>
            </div>

            {/* PDF → DOCX visual preview */}
            <div className="ptw-preview-card">
              <div className="ptw-preview-from">
                <div className="ptw-file-icon ptw-pdf-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" fill="#fee2e2"/>
                    <path d="M14 2v6h6"/>
                    <path d="M9 13h6M9 17h4"/>
                  </svg>
                  <span>PDF</span>
                </div>
                <p className="ptw-file-name">{originalName}</p>
              </div>
              <div className="ptw-preview-arrow">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
              <div className="ptw-preview-to">
                <div className="ptw-file-icon ptw-docx-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" fill="#dbeafe"/>
                    <path d="M14 2v6h6"/>
                    <path d="M9 13h6M9 17h6"/>
                  </svg>
                  <span>DOCX</span>
                </div>
                <p className="ptw-file-name">{fileName}</p>
              </div>
            </div>

            {/* File info row */}
            <div className="result-file-row">
              <div className="rfr-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                  <path d="M14 2v6h6"/>
                </svg>
              </div>
              <div className="rfr-info">
                <p className="rfr-name">{fileName}</p>
                <p className="rfr-meta">Word Document (.docx) · {fileSize}</p>
              </div>
              <span className="rfr-badge">Safe &amp; Secure</span>
            </div>

            {/* Actions */}
            <div className="result-actions">
              <button className="result-download-btn" onClick={handleDownload}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/>
                  <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                {downloaded ? '✓ Downloaded!' : 'Download Word File'}
              </button>
              <button className="result-new-btn" onClick={handleNewFile}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="1 4 1 10 7 10"/>
                  <path d="M3.51 15a9 9 0 102.13-9.36L1 10"/>
                </svg>
                Convert Another PDF
              </button>
            </div>

            {/* Rating */}
            <div className="result-rating">
              <p className="result-rating-title">How was your experience?</p>
              <p className="result-rating-sub">Your feedback helps us improve our tools.</p>
              <div className="result-stars">
                {[1, 2, 3, 4, 5].map(s => (
                  <button
                    key={s}
                    className={`result-star ${s <= (hoverRating || rating) ? 'result-star-active' : ''}`}
                    onMouseEnter={() => setHoverRating(s)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(s)}
                  >★</button>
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
            <ToolAdSlots type="300x250" />
          </aside>
        </div>

        <ToolAdSlots type="native" className="result-ad-mid" />

        {/* Why users love */}
        <div className="result-why-section">
          <h2 className="result-why-title">Why Users Love <span className="result-why-purple">QuickToolify</span></h2>
          <div className="result-why-grid">
            {[
              { icon: '⚡', bg: '#dbeafe', title: 'Lightning Fast',  description: 'Most PDFs converted in under 10 seconds.' },
              { icon: '🎯', bg: '#ede9fe', title: 'High Accuracy',   description: 'Text & layout preserved with precision.' },
              { icon: '🔒', bg: '#dcfce7', title: '100% Secure',     description: 'Files stay in your browser. Never stored.' },
              { icon: '💻', bg: '#ffedd5', title: 'Works Anywhere',  description: 'Any device, any browser, always free.' },
            ].map((item, i) => (
              <div key={i} className="result-why-card">
                <div className="result-why-icon" style={{ background: item.bg }}>{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="result-faq-section">
          <h2 className="result-faq-title">Frequently Asked Questions</h2>
          <div className="result-faq-grid">
            {[
              { question: 'Is my PDF data secure?',            answer: 'Yes. Conversion happens entirely in your browser. Your file is never uploaded to any server.' },
              { question: 'Can I edit the Word document?',     answer: 'Yes! The .docx file is fully editable in Microsoft Word, Google Docs, LibreOffice, and more.' },
              { question: 'Do you store my files?',            answer: 'No. We never store any files. Everything is cleared when you close the tab.' },
              { question: 'What about scanned PDFs?',          answer: 'Scanned PDFs (image-based) may have limited text extraction. Text-based PDFs work best.' },
              { question: 'What is the maximum file size?',    answer: 'You can upload PDF files up to 50MB.' },
              { question: 'Do I need to create an account?',  answer: 'No account needed. Just upload, convert, and download. Completely free.' },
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
              <p>Explore 211+ AI-powered tools to simplify your work.</p>
            </div>
            <Link href="/" className="result-cta-btn">Explore All Tools →</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
