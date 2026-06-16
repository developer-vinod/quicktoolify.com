'use client';
import { useState, useEffect } from 'react';

interface IpData {
  ip: string;
  city?: string;
  region?: string;
  country?: string;
  org?: string;
  timezone?: string;
  loc?: string;
}

export default function WhatIsMyIpClient() {
  const [data, setData] = useState<IpData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    fetch('https://ipinfo.io/json?token=')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => {
        // Fallback
        fetch('https://api.ipify.org?format=json')
          .then(r => r.json())
          .then(d => { setData({ ip: d.ip }); setLoading(false); })
          .catch(() => { setData({ ip: 'Unable to detect' }); setLoading(false); });
      });
  }, []);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  const fields = data ? [
    { label: 'Your IP Address', value: data.ip, key: 'ip', icon: '🌐', highlight: true },
    ...(data.city ? [{ label: 'City', value: data.city, key: 'city', icon: '🏙️', highlight: false }] : []),
    ...(data.region ? [{ label: 'Region', value: data.region, key: 'region', icon: '📍', highlight: false }] : []),
    ...(data.country ? [{ label: 'Country', value: data.country, key: 'country', icon: '🌍', highlight: false }] : []),
    ...(data.org ? [{ label: 'ISP / Organization', value: data.org, key: 'org', icon: '🏢', highlight: false }] : []),
    ...(data.timezone ? [{ label: 'Timezone', value: data.timezone, key: 'tz', icon: '⏰', highlight: false }] : []),
    ...(data.loc ? [{ label: 'Coordinates', value: data.loc, key: 'loc', icon: '📌', highlight: false }] : []),
  ] : [];

  return (
    <div className="ip-wrap">
      {loading ? (
        <div className="ip-loading">
          <div className="ip-spinner" />
          <span>Detecting your IP address...</span>
        </div>
      ) : (
        <div className="ip-results">
          {fields.map(f => (
            <div key={f.key} className={`ip-row ${f.highlight ? 'ip-row-highlight' : ''}`}>
              <span className="ip-icon">{f.icon}</span>
              <div className="ip-field-info">
                <span className="ip-label">{f.label}</span>
                <span className={`ip-value ${f.highlight ? 'ip-value-big' : ''}`}>{f.value}</span>
              </div>
              <button onClick={() => copy(f.value, f.key)} className="ip-copy">
                {copied === f.key ? '✓ Copied' : 'Copy'}
              </button>
            </div>
          ))}
          {data?.loc && (
            <a
              href={`https://maps.google.com/?q=${data.loc}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ip-map-btn"
            >
              📍 View on Google Maps
            </a>
          )}
        </div>
      )}
    </div>
  );
}
