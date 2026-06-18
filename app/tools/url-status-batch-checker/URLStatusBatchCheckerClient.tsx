'use client';
import { useState } from 'react';

export default function URLStatusBatchCheckerClient() {
  const [urls, setUrls] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!urls.trim()) {
      setError('Please paste URLs');
      return;
    }

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const urlList = urls
        .split('\n')
        .map((u) => u.trim())
        .filter((u) => u.length > 0);

      if (urlList.length === 0) {
        setError('No valid URLs found');
        setLoading(false);
        return;
      }

      const scanResults = [];

      for (const url of urlList) {
        try {
          const urlObj = new URL(url.startsWith('http') ? url : `https://${url}`);
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 5000);

          const response = await fetch(urlObj.href, {
            method: 'HEAD',
            signal: controller.signal,
          }).catch(() => ({ status: 0, ok: false, statusText: 'Timeout' }));

          clearTimeout(timeoutId);

          scanResults.push({
            url: url,
            status: response.status || 'Connection Error',
            statusText: response.statusText || 'Failed',
            isUp: response.ok,
            timestamp: new Date().toLocaleTimeString(),
          });
        } catch (err: any) {
          scanResults.push({
            url: url,
            status: 0,
            statusText: 'Error',
            isUp: false,
            error: err.message,
            timestamp: new Date().toLocaleTimeString(),
          });
        }
      }

      setResults(scanResults);
    } finally {
      setLoading(false);
    }
  };

  const upCount = results.filter((r) => r.isUp).length;
  const downCount = results.filter((r) => !r.isUp).length;

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <button onClick={handleCheck} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Checking...' : 'Check All URLs'}
          </button>
          <button
            onClick={() => {
              setUrls('');
              setResults([]);
            }}
            className="jf-btn jf-btn-ghost"
            style={{ marginLeft: '8px' }}
          >
            Clear
          </button>
        </div>

        <div className="jf-editors">
          <div className="jf-editor-col">
            <div className="jf-editor-header">
              <span className="jf-editor-label">URLs (one per line)</span>
              <span className="jf-editor-meta">{urls.split('\n').filter((l) => l.trim()).length} URLs</span>
            </div>
            <textarea
              value={urls}
              onChange={(e) => setUrls(e.target.value)}
              className="jf-textarea"
              placeholder="Paste URLs here (one per line)&#10;google.com&#10;github.com&#10;stackoverflow.com"
              style={{ minHeight: '400px' }}
            />
            {error && <div style={{ marginTop: '8px', color: '#ef4444', fontSize: '12px', fontWeight: 600 }}>⚠️ {error}</div>}
          </div>
        </div>

        {results.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
              <div style={{ padding: '12px', backgroundColor: '#d1fae5', borderRadius: '6px', border: '1px solid #10b981', flex: 1 }}>
                <p style={{ margin: 0, fontSize: '12px', color: '#065f46', fontWeight: 600 }}>Up: {upCount}</p>
              </div>
              <div style={{ padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', border: '1px solid #ef4444', flex: 1 }}>
                <p style={{ margin: 0, fontSize: '12px', color: '#7f1d1d', fontWeight: 600 }}>Down: {downCount}</p>
              </div>
              <div style={{ padding: '12px', backgroundColor: '#f3e8ff', borderRadius: '6px', border: '1px solid #a855f7', flex: 1 }}>
                <p style={{ margin: 0, fontSize: '12px', color: '#5b21b6', fontWeight: 600 }}>Total: {results.length}</p>
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  backgroundColor: '#ffffff',
                  borderRadius: '6px',
                }}
              >
                <thead>
                  <tr style={{ backgroundColor: '#f1f5f9' }}>
                    <th style={{ padding: '12px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#475569' }}>URL</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontWeight: 600, color: '#475569', width: '80px' }}>Code</th>
                    <th style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontWeight: 600, color: '#475569', width: '80px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result, idx) => (
                    <tr key={idx} style={{ borderTop: '1px solid #e2e8f0' }}>
                      <td style={{ padding: '12px', fontSize: '12px' }}>
                        <a href={result.url} target="_blank" rel="noopener noreferrer" style={{ color: '#3b82f6', textDecoration: 'none' }}>
                          {result.url}
                        </a>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontFamily: 'monospace', fontWeight: 600 }}>
                        {result.status}
                      </td>
                      <td style={{ padding: '12px', textAlign: 'center' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '11px',
                            fontWeight: 600,
                            backgroundColor: result.isUp ? '#d1fae5' : '#fee2e2',
                            color: result.isUp ? '#059669' : '#dc2626',
                          }}
                        >
                          {result.isUp ? '✓ UP' : '✗ DOWN'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
