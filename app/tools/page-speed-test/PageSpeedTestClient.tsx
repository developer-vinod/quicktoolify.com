'use client';
import { useState } from 'react';

interface CoreWebVital {
  metric: string;
  abbr: string;
  value: string;
  score: number;
  status: 'good' | 'needs-improvement' | 'poor';
  description: string;
}

interface PSIResult {
  url: string;
  performance: number;
  accessibility: number;
  seo: number;
  bestPractices: number;
  vitals: CoreWebVital[];
  loadTime: string;
  pageSize: string;
  requests: number;
  opportunities: string[];
}

function statusColor(s: 'good' | 'needs-improvement' | 'poor') {
  return s === 'good' ? '#16a34a' : s === 'needs-improvement' ? '#d97706' : '#dc2626';
}

function scoreColor(n: number) {
  return n >= 90 ? '#16a34a' : n >= 50 ? '#d97706' : '#dc2626';
}

function ScoreCircle({ score, label }: { score: number; label: string }) {
  const r = 28, circ = 2 * Math.PI * r;
  const dash = circ - (score / 100) * circ;
  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r={r} fill="none" stroke="#e5e7eb" strokeWidth="6"/>
        <circle cx="36" cy="36" r={r} fill="none" stroke={scoreColor(score)} strokeWidth="6"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={dash}
          transform="rotate(-90 36 36)" style={{ transition: 'stroke-dashoffset 0.6s ease' }}/>
        <text x="36" y="40" textAnchor="middle" fontSize="15" fontWeight="700" fill={scoreColor(score)}>{score}</text>
      </svg>
      <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{label}</div>
    </div>
  );
}

export default function PageSpeedTestClient() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PSIResult | null>(null);
  const [error, setError] = useState('');
  const [strategy, setStrategy] = useState<'mobile' | 'desktop'>('mobile');

  const handleTest = async () => {
    if (!url.trim()) { setError('Please enter a website URL'); return; }
    setLoading(true); setError(''); setResult(null);

    try {
      const cleanUrl = url.startsWith('http') ? url : `https://${url}`;
      const res = await fetch(`/api/page-speed?url=${encodeURIComponent(cleanUrl)}&strategy=${strategy}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to test');
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Failed to test. Check the URL and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="uploader-wrapper">
      <div className="uploader-section">
        {/* URL Input */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <input
            type="text" value={url}
            onChange={e => setUrl(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleTest()}
            placeholder="Enter website URL (e.g., example.com)"
            className="jf-input" style={{ flex: 1, minWidth: 200 }}
          />
          <select value={strategy} onChange={e => setStrategy(e.target.value as any)}
            className="jf-input" style={{ width: 110 }}>
            <option value="mobile">📱 Mobile</option>
            <option value="desktop">🖥️ Desktop</option>
          </select>
          <button onClick={handleTest} disabled={loading} className="jf-btn jf-btn-primary">
            {loading ? '⏳ Testing...' : '🚀 Test Speed'}
          </button>
        </div>

        {error && (
          <div style={{ padding: 12, background: '#fee2e2', borderRadius: 8, borderLeft: '3px solid #ef4444', marginBottom: 12 }}>
            <p style={{ margin: 0, color: '#dc2626', fontSize: 14 }}>⚠️ {error}</p>
          </div>
        )}

        {loading && (
          <div style={{ textAlign: 'center', padding: 40, color: '#64748b' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>⚡</div>
            <p>Running real Google PageSpeed Insights test...</p>
            <p style={{ fontSize: 12 }}>This takes 10-20 seconds</p>
          </div>
        )}

        {result && (
          <>
            {/* Score Cards */}
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24, padding: '20px', background: '#f8fafc', borderRadius: 12 }}>
              <ScoreCircle score={result.performance} label="Performance" />
              <ScoreCircle score={result.accessibility} label="Accessibility" />
              <ScoreCircle score={result.seo} label="SEO" />
              <ScoreCircle score={result.bestPractices} label="Best Practices" />
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, marginBottom: 20 }}>
              {[
                { label: 'Load Time', value: result.loadTime, icon: '⏱️' },
                { label: 'Page Size', value: result.pageSize, icon: '📦' },
                { label: 'Requests', value: String(result.requests), icon: '🔗' },
              ].map(s => (
                <div key={s.label} style={{ padding: 12, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: 20 }}>{s.icon}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Core Web Vitals */}
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Core Web Vitals</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
              {result.vitals.map(v => (
                <div key={v.abbr} style={{ padding: '12px 16px', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{v.metric}</span>
                    <span style={{ fontSize: 11, color: '#94a3b8', marginLeft: 6 }}>{v.description}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{v.value}</span>
                    <span style={{ padding: '2px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: statusColor(v.status) + '20', color: statusColor(v.status) }}>
                      {v.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Opportunities */}
            {result.opportunities.length > 0 && (
              <>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>💡 Improvement Opportunities</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {result.opportunities.map((o, i) => (
                    <div key={i} style={{ padding: '10px 14px', background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 8, fontSize: 13 }}>
                      ⚡ {o}
                    </div>
                  ))}
                </div>
              </>
            )}

            <div style={{ marginTop: 16, padding: 10, background: '#f0fdf4', borderRadius: 8, fontSize: 11, color: '#16a34a' }}>
              ✅ Powered by real Google PageSpeed Insights API · Tested: {result.url}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
