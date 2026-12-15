'use client';
import { useState, useEffect } from 'react';

interface IpData {
  ip: string; city?: string; region?: string; country?: string;
  country_code?: string; org?: string; timezone?: string;
  lat?: number; lon?: number; postal?: string; asn?: string;
  currency?: string; calling_code?: string; languages?: string;
}

const FLAG_API = (code: string) =>
  `https://flagcdn.com/24x18/${code.toLowerCase()}.png`;

export default function WhatIsMyIpClient() {
  const [data, setData]       = useState<IpData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied]   = useState('');
  const [error, setError]     = useState('');

  useEffect(() => { loadIP(); }, []);

  async function loadIP() {
    setLoading(true); setError('');
    try {
      const r = await fetch('/api/my-ip');
      if (!r.ok) throw new Error('Failed');
      const d = await r.json();
      setData(d);
    } catch {
      setError('Could not detect IP address');
    } finally {
      setLoading(false);
    }
  }

  function copy(val: string, key: string) {
    navigator.clipboard.writeText(val);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  }

  if (loading) return (
    <div className="ip-wrap">
      <div className="ip-loading">
        <div className="ip-spinner"/>
        <span>Detecting your IP address...</span>
      </div>
    </div>
  );

  if (error) return (
    <div className="ip-wrap">
      <div style={{ textAlign:'center', padding: 32, color: '#dc2626' }}>
        <div style={{ fontSize: 32 }}>⚠️</div>
        <p>{error}</p>
        <button onClick={loadIP} className="btn" style={{ marginTop: 12 }}>Retry</button>
      </div>
    </div>
  );

  if (!data) return null;

  const fields = [
    { key: 'ip',       icon: '🌐', label: 'IP Address',          value: data.ip,        highlight: true },
    { key: 'city',     icon: '🏙️', label: 'City',                value: data.city },
    { key: 'region',   icon: '📍', label: 'Region / State',       value: data.region },
    { key: 'country',  icon: '🌍', label: 'Country',              value: data.country ? `${data.country} ${data.country_code ? `(${data.country_code})` : ''}` : undefined },
    { key: 'postal',   icon: '📮', label: 'Postal Code',          value: data.postal },
    { key: 'org',      icon: '🏢', label: 'ISP / Organization',   value: data.org },
    { key: 'timezone', icon: '⏰', label: 'Timezone',             value: data.timezone },
    { key: 'asn',      icon: '🔌', label: 'ASN',                  value: data.asn },
    { key: 'currency', icon: '💰', label: 'Currency',             value: data.currency },
    { key: 'calling',  icon: '📞', label: 'Calling Code',         value: data.calling_code },
    { key: 'coords',   icon: '📌', label: 'Coordinates',          value: data.lat && data.lon ? `${data.lat?.toFixed(4)}, ${data.lon?.toFixed(4)}` : undefined },
  ].filter(f => f.value);

  return (
    <div className="ip-wrap">
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 20, padding: '16px', background: 'linear-gradient(135deg,#667eea22,#764ba222)', borderRadius: 12, border: '1px solid #c7d2fe' }}>
        {data.country_code && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={FLAG_API(data.country_code)} alt={data.country || ''} style={{ marginBottom: 8, borderRadius: 2 }}/>
        )}
        <div style={{ fontSize: 28, fontWeight: 800, letterSpacing: 2, color: '#1e1b4b', fontFamily: 'monospace' }}>
          {data.ip}
        </div>
        <div style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
          {[data.city, data.region, data.country].filter(Boolean).join(', ')}
        </div>
        <button onClick={() => copy(data.ip, 'ip')}
          style={{ marginTop: 8, padding: '4px 16px', borderRadius: 20, border: '1px solid #c7d2fe', background: '#fff', cursor: 'pointer', fontSize: 12, color: '#6366f1' }}>
          {copied === 'ip' ? '✓ Copied!' : '📋 Copy IP'}
        </button>
      </div>

      {/* Fields */}
      <div className="ip-results">
        {fields.filter(f => f.key !== 'ip').map(f => (
          <div key={f.key} className="ip-row">
            <span className="ip-icon">{f.icon}</span>
            <div className="ip-field-info">
              <span className="ip-label">{f.label}</span>
              <span className="ip-value">{f.value}</span>
            </div>
            <button onClick={() => copy(f.value!, f.key)} className="ip-copy">
              {copied === f.key ? '✓' : 'Copy'}
            </button>
          </div>
        ))}
      </div>

      {/* Map link */}
      {data.lat && data.lon && (
        <a href={`https://maps.google.com/?q=${data.lat},${data.lon}`}
          target="_blank" rel="noopener noreferrer" className="ip-map-btn">
          📍 View Location on Google Maps
        </a>
      )}

      <div style={{ marginTop: 12, textAlign: 'center', fontSize: 11, color: '#94a3b8' }}>
        <button onClick={loadIP} style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: 11 }}>
          🔄 Refresh
        </button>
        {' · '}Powered by ipapi.co
      </div>
    </div>
  );
}
