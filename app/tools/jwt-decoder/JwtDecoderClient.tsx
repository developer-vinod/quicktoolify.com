'use client'
import { useState } from 'react'

function base64UrlDecode(str: string): string {
  try {
    const base64 = str.replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, '=')
    return decodeURIComponent(atob(padded).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''))
  } catch {
    return str
  }
}

export default function JwtDecoderClient() {
  const [token, setToken] = useState('')
  const [result, setResult] = useState<{ header: object; payload: object; signature: string; isExpired?: boolean } | null>(null)
  const [error, setError] = useState<string | null>(null)

  function decode() {
    setError(null)
    setResult(null)
    const parts = token.trim().split('.')
    if (parts.length !== 3) { setError('Invalid JWT: token must have exactly 3 parts separated by dots.'); return }
    try {
      const header = JSON.parse(base64UrlDecode(parts[0]))
      const payload = JSON.parse(base64UrlDecode(parts[1])) as Record<string, unknown>
      const isExpired = payload.exp ? (payload.exp as number) * 1000 < Date.now() : undefined
      setResult({ header, payload, signature: parts[2], isExpired })
    } catch {
      setError('Failed to decode JWT. Please check the token format.')
    }
  }

  const boxStyle = { background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '14px 16px', fontFamily: 'monospace', fontSize: 13, overflowX: 'auto' as const, whiteSpace: 'pre-wrap' as const }
  const labelStyle = { fontWeight: 700, fontSize: 13, marginBottom: 6, display: 'block', color: '#1e293b' }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '24px 16px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <textarea
          value={token}
          onChange={e => setToken(e.target.value)}
          placeholder="Paste your JWT token here... e.g. eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0..."
          rows={5}
          style={{ width: '100%', padding: '12px 14px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 13, fontFamily: 'monospace', resize: 'vertical', outline: 'none', boxSizing: 'border-box' }}
        />
        <button onClick={decode} disabled={!token.trim()} style={{ background: token.trim() ? '#4f46e5' : '#94a3b8', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 28px', fontSize: 15, fontWeight: 600, cursor: token.trim() ? 'pointer' : 'not-allowed' }}>
          🔓 Decode JWT
        </button>
      </div>
      {error && <div style={{ marginTop: 16, padding: '12px 16px', background: '#fee2e2', borderRadius: 8, color: '#dc2626', fontSize: 14 }}>{error}</div>}
      {result && (
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {result.isExpired !== undefined && (
            <div style={{ padding: '10px 16px', borderRadius: 8, background: result.isExpired ? '#fee2e2' : '#dcfce7', color: result.isExpired ? '#dc2626' : '#16a34a', fontWeight: 600, fontSize: 14 }}>
              {result.isExpired ? '⚠️ Token is EXPIRED' : '✅ Token is VALID (not expired)'}
            </div>
          )}
          <div><span style={labelStyle}>📋 Header</span><div style={boxStyle}>{JSON.stringify(result.header, null, 2)}</div></div>
          <div><span style={labelStyle}>📦 Payload</span><div style={boxStyle}>{JSON.stringify(result.payload, null, 2)}</div></div>
          <div><span style={labelStyle}>🔏 Signature</span><div style={{ ...boxStyle, wordBreak: 'break-all' as const }}>{result.signature}</div></div>
          <button onClick={() => navigator.clipboard.writeText(JSON.stringify(result.payload, null, 2))} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '9px 18px', fontSize: 13, cursor: 'pointer', fontWeight: 600, alignSelf: 'flex-start' }}>📋 Copy Payload</button>
        </div>
      )}
    </div>
  )
}
