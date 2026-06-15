'use client'
import { useState, useCallback } from 'react'

type Mode = 'format' | 'minify'

export default function JsonFormatterClient() {
  const [input, setInput]     = useState('')
  const [output, setOutput]   = useState('')
  const [error, setError]     = useState<string | null>(null)
  const [mode, setMode]       = useState<Mode>('format')
  const [copied, setCopied]   = useState(false)
  const [indent, setIndent]   = useState(2)

  const process = useCallback((raw: string, m: Mode, ind: number) => {
    if (!raw.trim()) { setOutput(''); setError(null); return }
    try {
      const parsed = JSON.parse(raw)
      if (m === 'format') {
        setOutput(JSON.stringify(parsed, null, ind))
      } else {
        setOutput(JSON.stringify(parsed))
      }
      setError(null)
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Invalid JSON'
      setError(msg)
      setOutput('')
    }
  }, [])

  const handleFormat = () => { setMode('format'); process(input, 'format', indent) }
  const handleMinify = () => { setMode('minify'); process(input, 'minify', indent) }
  const handleClear  = () => { setInput(''); setOutput(''); setError(null) }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSample = () => {
    const sample = `{"name":"QuickToolify","version":"2.0","tools":["JSON Formatter","SQL Formatter","JWT Decoder"],"meta":{"free":true,"noSignup":true,"rating":4.9}}`
    setInput(sample)
    process(sample, mode, indent)
  }

  // Count lines in output for line numbers
  const outputLines = output ? output.split('\n') : []

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">

        {/* Toolbar */}
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <button className="jf-btn jf-btn-primary" onClick={handleFormat}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 6h16M4 10h16M4 14h10M4 18h6"/>
              </svg>
              Format JSON
            </button>
            <button className="jf-btn jf-btn-secondary" onClick={handleMinify}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/>
              </svg>
              Minify JSON
            </button>
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>
              Load Sample
            </button>
          </div>
          <div className="jf-toolbar-right">
            <label className="jf-indent-label">Indent:</label>
            <select className="jf-indent-select" value={indent}
              onChange={e => { const v = Number(e.target.value); setIndent(v); if (output) process(input, mode, v) }}>
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
              <option value={1}>1 space</option>
            </select>
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>
              Clear
            </button>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="jf-error-banner" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span><strong>JSON Error:</strong> {error}</span>
          </div>
        )}

        {/* Editors */}
        <div className="jf-editors">
          {/* Input */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Input JSON</span>
              {input && <span className="jf-char-count">{input.length} chars</span>}
            </div>
            <textarea
              className={`jf-textarea ${error ? 'jf-textarea-error' : ''}`}
              value={input}
              onChange={e => {
                setInput(e.target.value)
                // Auto-process on change
                process(e.target.value, mode, indent)
              }}
              placeholder={'Paste your JSON here...\n\nExample:\n{"name": "John", "age": 30}'}
              spellCheck={false}
              autoComplete="off"
              aria-label="JSON input"
            />
          </div>

          {/* Divider */}
          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>

          {/* Output */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">
                {mode === 'format' ? 'Formatted JSON' : 'Minified JSON'}
                {output && (
                  <span className="jf-badge-valid">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    Valid
                  </span>
                )}
              </span>
              {output && <span className="jf-char-count">{output.length} chars</span>}
            </div>

            <div className="jf-output-wrap">
              {/* Line numbers */}
              {output && mode === 'format' && (
                <div className="jf-line-nums" aria-hidden="true">
                  {outputLines.map((_, i) => (
                    <span key={i}>{i + 1}</span>
                  ))}
                </div>
              )}
              <pre className={`jf-output ${!output ? 'jf-output-empty' : ''}`}>
                {output
                  ? <SyntaxHighlight code={output} />
                  : <span className="jf-output-placeholder">Formatted JSON will appear here...</span>
                }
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

        {/* Info row */}
        {output && (
          <div className="jf-info-row">
            <span>✅ Valid JSON</span>
            <span>·</span>
            <span>Input: {input.length} chars</span>
            <span>·</span>
            <span>Output: {output.length} chars</span>
            {mode === 'minify' && input.length > 0 && (
              <>
                <span>·</span>
                <span className="jf-savings">
                  {Math.round((1 - output.length / input.length) * 100)}% smaller
                </span>
              </>
            )}
          </div>
        )}
      </div>

      <TrustBadges />
    </section>
  )
}

// Simple syntax highlighter for JSON
function SyntaxHighlight({ code }: { code: string }) {
  // Tokenize JSON for coloring
  const highlighted = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = 'jf-num'
        if (/^"/.test(match)) {
          cls = /:$/.test(match) ? 'jf-key' : 'jf-str'
        } else if (/true|false/.test(match)) {
          cls = 'jf-bool'
        } else if (/null/.test(match)) {
          cls = 'jf-null'
        }
        return `<span class="${cls}">${match}</span>`
      }
    )

  return <code dangerouslySetInnerHTML={{ __html: highlighted }} />
}

function TrustBadges() {
  return (
    <div className="uploader-trust-row">
      <div className="uploader-trust-item">
        <div className="uti-icon uti-green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div><p className="uti-title">100% Private</p><p className="uti-desc">Runs in browser — never uploaded</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon uti-blue">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        </div>
        <div><p className="uti-title">Format + Minify</p><p className="uti-desc">Both modes in one free tool</p></div>
      </div>
      <div className="uploader-trust-item">
        <div className="uti-icon uti-purple">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
        </div>
        <div><p className="uti-title">Instant Results</p><p className="uti-desc">Real-time formatting as you type</p></div>
      </div>
    </div>
  )
}
