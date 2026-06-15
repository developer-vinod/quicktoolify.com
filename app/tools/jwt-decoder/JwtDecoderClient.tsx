'use client'
import { useState } from 'react'

interface DecodedJwt {
  header: Record<string, unknown>
  payload: Record<string, unknown>
  signature: string
  isExpired: boolean | null
  isNotYetValid: boolean | null
  expiryDate: string | null
  issuedAtDate: string | null
}

function base64urlDecode(str: string): string {
  // Replace URL-safe chars, pad, decode
  const s = str.replace(/-/g, '+').replace(/_/g, '/')
  const padded = s + '='.repeat((4 - (s.length % 4)) % 4)
  return atob(padded)
}

function decodeJwt(token: string): DecodedJwt | null {
  const parts = token.trim().split('.')
  if (parts.length !== 3) return null
  try {
    const header  = JSON.parse(base64urlDecode(parts[0]))
    const payload = JSON.parse(base64urlDecode(parts[1]))
    const sig     = parts[2]

    const now = Math.floor(Date.now() / 1000)
    const exp = payload.exp as number | undefined
    const iat = payload.iat as number | undefined
    const nbf = payload.nbf as number | undefined

    const isExpired      = exp != null ? now > exp : null
    const isNotYetValid  = nbf != null ? now < nbf : null
    const expiryDate     = exp != null ? new Date(exp * 1000).toLocaleString() : null
    const issuedAtDate   = iat != null ? new Date(iat * 1000).toLocaleString() : null

    return { header, payload, signature: sig, isExpired, isNotYetValid, expiryDate, issuedAtDate }
  } catch {
    return null
  }
}

const SAMPLE_JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzEyMyIsIm5hbWUiOiJKb2huIERvZSIsImVtYWlsIjoiam9obkBleGFtcGxlLmNvbSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTcxNjIzOTAyMiwiZXhwIjo5OTk5OTk5OTk5fQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'

export default function JwtDecoderClient() {
  const [input, setInput]     = useState('')
  const [decoded, setDecoded] = useState<DecodedJwt | null>(null)
  const [error, setError]     = useState<string | null>(null)
  const [copiedPart, setCopiedPart] = useState<string | null>(null)

  const handleDecode = (val: string) => {
    setInput(val)
    if (!val.trim()) { setDecoded(null); setError(null); return }
    const result = decodeJwt(val)
    if (result) {
      setDecoded(result)
      setError(null)
    } else {
      setDecoded(null)
      setError('Invalid JWT token. Make sure it has 3 parts separated by dots.')
    }
  }

  const handleCopy = async (text: string, part: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedPart(part)
    setTimeout(() => setCopiedPart(null), 2000)
  }

  const tokenParts = input.trim().split('.')

  const statusColor = decoded
    ? decoded.isExpired === true ? '#dc2626'
    : decoded.isExpired === false ? '#16a34a'
    : '#6b7280'
    : '#6b7280'

  const statusLabel = decoded
    ? decoded.isNotYetValid ? '⏳ Not Yet Valid'
    : decoded.isExpired === true ? '❌ Expired'
    : decoded.isExpired === false ? '✅ Valid'
    : '✅ Decoded'
    : ''

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        {/* Toolbar */}
        <div className="jf-toolbar">
          <div className="jf-toolbar-left">
            <span className="jf-indent-label" style={{ fontWeight: 600, color: '#4f46e5' }}>🔓 JWT Decoder</span>
          </div>
          <div className="jf-toolbar-right">
            <button className="jf-btn jf-btn-ghost" onClick={() => handleDecode(SAMPLE_JWT)}>Load Sample</button>
            <button className="jf-btn jf-btn-ghost jf-btn-clear" onClick={() => { setInput(''); setDecoded(null); setError(null) }}>Clear</button>
          </div>
        </div>

        {/* Input */}
        <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>
          <label className="jf-editor-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Paste JWT Token
          </label>
          <textarea
            className={`jf-textarea ${error ? 'jf-textarea-error' : ''}`}
            style={{ minHeight: '100px', border: '1.5px solid #e2e8f0', borderRadius: '8px' }}
            value={input}
            onChange={e => handleDecode(e.target.value)}
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0..."
            spellCheck={false}
            aria-label="JWT input"
          />

          {/* Token visual breakdown */}
          {input.trim() && tokenParts.length === 3 && (
            <div className="jwt-parts-row">
              <span className="jwt-part jwt-part-header" title="Header">{tokenParts[0]}</span>
              <span className="jwt-dot">.</span>
              <span className="jwt-part jwt-part-payload" title="Payload">{tokenParts[1]}</span>
              <span className="jwt-dot">.</span>
              <span className="jwt-part jwt-part-sig" title="Signature">{tokenParts[2]}</span>
            </div>
          )}
        </div>

        {error && (
          <div className="jf-error-banner" role="alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <span>{error}</span>
          </div>
        )}

        {decoded && (
          <div className="jwt-decoded-area">
            {/* Status bar */}
            <div className="jwt-status-bar" style={{ borderColor: statusColor }}>
              <span className="jwt-status-label" style={{ color: statusColor }}>{statusLabel}</span>
              {decoded.expiryDate && (
                <span className="jwt-status-detail">
                  Expires: <strong>{decoded.expiryDate}</strong>
                </span>
              )}
              {decoded.issuedAtDate && (
                <span className="jwt-status-detail">
                  Issued: <strong>{decoded.issuedAtDate}</strong>
                </span>
              )}
              <span className="jwt-status-detail">
                Algorithm: <strong>{String(decoded.header.alg || 'unknown')}</strong>
              </span>
            </div>

            {/* Header */}
            <div className="jwt-section">
              <div className="jwt-section-header">
                <span className="jwt-section-dot" style={{ background: '#7c3aed' }} />
                <span className="jwt-section-title">Header</span>
                <button className="jwt-copy-mini" onClick={() => handleCopy(JSON.stringify(decoded.header, null, 2), 'header')}>
                  {copiedPart === 'header' ? '✓ Copied' : 'Copy'}
                </button>
              </div>
              <pre className="jwt-json-pre"><SyntaxHighlight code={JSON.stringify(decoded.header, null, 2)} /></pre>
            </div>

            {/* Payload */}
            <div className="jwt-section">
              <div className="jwt-section-header">
                <span className="jwt-section-dot" style={{ background: '#16a34a' }} />
                <span className="jwt-section-title">Payload</span>
                <button className="jwt-copy-mini" onClick={() => handleCopy(JSON.stringify(decoded.payload, null, 2), 'payload')}>
                  {copiedPart === 'payload' ? '✓ Copied' : 'Copy'}
                </button>
              </div>
              <pre className="jwt-json-pre"><SyntaxHighlight code={JSON.stringify(decoded.payload, null, 2)} /></pre>

              {/* Claims table */}
              <div className="jwt-claims-grid">
                {Object.entries(decoded.payload).map(([k, v]) => {
                  let display = String(v)
                  if ((k === 'exp' || k === 'iat' || k === 'nbf') && typeof v === 'number') {
                    display = new Date(v * 1000).toLocaleString()
                  }
                  return (
                    <div key={k} className="jwt-claim-row">
                      <span className="jwt-claim-key">{k}</span>
                      <span className="jwt-claim-val">{display}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Signature */}
            <div className="jwt-section">
              <div className="jwt-section-header">
                <span className="jwt-section-dot" style={{ background: '#d97706' }} />
                <span className="jwt-section-title">Signature</span>
                <span className="jwt-sig-note">Verification requires your secret/public key</span>
              </div>
              <pre className="jwt-json-pre" style={{ color: '#d97706', wordBreak: 'break-all', whiteSpace: 'pre-wrap' }}>
                {decoded.signature}
              </pre>
            </div>
          </div>
        )}
      </div>

      <div className="uploader-trust-row">
        <div className="uploader-trust-item">
          <div className="uti-icon uti-green">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div><p className="uti-title">100% Private</p><p className="uti-desc">Never sent to any server</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
          </div>
          <div><p className="uti-title">Header + Payload</p><p className="uti-desc">Full JWT decode instantly</p></div>
        </div>
        <div className="uploader-trust-item">
          <div className="uti-icon uti-purple">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div><p className="uti-title">Expiry Check</p><p className="uti-desc">Valid / Expired status shown</p></div>
        </div>
      </div>
    </section>
  )
}

function SyntaxHighlight({ code }: { code: string }) {
  const highlighted = code
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        let cls = 'jf-num'
        if (/^"/.test(match)) cls = /:$/.test(match) ? 'jf-key' : 'jf-str'
        else if (/true|false/.test(match)) cls = 'jf-bool'
        else if (/null/.test(match)) cls = 'jf-null'
        return `<span class="${cls}">${match}</span>`
      }
    )
  return <code dangerouslySetInnerHTML={{ __html: highlighted }} />
}
