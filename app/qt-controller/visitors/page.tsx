'use client';
import { useState, useEffect } from 'react';

interface VisitorStat {
  date: string;
  total_visits: number;
  unique_visitors: number;
  top_pages: Array<{ path: string; count: number }>;
  top_sources: Array<{ source: string; count: number }>;
  devices: { desktop: number; mobile: number; tablet: number };
  countries: Array<{ country: string; count: number }>;
}

interface RecentVisit {
  id: string;
  path: string;
  visitor_id?: string;
  country?: string;
  device_type?: string;
  utm_source?: string;
  utm_medium?: string;
  created_at: string;
}

const PAGE_SIZE = 15;

export default function VisitorsPage() {
  const [stats, setStats]       = useState<VisitorStat | null>(null);
  const [recent, setRecent]     = useState<RecentVisit[]>([]);
  const [loading, setLoading]   = useState(true);
  const [days, setDays]         = useState(7);
  const [error, setError]       = useState('');
  const [tab, setTab]           = useState<'overview'|'recent'|'fingerprint'>('overview');
  const [currentPage, setCurrentPage] = useState(1);

  // Fingerprint stats from sessionStorage of current browser
  const [myFingerprint, setMyFingerprint] = useState<string>('');
  const [fpComponents, setFpComponents]   = useState<Record<string,string>>({});

  useEffect(() => {
    // Show current browser fingerprint
    const cached = sessionStorage.getItem('qt_visitor_id');
    if (cached) setMyFingerprint(cached);

    // Show browser info
    setFpComponents({
      'User Agent':  navigator.userAgent.slice(0, 80) + '...',
      'Language':    navigator.language,
      'Platform':    navigator.platform,
      'Screen':      `${window.screen.width}×${window.screen.height}`,
      'Color Depth': `${window.screen.colorDepth}-bit`,
      'Timezone':    Intl.DateTimeFormat().resolvedOptions().timeZone,
      'Cookies':     navigator.cookieEnabled ? 'Enabled' : 'Disabled',
      'Touch':       navigator.maxTouchPoints > 0 ? `Yes (${navigator.maxTouchPoints} points)` : 'No',
      'Memory':      (navigator as any).deviceMemory ? `${(navigator as any).deviceMemory}GB` : 'Unknown',
      'CPU Cores':   navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : 'Unknown',
      'Connection':  (navigator as any).connection?.effectiveType || 'Unknown',
    });
  }, []);

  useEffect(() => { loadStats(); }, [days]);

  async function loadStats() {
    setLoading(true); setError('');
    try {
      // Use same-origin credentials — works because visitors page is on same domain
      const r = await fetch(`/api/admin/traffic?days=${days}`, {
        credentials: 'same-origin',
      });
      if (r.status === 401) {
        setError('Session expired — please logout and login again');
        setLoading(false);
        return;
      }
      if (r.status === 404) {
        setError('Access denied — make sure you are logged in');
        setLoading(false);
        return;
      }
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      if (d.stats) setStats(d.stats);
      if (d.logs)  setRecent(d.logs.slice(0, 100));
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  // Compute unique visitors from fingerprint IDs
  const uniqueByFingerprint = [...new Set(recent.filter(r => r.visitor_id).map(r => r.visitor_id))].length;
  const totalWithFp = recent.filter(r => r.visitor_id).length;
  const fpCoverage  = recent.length ? Math.round((totalWithFp / recent.length) * 100) : 0;

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6fb', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', padding: 24 }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href="/qt-controller" style={{ color: '#6b7280', textDecoration: 'none', fontSize: 13 }}>← Admin</a>
            <span style={{ color: '#d1d5db' }}>/</span>
            <h1 style={{ fontSize: 20, fontWeight: 800, color: '#111827', margin: 0 }}>👆 Visitor Analytics</h1>
          </div>
          <p style={{ color: '#94a3b8', fontSize: 12, margin: '4px 0 0' }}>FingerprintJS unique visitor tracking</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {[1,7,30].map(d => (
            <button key={d} onClick={() => setDays(d)}
              style={{ padding: '6px 14px', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 600,
                background: days === d ? '#6366f1' : '#fff', color: days === d ? '#fff' : '#6b7280',
                border: days === d ? '1px solid #6366f1' : '1px solid #e5e7eb' }}>
              {d}d
            </button>
          ))}
          <button onClick={loadStats} style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#fff', cursor: 'pointer', fontSize: 12 }}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {error && <div style={{ padding: 12, background: '#fee2e2', borderRadius: 8, color: '#dc2626', marginBottom: 16, fontSize: 13 }}>⚠️ {error}</div>}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 20, background: '#fff', borderRadius: 10, padding: 4, border: '1px solid #e5e7eb', width: 'fit-content' }}>
        {(['overview','recent','fingerprint'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ padding: '7px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
              background: tab === t ? '#6366f1' : 'transparent', color: tab === t ? '#fff' : '#6b7280' }}>
            {t === 'overview' ? '📊 Overview' : t === 'recent' ? '🕐 Recent Visits' : '🔏 My Fingerprint'}
          </button>
        ))}
      </div>

      {/* ── OVERVIEW TAB ── */}
      {tab === 'overview' && (
        <>
          {/* Stats cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 20 }}>
            {[
              { icon: '👥', label: 'Total Visits',      value: loading ? '…' : (stats?.total_visits ?? recent.length),   color: '#6366f1', bg: '#eef2ff' },
              { icon: '🔏', label: 'Unique (FP)',        value: loading ? '…' : uniqueByFingerprint,                       color: '#16a34a', bg: '#f0fdf4' },
              { icon: '📱', label: 'FP Coverage',        value: loading ? '…' : `${fpCoverage}%`,                         color: '#f59e0b', bg: '#fffbeb' },
              { icon: '📄', label: 'Pages Tracked',      value: loading ? '…' : new Set(recent.map(r=>r.path)).size,      color: '#0891b2', bg: '#ecfeff' },
              { icon: '🌍', label: 'Countries',          value: loading ? '…' : new Set(recent.filter(r=>r.country).map(r=>r.country)).size, color: '#7c3aed', bg: '#f5f3ff' },
              { icon: '📡', label: 'Organic Traffic',    value: loading ? '…' : recent.filter(r=>r.utm_medium==='organic').length, color: '#dc2626', bg: '#fff1f2' },
            ].map(s => (
              <div key={s.label} style={{ background: s.bg, borderRadius: 12, padding: '14px 16px', textAlign: 'center' }}>
                <div style={{ fontSize: 24 }}>{s.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.value}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Top Pages + Sources */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            {/* Top Pages */}
            <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: '#111827' }}>📄 Top Pages</h3>
              {(() => {
                const pageCounts: Record<string, number> = {};
                recent.forEach(r => { pageCounts[r.path] = (pageCounts[r.path] || 0) + 1; });
                return Object.entries(pageCounts).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([path, count]) => (
                  <div key={path} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: 12 }}>
                    <span style={{ color: '#374151', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '70%' }}>{path}</span>
                    <span style={{ fontWeight: 700, color: '#6366f1', flexShrink: 0 }}>{count}</span>
                  </div>
                ));
              })()}
            </div>

            {/* Traffic Sources */}
            <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: '#111827' }}>📡 Traffic Sources</h3>
              {(() => {
                const srcCounts: Record<string, number> = {};
                recent.forEach(r => {
                  const src = r.utm_medium || 'direct';
                  srcCounts[src] = (srcCounts[src] || 0) + 1;
                });
                const total = Object.values(srcCounts).reduce((a,b)=>a+b,0);
                const colors: Record<string,string> = { direct:'#6366f1', organic:'#16a34a', social:'#f59e0b', referral:'#0891b2', email:'#dc2626' };
                return Object.entries(srcCounts).sort((a,b)=>b[1]-a[1]).map(([src, count]) => (
                  <div key={src} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                      <span style={{ fontWeight: 600, color: '#374151', textTransform: 'capitalize' }}>{src}</span>
                      <span style={{ color: '#94a3b8' }}>{count} ({total ? Math.round(count/total*100) : 0}%)</span>
                    </div>
                    <div style={{ height: 4, background: '#f1f5f9', borderRadius: 2 }}>
                      <div style={{ height: '100%', width: `${total ? (count/total)*100 : 0}%`, background: colors[src] || '#94a3b8', borderRadius: 2, transition: 'width 0.5s ease' }}/>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>

          {/* Device + Country */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>📱 Devices</h3>
              {(() => {
                const devCounts: Record<string,number> = {};
                recent.forEach(r => { const d = r.device_type || 'desktop'; devCounts[d] = (devCounts[d]||0)+1; });
                const icons: Record<string,string> = { desktop:'🖥️', mobile:'📱', tablet:'📟' };
                return Object.entries(devCounts).sort((a,b)=>b[1]-a[1]).map(([dev,count]) => (
                  <div key={dev} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', borderBottom:'1px solid #f1f5f9', fontSize:12 }}>
                    <span>{icons[dev]||'📲'} {dev}</span>
                    <span style={{ fontWeight:700, color:'#6366f1' }}>{count}</span>
                  </div>
                ));
              })()}
            </div>
            <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>🌍 Countries</h3>
              {(() => {
                const cCounts: Record<string,number> = {};
                recent.forEach(r => { if(r.country) cCounts[r.country]=(cCounts[r.country]||0)+1; });
                return Object.entries(cCounts).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([c,count]) => (
                  <div key={c} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', borderBottom:'1px solid #f1f5f9', fontSize:12 }}>
                    <span>🌐 {c}</span>
                    <span style={{ fontWeight:700, color:'#6366f1' }}>{count}</span>
                  </div>
                ));
              })()}
            </div>
          </div>
        </>
      )}

      {/* ── RECENT VISITS TAB ── */}
      {tab === 'recent' && (() => {
        const totalPages = Math.ceil(recent.length / PAGE_SIZE);
        const paginated  = recent.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

        return (
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          {/* Header */}
          <div style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>
              Recent Visits ({recent.length}) · Page {currentPage}/{totalPages}
            </span>
            <span style={{ fontSize: 11, color: '#94a3b8' }}>{totalWithFp} with Fingerprint ID</span>
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ background: '#f8fafc' }}>
                  {['Time','Page','Fingerprint ID','Country','Device','Source'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: 'left', color: '#94a3b8', fontWeight: 600, fontSize: 11, borderBottom: '1px solid #e5e7eb' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.map((visit, i) => (
                  <tr key={visit.id || i} style={{ borderBottom: '1px solid #f8fafc' }}
                    onMouseEnter={e => (e.currentTarget as HTMLTableRowElement).style.background = '#f8fafc'}
                    onMouseLeave={e => (e.currentTarget as HTMLTableRowElement).style.background = ''}>
                    <td style={{ padding: '7px 12px', color: '#94a3b8', whiteSpace: 'nowrap' }}>
                      {new Date(visit.created_at).toLocaleTimeString()}
                    </td>
                    <td style={{ padding: '7px 12px', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#374151' }}>
                      {visit.path}
                    </td>
                    <td style={{ padding: '7px 12px', fontFamily: 'monospace', fontSize: 10, color: visit.visitor_id ? '#6366f1' : '#d1d5db' }}>
                      {visit.visitor_id ? `${visit.visitor_id.slice(0,16)}…` : '—'}
                    </td>
                    <td style={{ padding: '7px 12px', color: '#374151' }}>{visit.country || '—'}</td>
                    <td style={{ padding: '7px 12px', color: '#374151' }}>{visit.device_type || '—'}</td>
                    <td style={{ padding: '7px 12px' }}>
                      <span style={{ padding: '2px 8px', borderRadius: 20, fontSize: 10, fontWeight: 600,
                        background: visit.utm_medium === 'organic' ? '#f0fdf4' : visit.utm_medium === 'social' ? '#fffbeb' : '#f1f5f9',
                        color: visit.utm_medium === 'organic' ? '#16a34a' : visit.utm_medium === 'social' ? '#d97706' : '#64748b' }}>
                        {visit.utm_source || visit.utm_medium || 'direct'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ padding: '12px 16px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontSize: 11, color: '#94a3b8' }}>
                Showing {(currentPage-1)*PAGE_SIZE+1}–{Math.min(currentPage*PAGE_SIZE, recent.length)} of {recent.length}
              </span>
              <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                {/* First */}
                <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}
                  style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#fff', cursor: currentPage===1?'default':'pointer', fontSize: 11, color: currentPage===1?'#d1d5db':'#374151' }}>
                  «
                </button>
                {/* Prev */}
                <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1}
                  style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#fff', cursor: currentPage===1?'default':'pointer', fontSize: 11, color: currentPage===1?'#d1d5db':'#374151' }}>
                  ‹ Prev
                </button>
                {/* Page numbers */}
                {Array.from({length: Math.min(5, totalPages)}, (_, idx) => {
                  let page: number;
                  if (totalPages <= 5) {
                    page = idx + 1;
                  } else if (currentPage <= 3) {
                    page = idx + 1;
                  } else if (currentPage >= totalPages - 2) {
                    page = totalPages - 4 + idx;
                  } else {
                    page = currentPage - 2 + idx;
                  }
                  return (
                    <button key={page} onClick={() => setCurrentPage(page)}
                      style={{ padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                        border: 'none',
                        background: currentPage === page ? '#6366f1' : '#f8fafc',
                        color: currentPage === page ? '#fff' : '#374151' }}>
                      {page}
                    </button>
                  );
                })}
                {/* Next */}
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages}
                  style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#fff', cursor: currentPage===totalPages?'default':'pointer', fontSize: 11, color: currentPage===totalPages?'#d1d5db':'#374151' }}>
                  Next ›
                </button>
                {/* Last */}
                <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}
                  style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#fff', cursor: currentPage===totalPages?'default':'pointer', fontSize: 11, color: currentPage===totalPages?'#d1d5db':'#374151' }}>
                  »
                </button>
              </div>
            </div>
          )}
        </div>
        );
      })()}

      {/* ── MY FINGERPRINT TAB ── */}
      {tab === 'fingerprint' && (
        <div style={{ maxWidth: 600 }}>
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>🔏 Your Browser Fingerprint</h3>
            <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 16 }}>This is how FingerprintJS identifies your browser — no login needed</p>

            <div style={{ padding: '12px 16px', background: '#f5f3ff', borderRadius: 8, border: '1px solid #c4b5fd', marginBottom: 16, fontFamily: 'monospace', fontSize: 13, wordBreak: 'break-all', color: '#6d28d9' }}>
              {myFingerprint || <span style={{ color: '#94a3b8' }}>Not generated yet — visit any tool page first</span>}
            </div>

            <h4 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: '#374151' }}>Browser Signals Used</h4>
            <div style={{ display: 'grid', gap: 6 }}>
              {Object.entries(fpComponents).map(([key, val]) => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 12px', background: '#f8fafc', borderRadius: 6, fontSize: 12 }}>
                  <span style={{ fontWeight: 600, color: '#64748b' }}>{key}</span>
                  <span style={{ color: '#374151', maxWidth: '55%', textAlign: 'right', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#eff6ff', borderRadius: 12, border: '1px solid #bfdbfe', padding: 16, fontSize: 12, color: '#1e40af' }}>
            <h4 style={{ fontWeight: 700, marginBottom: 8 }}>How it works</h4>
            <p>FingerprintJS combines 50+ browser signals to create a unique hash. Same browser = same ID, even after clearing cookies.</p>
            <ul style={{ marginTop: 8, paddingLeft: 16 }}>
              <li>✅ No cookies needed</li>
              <li>✅ Works with ad blockers (mostly)</li>
              <li>✅ Persists across sessions</li>
              <li>✅ 99.5% accurate on desktop</li>
              <li>⚠️ Less accurate on mobile (shared IPs)</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
