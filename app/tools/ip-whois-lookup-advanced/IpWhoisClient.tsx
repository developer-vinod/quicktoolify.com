'use client'
import { useState } from 'react'

interface IpData {
  ip: string; city?: string; region?: string; country?: string; country_name?: string
  postal?: string; latitude?: number; longitude?: number; timezone?: string
  org?: string; asn?: string; currency?: string; languages?: string
  country_calling_code?: string; country_population?: number
  country_capital?: string; country_tld?: string; in_eu?: boolean
  network?: string; version?: string; utc_offset?: string
}

interface DnsData {
  hostname?: string; ptr?: string;
}

const FLAG = (code: string) => `https://flagcdn.com/20x15/${code.toLowerCase()}.png`;

export default function IpWhoisClient() {
  const [input, setInput]   = useState('')
  const [data, setData]     = useState<IpData | null>(null)
  const [dns, setDns]       = useState<DnsData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')
  const [copied, setCopied] = useState<string | null>(null)
  const [tab, setTab]       = useState<'info'|'json'>('info')

  const lookup = async () => {
    setError(''); setData(null); setDns(null); setLoading(true)
    try {
      const target = input.trim() || 'json'
      const res = await fetch(`https://ipapi.co/${target}/json/`, {
        headers: { 'User-Agent': 'QuickToolify/1.0' }
      })
      if (!res.ok) throw new Error('Lookup failed')
      const json = await res.json()
      if (json.error) throw new Error(json.reason || 'Invalid IP/domain')
      setData(json)

      // Try reverse DNS
      try {
        const rdns = await fetch(`https://dns.google/resolve?name=${json.ip}&type=PTR`)
        const rdnsData = await rdns.json()
        const ptr = rdnsData.Answer?.[0]?.data?.replace(/\.$/, '')
        if (ptr) setDns({ ptr })
      } catch {}
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Lookup failed')
    } finally {
      setLoading(false)
    }
  }

  const copy = (val: string, key: string) => {
    navigator.clipboard.writeText(val)
    setCopied(key); setTimeout(() => setCopied(null), 2000)
  }

  const isPrivate = (ip: string) =>
    /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|127\.|::1$|fc|fd)/.test(ip)

  const fields = data ? [
    { icon: '🌐', label: 'IP Address',        value: data.ip,                             key: 'ip' },
    { icon: '🌍', label: 'Country',           value: data.country_name && data.country ? `${data.country_name} (${data.country})` : data.country_name || data.country, key: 'country' },
    { icon: '🏛️', label: 'Capital',           value: data.country_capital,               key: 'capital' },
    { icon: '📍', label: 'Region',            value: data.region,                        key: 'region' },
    { icon: '🏙️', label: 'City',             value: data.city,                          key: 'city' },
    { icon: '📮', label: 'Postal Code',       value: data.postal,                        key: 'postal' },
    { icon: '⏰', label: 'Timezone',          value: data.timezone ? `${data.timezone}${data.utc_offset ? ` (UTC${data.utc_offset})` : ''}` : undefined, key: 'tz' },
    { icon: '🏢', label: 'ISP / Org',         value: data.org,                           key: 'org' },
    { icon: '🔌', label: 'ASN',               value: data.asn,                           key: 'asn' },
    { icon: '🕸️', label: 'Network',           value: data.network,                       key: 'net' },
    { icon: '💰', label: 'Currency',          value: data.currency,                      key: 'cur' },
    { icon: '📞', label: 'Calling Code',      value: data.country_calling_code,          key: 'phone' },
    { icon: '🌐', label: 'Country TLD',       value: data.country_tld,                   key: 'tld' },
    { icon: '🇪🇺', label: 'European Union',   value: data.in_eu !== undefined ? (data.in_eu ? 'Yes' : 'No') : undefined, key: 'eu' },
    { icon: '🔗', label: 'Reverse DNS (PTR)', value: dns?.ptr,                           key: 'ptr' },
    { icon: '📌', label: 'Coordinates',       value: data.latitude && data.longitude ? `${data.latitude?.toFixed(4)}, ${data.longitude?.toFixed(4)}` : undefined, key: 'coords' },
  ].filter(f => f.value) : [];

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        {/* Input */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          <input
            type="text" value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && lookup()}
            placeholder="Enter IP address (leave blank for your IP)"
            className="jf-input" style={{ flex: 1, fontFamily: 'monospace', minWidth: 200 }}
          />
          <button onClick={lookup} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? '🔍 Looking up...' : '🔍 Lookup IP'}
          </button>
        </div>

        <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 16, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <span>Try: 8.8.8.8 (Google)</span>
          <span>1.1.1.1 (Cloudflare)</span>
          <span>Leave blank for your IP</span>
        </div>

        {error && (
          <div style={{ padding: '10px 14px', background: '#fee2e2', borderRadius: 8, color: '#dc2626', marginBottom: 12, fontSize: 14, borderLeft: '3px solid #ef4444' }}>
            ⚠️ {error}
          </div>
        )}

        {data && (
          <>
            {/* Header */}
            <div style={{ padding: '16px 20px', background: 'linear-gradient(135deg,#1e1b4b,#312e81)', borderRadius: '12px 12px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <div style={{ fontSize: 11, color: '#a5b4fc', fontWeight: 600, textTransform: 'uppercase', marginBottom: 2 }}>
                  IP Address {data.version ? `(IPv${data.version})` : ''} {isPrivate(data.ip) ? '🔒 Private' : '🌐 Public'}
                </div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', fontFamily: 'monospace', letterSpacing: 1 }}>
                  {data.country && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={FLAG(data.country)} alt="" style={{ marginRight: 8, verticalAlign: 'middle', borderRadius: 2 }}/>
                  )}
                  {data.ip}
                </div>
                {data.org && <div style={{ fontSize: 12, color: '#c7d2fe', marginTop: 2 }}>{data.org}</div>}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => copy(data.ip, 'ip')}
                  style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid #6366f1', background: 'rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', fontSize: 12 }}>
                  {copied === 'ip' ? '✓ Copied' : '📋 Copy IP'}
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #e5e7eb', background: '#f8fafc' }}>
              {(['info','json'] as const).map(t => (
                <button key={t} onClick={() => setTab(t)}
                  style={{ padding: '10px 20px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                    color: tab === t ? '#6366f1' : '#64748b', borderBottom: tab === t ? '2px solid #6366f1' : '2px solid transparent' }}>
                  {t === 'info' ? '📋 Details' : '{ } JSON'}
                </button>
              ))}
            </div>

            {tab === 'info' && (
              <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderTop: 'none', borderRadius: '0 0 12px 12px', padding: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 8 }}>
                  {fields.filter(f => f.key !== 'ip').map(f => (
                    <div key={f.key} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: '#f8fafc', borderRadius: 8, border: '1px solid #e5e7eb' }}>
                      <span style={{ fontSize: 18, flexShrink: 0 }}>{f.icon}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>{f.label}</div>
                        <div style={{ fontSize: 13, fontWeight: 600, color: '#1e293b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.value}</div>
                      </div>
                      <button onClick={() => copy(f.value!, f.key)}
                        style={{ fontSize: 10, padding: '3px 8px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#fff', cursor: 'pointer', color: '#64748b', flexShrink: 0 }}>
                        {copied === f.key ? '✓' : 'Copy'}
                      </button>
                    </div>
                  ))}
                </div>

                {/* Map link */}
                {data.latitude && data.longitude && (
                  <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <a href={`https://www.google.com/maps?q=${data.latitude},${data.longitude}`}
                      target="_blank" rel="noopener noreferrer"
                      style={{ padding: '8px 16px', borderRadius: 8, background: '#eff6ff', color: '#3b82f6', fontSize: 13, fontWeight: 600, textDecoration: 'none', border: '1px solid #bfdbfe' }}>
                      📍 View on Google Maps
                    </a>
                    <a href={`https://www.openstreetmap.org/?mlat=${data.latitude}&mlon=${data.longitude}&zoom=12`}
                      target="_blank" rel="noopener noreferrer"
                      style={{ padding: '8px 16px', borderRadius: 8, background: '#f0fdf4', color: '#16a34a', fontSize: 13, fontWeight: 600, textDecoration: 'none', border: '1px solid #bbf7d0' }}>
                      🗺️ OpenStreetMap
                    </a>
                  </div>
                )}
              </div>
            )}

            {tab === 'json' && (
              <div style={{ background: '#1e293b', borderRadius: '0 0 12px 12px', border: '1px solid #e5e7eb', borderTop: 'none', position: 'relative' }}>
                <button onClick={() => copy(JSON.stringify(data, null, 2), 'json')}
                  style={{ position: 'absolute', top: 10, right: 10, padding: '4px 12px', borderRadius: 6, background: '#334155', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: 11 }}>
                  {copied === 'json' ? '✓ Copied' : 'Copy JSON'}
                </button>
                <pre style={{ padding: 20, color: '#e2e8f0', fontSize: 12, lineHeight: 1.6, overflowX: 'auto', margin: 0 }}>
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
