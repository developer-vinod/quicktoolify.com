'use client'
import { useState } from 'react'

type EncMode = 'encodeURIComponent' | 'encodeURI'

export default function UrlEncoderClient() {
  const [input, setInput]     = useState('')
  const [output, setOutput]   = useState('')
  const [mode, setMode]       = useState<EncMode>('encodeURIComponent')
  const [action, setAction]   = useState<'encode' | 'decode'>('encode')
  const [copied, setCopied]   = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const process = (raw: string, act: 'encode' | 'decode', m: EncMode) => {
    if (!raw.trim()) { setOutput(''); setError(null); return }
    try {
      let result = ''
      if (act === 'encode') {
        result = m === 'encodeURIComponent' ? encodeURIComponent(raw) : encodeURI(raw)
      } else {
        result = m === 'encodeURIComponent' ? decodeURIComponent(raw) : decodeURI(raw)
      }
      setOutput(result)
      setError(null)
    } catch {
      setError('Invalid encoded string. Please check your input.')
      setOutput('')
    }
  }

  const handleEncode = () => { setAction('encode'); process(input, 'encode', mode) }
  const handleDecode = () => { setAction('decode'); process(input, 'decode', mode) }
  const handleClear  = () => { setInput(''); setOutput(''); setError(null) }
  const handleSwap   = () => {
    setInput(output)
    setOutput(input)
    process(output, action, mode)
  }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSample = () => {
    const sample = 'https://example.com/search?q=hello world&category=AI Tools&sort=price&filter=100%'
    setInput(sample)
    process(sample, action, mode)
  }

  // Count changed characters
  const changed = output && input
    ? Math.abs(output.length - input.length)
    : 0

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        {/* Toolbar */}
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-primary" onClick={handleEncode}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
              </svg>
              Encode URL
            </button>
            <button className="jf-btn jf-btn-secondary" onClick={handleDecode}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
              Decode URL
            </button>
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample</button>
          </div>
          <div className="jf-toolbar-right">
            <label className="jf-indent-label">Mode:</label>
            <select className="jf-indent-select" value={mode}
              onChange={e => {
                const v = e.target.value as EncMode
                setMode(v)
                if (input) process(input, action, v)
              }}>
              <option value="encodeURIComponent">encodeURIComponent</option>
              <option value="encodeURI">encodeURI</option>
            </select>
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        {/* Mode info */}
        <div className="ue-mode-info">
          {mode === 'encodeURIComponent'
            ? '🔧 encodeURIComponent — Encodes everything including /, :, ?, =, &. Best for query parameter values.'
            : '🌐 encodeURI — Encodes full URLs, preserving /, :, ?, =, &, #. Best for complete URLs.'
          }
        </div>

        {error && (
          <div className="jf-error-banner" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Editors */}
        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Input</span>
              {input && <span className="jf-char-count">{input.length} chars</span>}
            </div>
            <textarea
              className="jf-textarea"
              value={input}
              onChange={e => { setInput(e.target.value); process(e.target.value, action, mode) }}
              placeholder="Paste your URL or text here..."
              spellCheck={false}
              aria-label="URL input"
            />
          </div>

          <div className="jf-divider" style={{ cursor: 'pointer', flexDirection: 'column', gap: '0.25rem' }} onClick={handleSwap} title="Swap input and output">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M8 3L4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">
                {action === 'encode' ? 'Encoded URL' : 'Decoded URL'}
                {output && (
                  <span className="jf-badge-valid">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    Done
                  </span>
                )}
              </span>
              {output && <span className="jf-char-count">{output.length} chars</span>}
            </div>
            <div className="jf-output-wrap">
              <pre className={`jf-output ${!output ? 'jf-output-empty' : ''}`}
                style={{ wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>
                {output || <span className="jf-output-placeholder">Result will appear here...</span>}
              </pre>
            </div>
            {output && (
              <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`} onClick={handleCopy}>
                {copied
                  ? (<><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg> Copied!</>)
                  : (<><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy to Clipboard</>)
                }
              </button>
            )}
          </div>
        </div>

        {output && (
          <div className="jf-info-row">
            <span>{action === 'encode' ? '🔒 Encoded' : '🔓 Decoded'}</span>
            <span>·</span>
            <span>Input: {input.length} chars</span>
            <span>·</span>
            <span>Output: {output.length} chars</span>
            {changed > 0 && (
              <>
                <span>·</span>
                <span>{action === 'encode' ? '+' : '-'}{changed} chars</span>
              </>
            )}
          </div>
        )}

        {/* Common encodings reference */}
        <div className="ue-ref-table">
          <p className="ue-ref-title">Common Percent-Encoded Characters</p>
          <div className="ue-ref-grid">
            {[
              ['Space', '%20'], ['!', '%21'], ['"', '%22'], ['#', '%23'],
              ['$', '%24'], ['%', '%25'], ['&', '%26'], ["'", '%27'],
              ['(', '%28'], [')', '%29'], ['+', '%2B'], [',', '%2C'],
              ['/', '%2F'], [':', '%3A'], ['=', '%3D'], ['?', '%3F'],
              ['@', '%40'], ['[', '%5B'], [']', '%5D'],
            ].map(([char, code]) => (
              <div key={code} className="ue-ref-item">
                <span className="ue-ref-char">{char}</span>
                <span className="ue-ref-arrow">→</span>
                <code className="ue-ref-code">{code}</code>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div><p className="uti-title">100% Private</p><p className="uti-desc">Runs in browser — never uploaded</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
          </div>
          <div><p className="uti-title">Encode + Decode</p><p className="uti-desc">Both modes in one tool</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <div><p className="uti-title">Instant Results</p><p className="uti-desc">Real-time as you type</p></div>
        </div>
      </div>
    </section>
  )
}
