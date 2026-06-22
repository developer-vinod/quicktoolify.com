'use client'
import { useState, useCallback, useMemo } from 'react'

interface Match {
  value: string
  index: number
  groups: Record<string, string> | null
}

const SAMPLE_PATTERNS = [
  { label: 'Email', pattern: '[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}', flags: 'gi' },
  { label: 'URL', pattern: 'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}', flags: 'gi' },
  { label: 'Phone (US)', pattern: '(\\+1[\\s.-]?)?\\(?\\d{3}\\)?[\\s.-]?\\d{3}[\\s.-]?\\d{4}', flags: 'gi' },
  { label: 'IPv4', pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b', flags: 'g' },
  { label: 'Date MM/DD/YYYY', pattern: '\\b(0?[1-9]|1[0-2])\\/(0?[1-9]|[12]\\d|3[01])\\/(19|20)\\d{2}\\b', flags: 'g' },
  { label: 'Hex Color', pattern: '#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\\b', flags: 'gi' },
]

const SAMPLE_TEXT = `Contact us at support@quicktoolify.com or sales@company.org
Visit https://www.quicktoolify.com or https://www.example.co.uk/path
Call +1 (555) 123-4567 or 800-555-9876
Server IP: 192.168.1.1 or 10.0.0.254
Meeting on 12/25/2024 and 01/01/2025
Colors: #FF5733, #abc, #4f46e5`

export default function RegexTesterClient() {
  const [pattern, setPattern] = useState('[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}')
  const [flags, setFlags]     = useState('gi')
  const [testStr, setTestStr] = useState(SAMPLE_TEXT)
  const [replaceWith, setReplaceWith] = useState('')
  const [mode, setMode]       = useState<'match' | 'replace'>('match')
  const [copied, setCopied]   = useState(false)

  const result = useMemo(() => {
    if (!pattern.trim() || !testStr) return { matches: [], error: null, highlighted: testStr, replaced: '' }
    try {
      // Validate flags
      const validFlags = flags.replace(/[^gimsuy]/g, '')
      const re = new RegExp(pattern, validFlags)
      const matches: Match[] = []
      let m: RegExpExecArray | null
      const globalRe = new RegExp(pattern, validFlags.includes('g') ? validFlags : validFlags + 'g')
      while ((m = globalRe.exec(testStr)) !== null) {
        matches.push({ value: m[0], index: m.index, groups: m.groups || null })
        if (!validFlags.includes('g')) break
      }

      // Highlight matches in test string
      let highlighted = ''
      let lastIdx = 0
      const highlightRe = new RegExp(pattern, validFlags.includes('g') ? validFlags : validFlags + 'g')
      testStr.replace(highlightRe, (match, ...args) => {
        const offset = args[args.length - 2] as number
        highlighted += escapeHtml(testStr.slice(lastIdx, offset))
        highlighted += `<mark class="regex-match">${escapeHtml(match)}</mark>`
        lastIdx = offset + match.length
        return match
      })
      highlighted += escapeHtml(testStr.slice(lastIdx))

      const replaced = testStr.replace(new RegExp(pattern, validFlags.includes('g') ? validFlags : validFlags + 'g'), replaceWith)

      return { matches, error: null, highlighted, replaced }
    } catch (e: unknown) {
      return { matches: [], error: e instanceof Error ? e.message : 'Invalid regex', highlighted: escapeHtml(testStr), replaced: '' }
    }
  }, [pattern, flags, testStr, replaceWith])

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        {/* Pattern input */}
        <div className="jf-toolbar" style={{ flexWrap: 'wrap', alignItems: 'flex-end', gap: '0.75rem' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label className="jf-indent-label" style={{ display: 'block', marginBottom: '0.3rem' }}>Regex Pattern</label>
            <div className="regex-pattern-row">
              <span className="regex-slash">/</span>
              <input
                type="text"
                className="regex-input"
                value={pattern}
                onChange={e => setPattern(e.target.value)}
                placeholder="your regex pattern"
                spellCheck={false}
                aria-label="Regular expression pattern"
              />
              <span className="regex-slash">/</span>
              <input
                type="text"
                className="regex-flags"
                value={flags}
                onChange={e => setFlags(e.target.value)}
                placeholder="gi"
                maxLength={6}
                aria-label="Regex flags"
              />
            </div>
          </div>
          <div className="jf-toolbar-right">
            <div className="rs-fmt-btns">
              <button className={`rs-fmt-btn ${mode === 'match' ? 'rs-fmt-active' : ''}`} onClick={() => setMode('match')}>Match</button>
              <button className={`rs-fmt-btn ${mode === 'replace' ? 'rs-fmt-active' : ''}`} onClick={() => setMode('replace')}>Replace</button>
            </div>
          </div>
        </div>

        {/* Quick patterns */}
        <div className="regex-quick-row">
          <span className="jf-indent-label">Quick patterns:</span>
          {SAMPLE_PATTERNS.map(p => (
            <button key={p.label} className="jf-btn jf-btn-ghost" style={{ padding: '0.2rem 0.6rem', fontSize: '0.78rem' }}
              onClick={() => { setPattern(p.pattern); setFlags(p.flags) }}>
              {p.label}
            </button>
          ))}
        </div>

        {result.error && (
          <div className="jf-error-banner" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <span><strong>Regex Error:</strong> {result.error}</span>
          </div>
        )}

        <div className="jf-editors" style={{ gridTemplateColumns: '1fr auto 1fr' }}>
          {/* Test string */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Test String</span>
              {testStr && <span className="jf-char-count">{testStr.length} chars</span>}
            </div>
            <textarea
              className="jf-textarea"
              value={testStr}
              onChange={e => setTestStr(e.target.value)}
              placeholder="Enter text to test your regex against..."
              spellCheck={false}
              aria-label="Test string"
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </div>

          {/* Results */}
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">
                {mode === 'match'
                  ? <>{result.matches.length > 0 && <span className="jf-badge-valid"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>{result.matches.length} match{result.matches.length !== 1 ? 'es' : ''}</span>}</>
                  : 'Replace Result'
                }
              </span>
            </div>

            {mode === 'match' ? (
              <div className="jf-output-wrap" style={{ flexDirection: 'column' }}>
                {/* Highlighted text */}
                <div className="regex-highlighted"
                  dangerouslySetInnerHTML={{ __html: result.highlighted || '<span style="color:#94a3b8">Matches will be highlighted here...</span>' }}
                />
                {/* Match list */}
                {result.matches.length > 0 && (
                  <div className="regex-match-list">
                    <p className="ue-ref-title">{result.matches.length} Match{result.matches.length !== 1 ? 'es' : ''} Found</p>
                    {result.matches.slice(0, 50).map((m, i) => (
                      <div key={i} className="regex-match-item">
                        <span className="regex-match-num">{i + 1}</span>
                        <code className="regex-match-val">{m.value}</code>
                        <span className="jf-char-count">idx: {m.index}</span>
                      </div>
                    ))}
                    {result.matches.length > 50 && <p className="jf-char-count">...and {result.matches.length - 50} more</p>}
                  </div>
                )}
                {!result.error && result.matches.length === 0 && pattern && (
                  <div style={{ padding: '1rem', color: '#94a3b8', fontStyle: 'italic', fontSize: '0.85rem' }}>
                    No matches found. Try adjusting your pattern or flags.
                  </div>
                )}
              </div>
            ) : (
              <div className="jf-editor-col" style={{ flex: 1 }}>
                <div style={{ padding: '0.6rem 1rem', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
                  <label className="jf-indent-label">Replace with:</label>
                  <input type="text" className="regex-input" style={{ marginTop: '0.3rem', border: '1.5px solid #e2e8f0', borderRadius: '7px', padding: '0.4rem 0.7rem', width: '100%' }}
                    value={replaceWith} onChange={e => setReplaceWith(e.target.value)}
                    placeholder="Replacement string (use $1, $2 for groups)" />
                </div>
                <pre className="jf-output" style={{ flex: 1 }}>
                  {result.replaced || <span className="jf-output-placeholder">Replace result will appear here...</span>}
                </pre>
                {result.replaced && (
                  <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`} onClick={() => handleCopy(result.replaced)}>
                    {copied ? '✓ Copied!' : 'Copy Result'}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        {!result.error && pattern && testStr && (
          <div className="jf-info-row">
            <span>{result.matches.length} match{result.matches.length !== 1 ? 'es' : ''}</span>
            <span>·</span>
            <span>Pattern: /{pattern}/{flags}</span>
            <span>·</span>
            <span>Test string: {testStr.length} chars</span>
          </div>
        )}
      </div>

      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
          <div><p className="uti-title">100% Private</p><p className="uti-desc">All processing in browser</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
          <div><p className="uti-title">Match + Replace</p><p className="uti-desc">Both modes supported</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-purple"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg></div>
          <div><p className="uti-title">Real-time Highlight</p><p className="uti-desc">Matches highlighted instantly</p></div>
        </div>
      </div>
    </section>
  )
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
