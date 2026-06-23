'use client'
import { useState } from 'react'

const DEFAULT_URLS = [
  { loc: '', priority: '1.0', changefreq: 'daily' },
  { loc: '/about', priority: '0.8', changefreq: 'monthly' },
  { loc: '/contact', priority: '0.7', changefreq: 'monthly' },
]

export default function GenerateSitemapClient() {
  const [domain, setDomain] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')

  function generateSitemap() {
    setError('')
    const raw = domain.trim().replace(/\/$/, '')
    if (!raw) { setError('Please enter your domain URL (e.g., https://yourdomain.com)'); return }
    const base = raw.startsWith('http') ? raw : `https://${raw}`

    const today = new Date().toISOString().split('T')[0]
    const urls = [
      { loc: base, priority: '1.0', changefreq: 'daily' },
      { loc: `${base}/about`, priority: '0.8', changefreq: 'monthly' },
      { loc: `${base}/contact`, priority: '0.7', changefreq: 'monthly' },
      { loc: `${base}/blog`, priority: '0.9', changefreq: 'weekly' },
      { loc: `${base}/services`, priority: '0.8', changefreq: 'weekly' },
      { loc: `${base}/privacy-policy`, priority: '0.3', changefreq: 'yearly' },
      { loc: `${base}/terms-of-service`, priority: '0.3', changefreq: 'yearly' },
    ]

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`
    setOutput(xml)
  }

  function downloadSitemap() {
    const blob = new Blob([output], { type: 'application/xml' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'sitemap.xml'
    a.click()
  }

  const inputStyle: React.CSSProperties = { width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 15, outline: 'none', boxSizing: 'border-box' }
  const labelStyle: React.CSSProperties = { display: 'block', fontWeight: 600, fontSize: 14, marginBottom: 6, color: '#1e293b' }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 16px' }}>
      <div>
        <label style={labelStyle}>Your Website Domain URL</label>
        <input
          style={inputStyle}
          value={domain}
          onChange={e => setDomain(e.target.value)}
          placeholder="https://yourdomain.com"
          type="url"
        />
        {error && <p style={{ color: '#ef4444', fontSize: 13, marginTop: 6 }}>{error}</p>}
      </div>
      <button
        onClick={generateSitemap}
        style={{ marginTop: 16, background: '#ec4899', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 32px', fontSize: 15, fontWeight: 700, cursor: 'pointer', width: '100%' }}
      >
        🗺️ Generate XML Sitemap
      </button>
      {output && (
        <div style={{ marginTop: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <label style={labelStyle}>Your sitemap.xml</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => navigator.clipboard.writeText(output)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 7, padding: '7px 14px', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>📋 Copy</button>
              <button onClick={downloadSitemap} style={{ background: '#ec4899', color: '#fff', border: 'none', borderRadius: 7, padding: '7px 14px', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>⬇️ Download</button>
            </div>
          </div>
          <textarea
            readOnly
            value={output}
            rows={18}
            style={{ ...inputStyle, background: '#f8fafc', fontFamily: 'monospace', fontSize: 12, resize: 'vertical' }}
          />
          <p style={{ fontSize: 12, color: '#64748b', marginTop: 8 }}>
            💡 Upload sitemap.xml to your website root and submit to <strong>Google Search Console</strong> and <strong>Bing Webmaster Tools</strong>.
          </p>
        </div>
      )}
    </div>
  )
}
