'use client';
import { useState } from 'react';

const RECORD_TYPES = ['A', 'AAAA', 'MX', 'CNAME', 'TXT', 'NS', 'SOA', 'SRV'];

export default function DnsLookupClient() {
  const [domain, setDomain] = useState('');
  const [recordType, setRecordType] = useState('A');
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleLookup = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain');
      return;
    }

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const response = await fetch(`https://dns.google/resolve?name=${domain.trim()}&type=${recordType}`)
        .catch(() => null);

      if (!response || !response.ok) throw new Error('DNS lookup failed');

      const data = await response.json();
      const records = data.Answer?.map((r: any) => r.data) || ['No records found'];
      setResults(records);
    } catch (err: any) {
      setError(err.message || 'Lookup failed. Check domain and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(results.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="jf-toolbar">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter domain (e.g., google.com)"
            className="jf-input"
            onKeyPress={(e) => e.key === 'Enter' && handleLookup()}
            style={{ flex: 1, marginRight: '8px' }}
          />
          <select
            value={recordType}
            onChange={(e) => setRecordType(e.target.value)}
            className="jf-input"
            style={{ marginRight: '8px', maxWidth: '100px' }}
          >
            {RECORD_TYPES.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <button
            onClick={handleLookup}
            disabled={loading}
            className="jf-btn jf-btn-primary"
          >
            {loading ? 'Lookup...' : 'Lookup'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {results.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>
                {recordType} Records for {domain}
              </h3>
              <button
                onClick={handleCopy}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <pre
              style={{
                padding: '12px',
                backgroundColor: '#ffffff',
                borderRadius: '6px',
                fontSize: '13px',
                fontFamily: 'monospace',
                color: '#1e293b',
                whiteSpace: 'pre-wrap',
                overflow: 'auto',
                maxHeight: '400px',
                border: '1px solid #e2e8f0',
              }}
            >
              {results.map((r, i) => `${i + 1}. ${r}`).join('\n')}
            </pre>
          </div>
        )}

        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: '12px', fontWeight: 600 }}>📚 Record Type Guide:</h4>
          <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.6' }}>
            <p><strong>A:</strong> IPv4 address</p>
            <p><strong>AAAA:</strong> IPv6 address</p>
            <p><strong>MX:</strong> Mail exchange servers</p>
            <p><strong>CNAME:</strong> Canonical name (alias)</p>
            <p><strong>TXT:</strong> Text records (SPF, DKIM, etc)</p>
            <p><strong>NS:</strong> Nameservers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
