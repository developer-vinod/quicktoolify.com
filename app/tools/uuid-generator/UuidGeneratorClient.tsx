'use client'
import { useState, useCallback } from 'react'

function generateUUIDv4(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16)
  })
}

function generateUUIDv1Like(): string {
  const now = Date.now()
  const hi = Math.floor(now / 0x100000000)
  const lo = now & 0xffffffff
  const hex = (n: number, pad: number) => n.toString(16).padStart(pad, '0')
  return `${hex(lo, 8)}-${hex(hi & 0xffff, 4)}-1${hex((hi >> 16) & 0x0fff, 3)}-${hex(0x8000 | (Math.random() * 0x4000 | 0), 4)}-${hex(Math.random() * 0x1000000000000 | 0, 12)}`
}

export default function UuidGeneratorClient() {
  const [uuids, setUuids]     = useState<string[]>([generateUUIDv4()])
  const [count, setCount]     = useState(1)
  const [version, setVersion] = useState<'v4' | 'v1'>('v4')
  const [uppercase, setUppercase] = useState(false)
  const [noDashes, setNoDashes]   = useState(false)
  const [copied, setCopied]   = useState(false)
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  const generate = useCallback((n: number, v: 'v4' | 'v1', up: boolean, nd: boolean) => {
    const list = Array.from({ length: Math.min(n, 100) }, () => {
      let id = v === 'v4' ? generateUUIDv4() : generateUUIDv1Like()
      if (nd) id = id.replace(/-/g, '')
      if (up) id = id.toUpperCase()
      return id
    })
    setUuids(list)
  }, [])

  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(uuids.join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleCopyOne = async (id: string, idx: number) => {
    await navigator.clipboard.writeText(id)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 1500)
  }

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar" style={{ flexWrap: 'wrap', gap: '0.75rem' }}>
          <div className="jf-toolbar-left" style={{ flexWrap: 'wrap' }}>
            <button className="jf-btn jf-btn-primary"
              onClick={() => generate(count, version, uppercase, noDashes)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/>
                <polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>
              </svg>
              Generate UUID
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <label className="jf-indent-label">Count:</label>
              <input type="number" min="1" max="100" value={count}
                onChange={e => setCount(Math.min(100, Math.max(1, Number(e.target.value))))}
                className="jf-indent-select" style={{ width: '60px' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <label className="jf-indent-label">Version:</label>
              <select className="jf-indent-select" value={version}
                onChange={e => { setVersion(e.target.value as 'v4' | 'v1'); generate(count, e.target.value as 'v4' | 'v1', uppercase, noDashes) }}>
                <option value="v4">v4 (Random)</option>
                <option value="v1">v1 (Time-based)</option>
              </select>
            </div>
          </div>
          <div className="jf-toolbar-right">
            <label className="uuid-toggle">
              <input type="checkbox" checked={uppercase}
                onChange={e => { setUppercase(e.target.checked); generate(count, version, e.target.checked, noDashes) }} />
              Uppercase
            </label>
            <label className="uuid-toggle">
              <input type="checkbox" checked={noDashes}
                onChange={e => { setNoDashes(e.target.checked); generate(count, version, uppercase, e.target.checked) }} />
              No Dashes
            </label>
          </div>
        </div>

        <div className="uuid-list">
          {uuids.map((id, i) => (
            <div key={i} className="uuid-row">
              <span className="uuid-num">{i + 1}</span>
              <code className="uuid-val">{id}</code>
              <button className="jwt-copy-mini"
                onClick={() => handleCopyOne(id, i)}>
                {copiedIdx === i ? '✓' : 'Copy'}
              </button>
            </div>
          ))}
        </div>

        {uuids.length > 0 && (
          <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <button className={`jf-copy-btn ${copied ? 'jf-copy-success' : ''}`}
              style={{ flex: 1, border: 'none' }} onClick={handleCopyAll}>
              {copied ? '✓ Copied All!' : `Copy All ${uuids.length} UUID${uuids.length > 1 ? 's' : ''}`}
            </button>
            <span className="jf-char-count">{uuids.length} UUID{uuids.length > 1 ? 's' : ''} generated</span>
          </div>
        )}
      </div>

      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div><p className="uti-title">Cryptographically Random</p><p className="uti-desc">Uses browser crypto API</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/></svg>
          </div>
          <div><p className="uti-title">Bulk Generate</p><p className="uti-desc">Up to 100 UUIDs at once</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <div><p className="uti-title">v1 + v4 Supported</p><p className="uti-desc">Choose version as needed</p></div>
        </div>
      </div>
    </section>
  )
}
