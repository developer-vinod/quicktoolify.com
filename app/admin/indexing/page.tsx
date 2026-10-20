'use client'

import { useState } from 'react'

/**
 * Admin Indexing Dashboard
 * URL: /admin/indexing
 * 
 * Manual trigger for Google + IndexNow bulk indexing.
 * Protected by CRON_SECRET — enter it in the UI.
 */

const SITE = 'https://www.quicktoolify.com'

interface Result {
  success: boolean
  duration?: string
  summary?: {
    total_urls: number
    tool_pages: number
    category_pages: number
    static_pages: number
    blog_pages: number
  }
  engines?: Record<string, unknown>
  error?: string
  timestamp?: string
}

export default function AdminIndexingPage() {
  const [secret, setSecret] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [statusResult, setStatusResult] = useState<Record<string, unknown> | null>(null)
  const [statusLoading, setStatusLoading] = useState(false)
  const [priority, setPriority] = useState<'all' | 'high'>('all')
  const [engine, setEngine] = useState<'all' | 'google' | 'indexnow'>('all')

  async function triggerBulkIndex() {
    if (!secret) return alert('Enter your CRON_SECRET first')
    setLoading(true)
    setResult(null)
    try {
      const res = await fetch('/api/admin/bulk-index', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${secret}`,
        },
        body: JSON.stringify({ priority, engine }),
      })
      const data = await res.json() as Result
      setResult(data)
    } catch (err) {
      setResult({ success: false, error: String(err) })
    } finally {
      setLoading(false)
    }
  }

  async function checkIndexStatus() {
    if (!secret) return alert('Enter your CRON_SECRET first')
    setStatusLoading(true)
    setStatusResult(null)
    try {
      const res = await fetch('/api/admin/gsc-index-status?limit=30', {
        headers: { Authorization: `Bearer ${secret}` },
      })
      const data = await res.json() as Record<string, unknown>
      setStatusResult(data)
    } catch (err) {
      setStatusResult({ success: false, error: String(err) })
    } finally {
      setStatusLoading(false)
    }
  }

  return (
    <div style={{ fontFamily: 'monospace', padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ color: '#4f46e5' }}>🚀 QuickToolify — Indexing Dashboard</h1>
      <p style={{ color: '#666' }}>Force-submit all URLs to Google + Bing for faster indexing recovery.</p>

      {/* Auth */}
      <div style={{ background: '#f1f5f9', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          🔑 CRON_SECRET (from Vercel env vars):
        </label>
        <input
          type="password"
          value={secret}
          onChange={e => setSecret(e.target.value)}
          placeholder="Enter your CRON_SECRET..."
          style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', fontSize: '14px' }}
        />
      </div>

      {/* Bulk Index Controls */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h2 style={{ marginTop: 0 }}>📤 Bulk Index Submission</h2>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Submits all your pages to Google Indexing API (200/day quota) and IndexNow (unlimited).<br />
          <strong>Run this daily until all 423 pages are indexed.</strong>
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <div>
            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Priority:</label>
            <select value={priority} onChange={e => setPriority(e.target.value as 'all' | 'high')}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}>
              <option value="all">All pages (~250+ URLs)</option>
              <option value="high">High priority only (~80 URLs)</option>
            </select>
          </div>
          <div>
            <label style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Engine:</label>
            <select value={engine} onChange={e => setEngine(e.target.value as 'all' | 'google' | 'indexnow')}
              style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}>
              <option value="all">All engines (Google + IndexNow)</option>
              <option value="google">Google only (200/day)</option>
              <option value="indexnow">IndexNow only (unlimited)</option>
            </select>
          </div>
        </div>

        <button
          onClick={triggerBulkIndex}
          disabled={loading}
          style={{
            background: loading ? '#94a3b8' : '#4f46e5',
            color: 'white',
            border: 'none',
            padding: '0.75rem 2rem',
            borderRadius: '6px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          {loading ? '⏳ Submitting...' : '🚀 Submit URLs Now'}
        </button>

        {result && (
          <div style={{
            marginTop: '1rem',
            padding: '1rem',
            background: result.success ? '#f0fdf4' : '#fef2f2',
            border: `1px solid ${result.success ? '#86efac' : '#fca5a5'}`,
            borderRadius: '6px',
          }}>
            <strong>{result.success ? '✅ Success!' : '❌ Failed'}</strong>
            {result.duration && <span style={{ marginLeft: '0.5rem', color: '#666' }}>({result.duration})</span>}
            {result.summary && (
              <div style={{ marginTop: '0.5rem', fontSize: '14px' }}>
                <div>📊 Total: <strong>{result.summary.total_urls}</strong> URLs submitted</div>
                <div>🔧 Tool pages: {result.summary.tool_pages}</div>
                <div>📁 Categories: {result.summary.category_pages}</div>
                <div>📄 Static: {result.summary.static_pages}</div>
                <div>📝 Blogs: {result.summary.blog_pages}</div>
              </div>
            )}
            {result.engines && (
              <pre style={{ marginTop: '0.5rem', fontSize: '12px', overflow: 'auto' }}>
                {JSON.stringify(result.engines, null, 2)}
              </pre>
            )}
            {result.error && <div style={{ color: '#dc2626', marginTop: '0.5rem' }}>{result.error}</div>}
            {result.timestamp && <div style={{ color: '#999', fontSize: '12px', marginTop: '0.5rem' }}>{result.timestamp}</div>}
          </div>
        )}
      </div>

      {/* GSC Index Status */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h2 style={{ marginTop: 0 }}>🔍 GSC Index Status Check</h2>
        <p style={{ color: '#666', fontSize: '14px' }}>
          Uses Google Search Console URL Inspection API to check which pages are indexed.<br />
          <strong>Requires:</strong> GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY configured in Vercel env.
        </p>

        <button
          onClick={checkIndexStatus}
          disabled={statusLoading}
          style={{
            background: statusLoading ? '#94a3b8' : '#0891b2',
            color: 'white',
            border: 'none',
            padding: '0.75rem 2rem',
            borderRadius: '6px',
            cursor: statusLoading ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          {statusLoading ? '⏳ Checking...' : '🔍 Check Index Status (30 URLs)'}
        </button>

        {statusResult && (
          <div style={{
            marginTop: '1rem',
            padding: '1rem',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '6px',
          }}>
            <pre style={{ fontSize: '12px', overflow: 'auto', maxHeight: '400px' }}>
              {JSON.stringify(statusResult, null, 2)}
            </pre>
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '1.5rem' }}>
        <h2 style={{ marginTop: 0 }}>🔗 Quick Links</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '14px' }}>
          <a href="/sitemap.xml" target="_blank" style={{ color: '#4f46e5' }}>📋 /sitemap.xml — Check your sitemap</a>
          <a href="/robots.txt" target="_blank" style={{ color: '#4f46e5' }}>🤖 /robots.txt — Check robots</a>
          <a href="https://search.google.com/search-console" target="_blank" style={{ color: '#4f46e5' }}>📊 Google Search Console</a>
          <a href="https://www.bing.com/webmasters" target="_blank" style={{ color: '#4f46e5' }}>🔵 Bing Webmaster Tools</a>
          <a href="https://search.google.com/search-console/about" target="_blank" style={{ color: '#4f46e5' }}>📖 GSC URL Inspection API docs</a>
        </div>
        <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#fffbeb', borderRadius: '4px', fontSize: '13px', color: '#92400e' }}>
          <strong>💡 Recovery Plan:</strong> Run &quot;Submit URLs Now&quot; daily for 7-14 days. Google will gradually re-index all 423 pages.
          IndexNow (Bing) works instantly. Google Indexing API takes 24-72 hours per URL.
        </div>
      </div>
    </div>
  )
}
