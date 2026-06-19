'use client';
import { useState } from 'react';

export default function HttpStatusCheckerClient() {
  const [url, setUrl] = useState('');
  const [statusCode, setStatusCode] = useState('');
  const [statusText, setStatusText] = useState('');
  const [headers, setHeaders] = useState<Record<string, string>>({});
  const [responseTime, setResponseTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    setLoading(true);
    setError('');
    setStatusCode('');
    setStatusText('');
    setHeaders({});
    setResponseTime('');

    try {
      const startTime = Date.now();
      const urlObj = new URL(url.includes('://') ? url : `https://${url}`);

      const response = await fetch(urlObj.toString(), { method: 'HEAD' }).catch(() => null);

      if (!response) {
        setError('Failed to check URL. Check domain and try again.');
        setLoading(false);
        return;
      }

      const responseTime = Date.now() - startTime;
      setStatusCode(String(response.status));
      setStatusText(response.statusText || 'OK');
      setResponseTime(`${responseTime}ms`);

      const headerObj: Record<string, string> = {};
      response.headers.forEach((value, key) => {
        headerObj[key] = value;
      });
      setHeaders(headerObj);
    } catch (err: any) {
      setError(err.message || 'Check failed');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (code: string) => {
    if (!code) return '#64748b';
    const num = parseInt(code);
    if (num >= 200 && num < 300) return '#10b981';
    if (num >= 300 && num < 400) return '#f59e0b';
    if (num >= 400 && num < 500) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="jf-toolbar">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter URL (e.g., google.com or https://example.com)"
            className="jf-input"
            onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
            style={{ flex: 1 }}
          />
          <button
            onClick={handleCheck}
            disabled={loading}
            className="jf-btn jf-btn-primary"
          >
            {loading ? 'Checking...' : 'Check Status'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {statusCode && (
          <div style={{ marginTop: '20px' }}>
            <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    fontSize: '32px',
                    fontWeight: 'bold',
                    color: getStatusColor(statusCode),
                    minWidth: '60px',
                  }}
                >
                  {statusCode}
                </div>
                <div>
                  <p style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: 600 }}>{statusText}</p>
                  <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Response time: {responseTime}</p>
                </div>
              </div>
            </div>

            {Object.keys(headers).length > 0 && (
              <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px' }}>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Response Headers:</h3>
                <div style={{ fontSize: '11px', fontFamily: 'monospace', maxHeight: '300px', overflow: 'auto' }}>
                  {Object.entries(headers).map(([key, value]) => (
                    <div key={key} style={{ margin: '6px 0', padding: '6px', backgroundColor: '#ffffff', borderRadius: '3px' }}>
                      <strong>{key}:</strong> {String(value).substring(0, 100)}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: '12px', fontWeight: 600 }}>📊 Status Code Guide:</h4>
          <div style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.6' }}>
            <p><strong style={{ color: '#10b981' }}>2xx:</strong> Success (200 OK, 201 Created)</p>
            <p><strong style={{ color: '#f59e0b' }}>3xx:</strong> Redirect (301 Moved, 302 Found)</p>
            <p><strong style={{ color: '#f97316' }}>4xx:</strong> Client Error (404 Not Found, 403 Forbidden)</p>
            <p><strong style={{ color: '#ef4444' }}>5xx:</strong> Server Error (500 Internal, 503 Unavailable)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
