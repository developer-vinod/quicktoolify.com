'use client';
import { useState } from 'react';

export default function IPWHOISLookupClient() {
  const [domain, setDomain] = useState('');
  const [whoisData, setWhoisData] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleLookup = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain name or IP address');
      return;
    }

    setLoading(true);
    setError('');
    setWhoisData('');

    try {
      const response = await fetch('/api/whois-lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: domain.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to get WHOIS data');
        return;
      }

      setWhoisData(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(whoisData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="jf-input"
            placeholder="Enter domain or IP address (e.g., google.com, 8.8.8.8)"
            style={{ flex: 1, marginRight: '12px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleLookup()}
          />
          <button onClick={handleLookup} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Searching...' : 'Lookup WHOIS'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {whoisData && (
          <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>WHOIS Information</h3>
              <button onClick={handleCopy} className="jf-btn jf-btn-small">
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <textarea
              value={whoisData}
              readOnly
              className="jf-textarea"
              style={{ minHeight: '400px', backgroundColor: '#f8fafc', fontFamily: 'monospace', fontSize: '12px' }}
            />
          </div>
        )}

        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>Supported Inputs:</h4>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Domain names: google.com, example.org</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• IPv4 addresses: 8.8.8.8, 1.1.1.1</p>
          <p style={{ margin: '4px 0', fontSize: '11px', color: '#64748b' }}>• Return: Registrar, Owner, Creation Date, Status</p>
        </div>
      </div>
    </section>
  );
}
