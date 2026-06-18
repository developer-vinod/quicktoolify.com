'use client';
import { useState } from 'react';

export default function TracerouteToolClient() {
  const [host, setHost] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleTrace = async () => {
    if (!host.trim()) {
      setError('Please enter a hostname or IP');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/traceroute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ host: host.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Traceroute failed');
        return;
      }

      setResult(data.trace || 'No data available');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <input
            type="text"
            value={host}
            onChange={(e) => setHost(e.target.value)}
            className="jf-input"
            placeholder="Enter hostname or IP (e.g., google.com)"
            style={{ flex: 1, marginRight: '12px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleTrace()}
          />
          <button onClick={handleTrace} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Tracing...' : 'Start Trace'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {result && (
          <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600 }}>Traceroute Results</h3>
              <button onClick={handleCopy} className="jf-btn jf-btn-small">
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <textarea
              value={result}
              readOnly
              className="jf-textarea"
              style={{ minHeight: '300px', backgroundColor: '#f8fafc', fontFamily: 'monospace', fontSize: '12px' }}
            />
          </div>
        )}

        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 600 }}>What is Traceroute?</h4>
          <p style={{ margin: '0 0 8px 0', fontSize: '11px', color: '#64748b' }}>
            Traceroute shows the network path packets take to reach a destination. Each line represents a hop (router).
          </p>
          <p style={{ margin: '0 0 8px 0', fontSize: '11px', color: '#64748b' }}>
            Useful for: Network debugging, latency analysis, identifying network issues, and understanding connection routing.
          </p>
          <p style={{ margin: '0', fontSize: '11px', color: '#64748b' }}>• TTL: Time To Live (decrements at each hop)</p>
        </div>
      </div>
    </section>
  );
}
