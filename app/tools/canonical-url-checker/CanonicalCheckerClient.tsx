'use client'
import { useState } from 'react'

type Result = {
  found: boolean
  canonical: string | null
  isSelfReferencing: boolean | null
  pageTitle: string | null
  error?: string
}

export default function CanonicalCheckerClient() {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  async function analyzeCanonical() {
    const trimmed = url.trim()
    if (!trimmed) return
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch(`/api/h1-analyzer?url=${encodeURIComponent(trimmed)}`)
      const data = await res.json()
      if (data.error) {
        setResult({ found: false, canonical: null, isSelfReferencing: null, pageTitle: null, error: data.error })
      } else {
        const canonical = data.canonical || null
        const normalizedUrl = trimmed.replace(/\/$/, '')
        const normalizedCanonical = canonical ? canonical.replace(/\/$/, '') : null
        setResult({
          found: !!canonical,
          canonical,
          isSelfReferencing: normalizedCanonical ? normalizedCanonical === normalizedUrl : null,
          pageTitle: data.title || null,
        })
      }
    } catch {
      setResult({ found: false, canonical: null, isSelfReferencing: null, pageTitle: null, error: 'Failed to fetch the page. Please check the URL and try again.' })
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 15, outline: 'none', boxSizing: 'border-box' }
  const labelStyle: React.CSSProperties = { display: 'block', fontWeight: 600, fontSize: 14, marginBottom: 6, color: '#1e293b' }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 16px' }}>
      <div>
        <label style={labelStyle}>Page URL to Check</label>
        <input
          style={inputStyle}
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://example.com/page"
          type="url"
          onKeyDown={e => e.key === 'Enter' && analyzeCanonical()}
        />
      </div>
      <button
        onClick={analyzeCanonical}
        disabled={loading}
        style={{ marginTop: 16, background: '#ec4899', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 32px', fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', width: '100%', opacity: loading ? 0.7 : 1 }}
      >
        {loading ? '🔄 Analyzing...' : '🔍 Check Canonical Tag'}
      </button>

      {result && (
        <div style={{ marginTop: 24, padding: 20, borderRadius: 12, border: '1.5px solid #e2e8f0', background: '#f8fafc' }}>
          {result.error ? (
            <div style={{ color: '#ef4444', fontWeight: 600 }}>❌ {result.error}</div>
          ) : (
            <>
              {result.pageTitle && (
                <div style={{ marginBottom: 14 }}>
                  <span style={{ fontWeight: 600, color: '#64748b', fontSize: 13 }}>Page Title: </span>
                  <span style={{ fontSize: 14, color: '#1e293b' }}>{result.pageTitle}</span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 22 }}>{result.found ? '✅' : '⚠️'}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: result.found ? '#16a34a' : '#f59e0b' }}>
                    {result.found ? 'Canonical Tag Found' : 'No Canonical Tag Found'}
                  </div>
                  <div style={{ fontSize: 13, color: '#64748b' }}>
                    {result.found ? 'This page has a rel="canonical" tag.' : 'No canonical tag detected. Consider adding one.'}
                  </div>
                </div>
              </div>
              {result.canonical && (
                <div style={{ background: '#fff', border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '12px 14px', marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 4 }}>CANONICAL URL</div>
                  <div style={{ fontSize: 14, color: '#1e293b', wordBreak: 'break-all', fontFamily: 'monospace' }}>{result.canonical}</div>
                </div>
              )}
              {result.isSelfReferencing !== null && (
                <div style={{ fontSize: 13, color: result.isSelfReferencing ? '#16a34a' : '#f59e0b', fontWeight: 600 }}>
                  {result.isSelfReferencing ? '✅ Self-referencing canonical (recommended)' : '⚠️ Points to a different URL — verify this is intentional'}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
