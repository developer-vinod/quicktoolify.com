'use client'
import { useState, useCallback } from 'react'

const SQL_KEYWORDS = [
  'SELECT','FROM','WHERE','JOIN','LEFT JOIN','RIGHT JOIN','INNER JOIN','OUTER JOIN','FULL JOIN',
  'CROSS JOIN','ON','AND','OR','NOT','IN','EXISTS','BETWEEN','LIKE','IS NULL','IS NOT NULL',
  'ORDER BY','GROUP BY','HAVING','LIMIT','OFFSET','UNION','UNION ALL','INTERSECT','EXCEPT',
  'INSERT INTO','VALUES','UPDATE','SET','DELETE FROM','CREATE TABLE','ALTER TABLE','DROP TABLE',
  'CREATE INDEX','DROP INDEX','CREATE VIEW','DROP VIEW','TRUNCATE','BEGIN','COMMIT','ROLLBACK',
  'AS','DISTINCT','ALL','TOP','CASE','WHEN','THEN','ELSE','END','CAST','CONVERT','COALESCE',
  'NULLIF','COUNT','SUM','AVG','MIN','MAX','NOW','CURRENT_DATE','CURRENT_TIMESTAMP',
  'PRIMARY KEY','FOREIGN KEY','REFERENCES','UNIQUE','NOT NULL','DEFAULT','AUTO_INCREMENT',
  'SERIAL','CHECK','CONSTRAINT','INDEX','WITH','RECURSIVE',
]

function formatSQL(sql: string, indentSize: number): string {
  if (!sql.trim()) return ''

  // Normalize whitespace
  let s = sql.trim().replace(/\s+/g, ' ')

  // Uppercase keywords
  const keywordPattern = new RegExp(
    '\\b(' + SQL_KEYWORDS.map(k => k.replace(/ /g, '\\s+')).join('|') + ')\\b',
    'gi'
  )
  s = s.replace(keywordPattern, m => m.toUpperCase())

  const indent = ' '.repeat(indentSize)
  const mainClauses = [
    'SELECT','FROM','WHERE','LEFT JOIN','RIGHT JOIN','INNER JOIN','OUTER JOIN','FULL JOIN',
    'CROSS JOIN','JOIN','ORDER BY','GROUP BY','HAVING','LIMIT','OFFSET',
    'UNION ALL','UNION','INTERSECT','EXCEPT',
    'INSERT INTO','VALUES','UPDATE','SET','DELETE FROM',
    'CREATE TABLE','ALTER TABLE','DROP TABLE',
  ]

  // Add newlines before main clauses
  mainClauses.forEach(clause => {
    const re = new RegExp(`\\b(${clause.replace(/ /g, '\\s+')})\\b`, 'g')
    s = s.replace(re, (m, p1) => `\n${p1}`)
  })

  // Add newline after comma in SELECT columns
  s = s.replace(/,\s*/g, `,\n${indent}`)

  // Clean up multiple newlines
  s = s.replace(/\n\s*\n/g, '\n').replace(/^\n/, '')

  // Indent continuation lines
  const lines = s.split('\n')
  const result: string[] = []
  lines.forEach((line, i) => {
    const trimmed = line.trim()
    if (i === 0) { result.push(trimmed); return }
    const isMain = mainClauses.some(c => trimmed.startsWith(c))
    result.push(isMain ? trimmed : indent + trimmed)
  })

  return result.join('\n')
}

function minifySQL(sql: string): string {
  return sql.replace(/\s+/g, ' ').trim()
}

export default function SqlFormatterClient() {
  const [input, setInput]   = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode]     = useState<'format' | 'minify'>('format')
  const [indent, setIndent] = useState(2)
  const [copied, setCopied] = useState(false)

  const process = useCallback((raw: string, m: 'format' | 'minify', ind: number) => {
    if (!raw.trim()) { setOutput(''); return }
    setOutput(m === 'format' ? formatSQL(raw, ind) : minifySQL(raw))
  }, [])

  const handleFormat = () => { setMode('format'); process(input, 'format', indent) }
  const handleMinify = () => { setMode('minify'); process(input, 'minify', indent) }
  const handleClear  = () => { setInput(''); setOutput('') }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSample = () => {
    const sample = `SELECT u.id, u.name, u.email, COUNT(o.id) as order_count, SUM(o.total) as total_spent FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE u.created_at > '2024-01-01' AND u.status = 'active' GROUP BY u.id, u.name, u.email HAVING COUNT(o.id) > 0 ORDER BY total_spent DESC LIMIT 50`
    setInput(sample)
    process(sample, mode, indent)
  }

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
              Format SQL
            </button>
            <button className="jf-btn jf-btn-secondary" onClick={handleMinify}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/>
              </svg>
              Minify SQL
            </button>
            <button className="jf-btn jf-btn-ghost" onClick={handleSample}>Load Sample</button>
          </div>
          <div className="jf-toolbar-right">
            <label className="jf-indent-label">Indent:</label>
            <select className="jf-indent-select" value={indent}
              onChange={e => { const v = Number(e.target.value); setIndent(v); if (output) process(input, mode, v) }}>
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
            </select>
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={handleClear}>Clear</button>
          </div>
        </div>

        {/* Editors */}
        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">Input SQL</span>
              {input && <span className="jf-char-count">{input.length} chars</span>}
            </div>
            <textarea
              className="jf-textarea"
              value={input}
              onChange={e => { setInput(e.target.value); process(e.target.value, mode, indent) }}
              placeholder={'Paste your SQL query here...\n\nExample:\nSELECT * FROM users WHERE id = 1'}
              spellCheck={false}
              aria-label="SQL input"
            />
          </div>

          <div className="jf-divider">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>

          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">
                {mode === 'format' ? 'Formatted SQL' : 'Minified SQL'}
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
              <pre className={`jf-output ${!output ? 'jf-output-empty' : ''}`}>
                {output
                  ? <SqlHighlight code={output} />
                  : <span className="jf-output-placeholder">Formatted SQL will appear here...</span>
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

        {output && (
          <div className="jf-info-row">
            <span>✅ Formatted</span>
            <span>·</span>
            <span>Input: {input.length} chars</span>
            <span>·</span>
            <span>Output: {output.length} chars</span>
          </div>
        )}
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
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          </div>
          <div><p className="uti-title">MySQL / PostgreSQL</p><p className="uti-desc">All SQL dialects supported</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <div><p className="uti-title">Instant Results</p><p className="uti-desc">Real-time formatting as you type</p></div>
        </div>
      </div>
    </section>
  )
}

function SqlHighlight({ code }: { code: string }) {
  const keywordRe = new RegExp(
    `\\b(${SQL_KEYWORDS.join('|')})\\b`, 'g'
  )
  const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const highlighted = escaped
    .replace(/(--[^\n]*)/g, '<span class="sql-comment">$1</span>')
    .replace(/('(?:[^'\\]|\\.)*')/g, '<span class="jf-str">$1</span>')
    .replace(keywordRe, '<span class="sql-kw">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="jf-num">$1</span>')

  return <code dangerouslySetInnerHTML={{ __html: highlighted }} />
}
