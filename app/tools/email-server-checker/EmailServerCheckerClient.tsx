'use client';
import { useState } from 'react';

export default function EmailServerCheckerClient() {
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!email.trim()) {
      setError('Please enter an email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/email-server-checker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Email validation failed');
        return;
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="uploader-section">
      <div className="jf-wrapper">
        <div className="jf-toolbar">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="jf-input"
            placeholder="Enter email address (e.g., user@example.com)"
            style={{ flex: 1, marginRight: '12px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
          />
          <button onClick={handleCheck} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Checking...' : 'Check Server'}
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
                backgroundColor: result.isValid ? '#d1fae5' : '#fee2e2',
                borderRadius: '6px',
                borderLeft: `3px solid ${result.isValid ? '#10b981' : '#ef4444'}`,
              }}
            >
              <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600, color: result.isValid ? '#059669' : '#dc2626' }}>
                {result.isValid ? '✓ Email Server Valid' : '✗ Email Server Invalid'}
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
                <div>
                  <span style={{ color: '#64748b', fontSize: '11px' }}>Email Address:</span>
                  <p style={{ margin: '4px 0 0 0', fontWeight: 600, wordBreak: 'break-all' }}>{result.email}</p>
                </div>
                <div>
                  <span style={{ color: '#64748b', fontSize: '11px' }}>Domain:</span>
                  <p style={{ margin: '4px 0 0 0', fontWeight: 600 }}>{result.domain}</p>
                </div>
                {result.mxRecords && (
                  <div style={{ gridColumn: '1/-1' }}>
                    <span style={{ color: '#64748b', fontSize: '11px' }}>MX Records Found:</span>
                    <p style={{ margin: '4px 0 0 0', fontWeight: 600 }}>{result.mxRecords} record(s)</p>
                  </div>
                )}
                {result.smtpServer && (
                  <div style={{ gridColumn: '1/-1' }}>
                    <span style={{ color: '#64748b', fontSize: '11px' }}>Primary SMTP Server:</span>
                    <p style={{ margin: '4px 0 0 0', fontWeight: 600, fontFamily: 'monospace' }}>{result.smtpServer}</p>
                  </div>
                )}
              </div>
            </div>

            <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#f8fafc', borderRadius: '6px', fontSize: '11px', color: '#64748b' }}>
              <p style={{ margin: '0 0 8px 0', fontWeight: 600 }}>Email Validation Checks:</p>
              <p style={{ margin: '4px 0' }}>• ✓ Format validation (correct email syntax)</p>
              <p style={{ margin: '4px 0' }}>• ✓ Domain resolution (domain exists)</p>
              <p style={{ margin: '4px 0' }}>• ✓ MX records (mail server configured)</p>
              <p style={{ margin: '4px 0' }}>• ✓ SMTP connectivity (server reachable)</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
