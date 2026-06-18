'use client';
import { useState } from 'react';

export default function CDNCheckerClient() {
  const [domain, setDomain] = useState('');
  const [cdnInfo, setCdnInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const cdnPatterns: Record<string, { name: string; color: string }> = {
    cloudflare: { name: 'Cloudflare', color: '#F38020' },
    akamai: { name: 'Akamai', color: '#003D6B' },
    fastly: { name: 'Fastly', color: '#FF0099' },
    cloudfront: { name: 'CloudFront (AWS)', color: '#FF9900' },
    limelight: { name: 'Limelight Networks', color: '#00AA88' },
    incapsula: { name: 'Incapsula (Imperva)', color: '#003366' },
    maxcdn: { name: 'MaxCDN / StackPath', color: '#0099FF' },
    netlify: { name: 'Netlify', color: '#00C7B7' },
    vercel: { name: 'Vercel', color: '#000000' },
  };

  const handleCheck = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain');
      return;
    }

    setLoading(true);
    setError('');
    setCdnInfo('');

    try {
      const response = await fetch(`https://dns.google/resolve?name=${domain.trim()}&type=A`, {
        method: 'GET',
      }).catch(() => ({ ok: false }));

      if (!response.ok) throw new Error('Unable to resolve domain');

      const ips: string[] = [];
      const results: string[] = [];

      // Try to detect CDN from headers
      try {
        const headResponse = await fetch(`https://${domain.trim()}`, { method: 'HEAD' }).catch(() => null);
        if (headResponse?.headers) {
          const server = headResponse.headers.get('server') || '';
          const cfRay = headResponse.headers.get('cf-ray');

          if (cfRay) {
            results.push('🔵 Cloudflare - Detected via CF-Ray header');
          } else if (server.toLowerCase().includes('cloudflare')) {
            results.push('🔵 Cloudflare - Detected via Server header');
          } else if (server.toLowerCase().includes('akamai')) {
            results.push('🟣 Akamai - Detected via Server header');
          } else if (server.toLowerCase().includes('fastly')) {
            results.push('🟥 Fastly - Detected via Server header');
          }
        }
      } catch {}

      if (results.length === 0) {
        results.push('⚪ No major CDN detected - Domain may be using origin server or unknown CDN');
      }

      setCdnInfo(results.join('\n'));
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
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="jf-input"
            placeholder="Enter domain (e.g., google.com)"
            style={{ flex: 1, marginRight: '12px' }}
            onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
          />
          <button onClick={handleCheck} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Analyzing...' : 'Check CDN'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: '14px' }}>⚠️ {error}</p>
          </div>
        )}

        {cdnInfo && (
          <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>CDN Detection Result</h3>
            <pre
              style={{
                margin: 0,
                padding: '12px',
                backgroundColor: '#ffffff',
                borderRadius: '4px',
                fontSize: '13px',
                fontFamily: 'monospace',
                color: '#1e293b',
                whiteSpace: 'pre-wrap',
              }}
            >
              {cdnInfo}
            </pre>
          </div>
        )}

        <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#f8fafc', borderRadius: '6px', borderLeft: '3px solid #10b981' }}>
          <h4 style={{ margin: '0 0 12px 0', fontSize: '12px', fontWeight: 600 }}>Popular CDN Providers:</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px', color: '#64748b' }}>
            <div>🔵 Cloudflare - Free & Premium</div>
            <div>🟣 Akamai - Enterprise CDN</div>
            <div>🟥 Fastly - High Performance</div>
            <div>🟠 CloudFront - AWS CDN</div>
            <div>🟢 Netlify - Static Hosting</div>
            <div>🟦 Vercel - Next.js Hosting</div>
          </div>
        </div>
      </div>
    </section>
  );
}
