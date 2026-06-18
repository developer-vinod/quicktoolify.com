'use client';
import { useState } from 'react';

export default function WebsiteDowntimeDetectorClient() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!url.trim()) {
      setError('Please enter a website URL');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
      const response = await fetch(`${urlObj.protocol}//${urlObj.hostname}`, {
        method: 'HEAD',
      });

      const status = response.status;
      const isUp = status >= 200 && status < 300;

      setResult({
        url: urlObj.hostname,
        status,
        isUp,
        message: isUp ? 'Website is UP ✓' : `Website returned status ${status}`,
        statusText: response.statusText,
        timestamp: new Date().toLocaleString(),
      });
      setError('');
    } catch (err: any) {
      setResult({
        url: url.trim(),
        isUp: false,
        message: 'Website is DOWN ✗',
        error: err.message,
        timestamp: new Date().toLocaleString(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="jf-input"
            placeholder="Enter website URL (e.g., google.com or https://google.com)"
            style={{ flex: 1, marginRight: '12px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
          />
          <button onClick={handleCheck} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Checking...' : 'Check Status'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {result && (
          <div style={{ marginTop: '20px' }}>
            <div
              style={{
                padding: '16px',
                backgroundColor: result.isUp ? '#d1fae5' : '#fee2e2',
                borderRadius: '6px',
                borderLeft: `3px solid ${result.isUp ? '#10b981' : '#ef4444'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <span style={{ fontSize: '24px' }}>{result.isUp ? '✓' : '✗'}</span>
                <div>
                  <p style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: result.isUp ? '#059669' : '#dc2626' }}>
                    {result.message}
                  </p>
                  <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#64748b' }}>{result.url}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
                {result.status && (
                  <>
                    <div>
                      <span style={{ color: '#64748b' }}>Status Code:</span>
                      <br />
                      <span style={{ fontWeight: 600 }}>{result.status}</span>
                    </div>
                    <div>
                      <span style={{ color: '#64748b' }}>Status Text:</span>
                      <br />
                      <span style={{ fontWeight: 600 }}>{result.statusText}</span>
                    </div>
                  </>
                )}
                <div>
                  <span style={{ color: '#64748b' }}>Checked at:</span>
                  <br />
                  <span style={{ fontWeight: 600, fontSize: '11px' }}>{result.timestamp}</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', fontSize: '11px', color: '#64748b' }}>
              <p style={{ margin: '0 0 8px 0', fontWeight: 600 }}>HTTP Status Codes:</p>
              <p style={{ margin: '4px 0' }}>• 200: OK</p>
              <p style={{ margin: '4px 0' }}>• 301/302: Redirect</p>
              <p style={{ margin: '4px 0' }}>• 404: Not Found</p>
              <p style={{ margin: '4px 0' }}>• 500/502/503: Server Error</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
