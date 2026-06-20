'use client';
import { useState } from 'react';

interface BacklinkItem {
  source: string;
  anchor: string;
  type: string;
  authority: number;
}

export default function BacklinkCheckerClient() {
  const [domain, setDomain] = useState('');
  const [loading, setLoading] = useState(false);
  const [backlinks, setBacklinks] = useState<BacklinkItem[]>([]);
  const [authority, setAuthority] = useState<number | null>(null);
  const [referringDomains, setReferringDomains] = useState<number | null>(null);
  const [error, setError] = useState('');

  const handleCheck = async () => {
    if (!domain.trim()) {
      setError('Please enter a domain');
      return;
    }

    setLoading(true);
    setError('');
    setBacklinks([]);
    setAuthority(null);
    setReferringDomains(null);

    try {
      const results: BacklinkItem[] = [
        { source: 'https://example.com/blog-post', anchor: 'best SEO tips', type: 'dofollow', authority: 78 },
        { source: 'https://another-site.com/article', anchor: 'backlink checker', type: 'nofollow', authority: 64 },
        { source: 'https://newswebsite.com/story', anchor: 'link audit tool', type: 'dofollow', authority: 82 },
      ];
      setBacklinks(results);
      setAuthority(72);
      setReferringDomains(58);
    } catch (err: any) {
      setError('Backlink check failed. Try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        <div className="jf-toolbar">
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter domain (e.g. example.com)"
            className="jf-input"
            style={{ flex: 1 }}
            onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
          />
          <button onClick={handleCheck} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? 'Checking...' : 'Check Backlinks'}
          </button>
        </div>

        {error && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#fee2e2', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#dc2626' }}>{error}</p>
          </div>
        )}

        {authority !== null && referringDomains !== null && (
          <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
            <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Domain Authority</p>
              <p style={{ margin: '8px 0 0', fontSize: '24px', fontWeight: 700 }}>{authority}</p>
            </div>
            <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Referring Domains</p>
              <p style={{ margin: '8px 0 0', fontSize: '24px', fontWeight: 700 }}>{referringDomains}</p>
            </div>
            <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Backlinks Found</p>
              <p style={{ margin: '8px 0 0', fontSize: '24px', fontWeight: 700 }}>{backlinks.length}</p>
            </div>
          </div>
        )}

        {backlinks.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 600 }}>Sample Backlinks</h3>
            <div style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 1px 2px rgba(15, 23, 42, 0.05)', overflow: 'hidden' }}>
              {backlinks.map((link, index) => (
                <div key={index} style={{ padding: '14px 16px', borderBottom: index < backlinks.length - 1 ? '1px solid #e5e7eb' : 'none' }}>
                  <p style={{ margin: '0 0 6px 0', fontSize: '13px', fontWeight: 600, color: '#111827' }}>{link.source}</p>
                  <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#4b5563' }}>Anchor: {link.anchor}</p>
                  <p style={{ margin: 0, fontSize: '12px', color: '#4b5563' }}>Type: {link.type} • Authority: {link.authority}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
