'use client'
import { useState } from 'react'

const cases = [
  { label: 'UPPERCASE', key: 'upper', fn: (t: string) => t.toUpperCase() },
  { label: 'lowercase', key: 'lower', fn: (t: string) => t.toLowerCase() },
  { label: 'Title Case', key: 'title', fn: (t: string) => t.replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()) },
  { label: 'Sentence case', key: 'sentence', fn: (t: string) => t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase()) },
  { label: 'camelCase', key: 'camel', fn: (t: string) => t.trim().split(/[\s_-]+/).map((w, i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('') },
  { label: 'PascalCase', key: 'pascal', fn: (t: string) => t.trim().split(/[\s_-]+/).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('') },
  { label: 'snake_case', key: 'snake', fn: (t: string) => t.trim().toLowerCase().replace(/[\s-]+/g, '_').replace(/[^\w_]/g, '') },
  { label: 'kebab-case', key: 'kebab', fn: (t: string) => t.trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/[^\w-]/g, '') },
  { label: 'CONSTANT_CASE', key: 'constant', fn: (t: string) => t.trim().toUpperCase().replace(/[\s-]+/g, '_').replace(/[^\w_]/g, '') },
  { label: 'aLtErNaTiNg', key: 'alternating', fn: (t: string) => t.split('').map((c, i) => i % 2 === 0 ? c.toLowerCase() : c.toUpperCase()).join('') },
  { label: 'Reverse', key: 'reverse', fn: (t: string) => t.split('').reverse().join('') },
  { label: 'Remove Spaces', key: 'nospace', fn: (t: string) => t.replace(/\s+/g, '') },
]

export default function TextCaseConverterClient() {
  const [input, setInput]   = useState('')
  const [output, setOutput] = useState('')
  const [active, setActive] = useState('')
  const [copied, setCopied] = useState(false)

  const apply = (key: string, fn: (t: string) => string) => {
    setActive(key)
    setOutput(fn(input))
    setCopied(false)
  }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSample = () => {
    const s = 'hello world this is quicktoolify free online tools platform'
    setInput(s)
    if (active) {
      const fn = cases.find(c => c.key === active)?.fn
      if (fn) setOutput(fn(s))
    }
  }

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        {/* Case buttons */}
        <div className="tc-cases-grid">
          {cases.map(c => (
            <button key={c.key}
              className={`tc-case-btn ${active === c.key ? 'tc-case-active' : ''}`}
              onClick={() => apply(c.key, c.fn)}>
              {c.label}
            </button>
          ))}
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Input Text</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="jf-btn jf-btn-ghost" style={{ padding: '0.2rem 0.5rem', fontSize: '0.76rem' }} onClick={handleSample}>Sample</button>
                {input && <button className="jf-btn jf-btn-ghost jf-btn-clear" style={{ padding: '0.2rem 0.5rem', fontSize: '0.76rem' }} onClick={() => { setInput(''); setOutput('') }}>Clear</button>}
              </div>
            </div>
            <textarea className="jf-textarea" value={input}
              onChange={e => {
                setInput(e.target.value)
                if (active) {
                  const fn = cases.find(c => c.key === active)?.fn
                  if (fn) setOutput(fn(e.target.value))
                }
              }}
              placeholder="Type or paste your text here..."
              spellCheck={false} aria-label="Text input" />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">
                {active ? cases.find(c => c.key === active)?.label : 'Output'}
                {output && <span className="jf-badge-valid"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>Done</span>}
              </span>
            </div>
            <div className="jf-output-wrap">
              <pre className={`jf-output ${!output ? 'jf-output-empty' : ''}`} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                {output || <span className="jf-output-placeholder">Select a case format above to convert...</span>}
              </pre>
            </div>
            {output && (
              <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`} onClick={handleCopy}>
                {copied ? '✓ Copied!' : 'Copy to Clipboard'}
              </button>
            )}
          </div>
        </div>

        {output && (
          <div className="jf-info-row">
            <span>Format: <strong>{cases.find(c => c.key === active)?.label}</strong></span>
            <span>·</span>
            <span>Input: {input.length} chars</span>
            <span>·</span>
            <span>Output: {output.length} chars</span>
          </div>
        )}
      </div>

      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg></div>
          <div><p className="uti-title">12 Case Formats</p><p className="uti-desc">UPPER, lower, Title, camel, snake & more</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div>
          <div><p className="uti-title">Instant Convert</p><p className="uti-desc">One click, real-time results</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-purple"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
          <div><p className="uti-title">100% Private</p><p className="uti-desc">All processing in browser</p></div>
        </div>
      </div>
    </section>
  )
}
