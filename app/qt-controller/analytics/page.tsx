'use client';
import { useState, useEffect } from 'react';

interface TrafficStats {
  total_visits: number;
  unique_visitors: number;
  unique_fingerprints: number;
  avg_per_day: number;
  top_pages: Array<{ path: string; count: number }>;
  top_sources: Array<{ utm_source: string; count: number }>;
  top_countries: Array<{ country: string; count: number }>;
  devices: Array<{ device_type: string; count: number }>;
  hourly: Array<{ hour: number; count: number }>;
  daily: Array<{ date: string; count: number }>;
  bot_blocked: number;
  real_users: number;
}

interface TrafficLog {
  id: string; path: string; referer: string; country: string;
  device_type: string; utm_source: string; utm_medium: string;
  visitor_id?: string; created_at: string; ip?: string;
}

function StatCard({ icon, label, value, sub, color }: { icon: string; label: string; value: string | number; sub?: string; color: string }) {
  return (
    <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '20px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
          {icon}
        </div>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#111827' }}>{value}</div>
          <div style={{ fontSize: 12, color: '#6b7280', fontWeight: 500 }}>{label}</div>
          {sub && <div style={{ fontSize: 11, color: color, marginTop: 2 }}>{sub}</div>}
        </div>
      </div>
    </div>
  );
}

function MiniBar({ items, labelKey, valueKey, color }: { items: any[]; labelKey: string; valueKey: string; color: string }) {
  if (!items?.length) return <div style={{ color: '#94a3b8', fontSize: 13, padding: '12px 0' }}>No data yet</div>;
  const max = Math.max(...items.map(i => i[valueKey]));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.slice(0, 8).map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ fontSize: 12, color: '#374151', width: 140, flexShrink: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {item[labelKey] || '(direct)'}
          </div>
          <div style={{ flex: 1, background: '#f1f5f9', borderRadius: 4, height: 8, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: color, borderRadius: 4, width: `${(item[valueKey] / max) * 100}%`, transition: 'width 0.5s ease' }}/>
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#374151', width: 32, textAlign: 'right', flexShrink: 0 }}>
            {item[valueKey]}
          </div>
        </div>
      ))}
    </div>
  );
}

function DailyChart({ data }: { data: Array<{ date: string; count: number }> }) {
  if (!data?.length) return <div style={{ color: '#94a3b8', fontSize: 13 }}>No data</div>;
  const max = Math.max(...data.map(d => d.count), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 80, padding: '0 4px' }}>
      {data.slice(-14).map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <div title={`${d.date}: ${d.count} visits`} style={{
            width: '100%', borderRadius: '3px 3px 0 0',
            background: `linear-gradient(180deg, #6366f1, #818cf8)`,
            height: `${Math.max(4, (d.count / max) * 72)}px`,
            transition: 'height 0.5s ease', cursor: 'pointer',
          }}/>
          <div style={{ fontSize: 9, color: '#94a3b8', transform: 'rotate(-45deg)', transformOrigin: 'right', whiteSpace: 'nowrap' }}>
            {d.date.slice(5)}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  const [stats, setStats]       = useState<TrafficStats | null>(null);
  const [logs, setLogs]         = useState<TrafficLog[]>([]);
  const [loading, setLoading]   = useState(true);
  const [days, setDays]         = useState(7);
  const [tab, setTab]           = useState<'overview'|'visitors'|'pages'|'realtime'>('overview');
  const [realtimeLogs, setRealtimeLogs] = useState<TrafficLog[]>([]);
  const [rtLoading, setRtLoading] = useState(false);
  const [liveCount, setLiveCount] = useState(0);

  async function loadData() {
    setLoading(true);
    try {
      const r = await fetch(`/api/admin/traffic?days=${days}`, { credentials: 'same-origin' });
      const d = await r.json();
      if (d.stats) setStats(d.stats);
      if (d.logs) setLogs(d.logs.slice(0, 100));
    } catch {}
    setLoading(false);
  }

  async function loadRealtime() {
    setRtLoading(true);
    try {
      const r = await fetch('/api/admin/traffic?days=1', { credentials: 'same-origin' });
      const d = await r.json();
      if (d.logs) setRealtimeLogs(d.logs.slice(0, 50));
      // Count visitors in last 30 min
      const now = Date.now();
      const recent = (d.logs || []).filter((l: TrafficLog) =>
        now - new Date(l.created_at).getTime() < 30 * 60 * 1000
      );
      setLiveCount(recent.length);
    } catch {}
    setRtLoading(false);
  }

  useEffect(() => { loadData(); }, [days]);
  useEffect(() => { if (tab === 'realtime') loadRealtime(); }, [tab]);

  // Auto-refresh realtime every 60s
  useEffect(() => {
    if (tab !== 'realtime') return;
    const interval = setInterval(loadRealtime, 60000);
    return () => clearInterval(interval);
  }, [tab]);

  const fpCount = stats?.unique_fingerprints || 0;
  const fpAccuracy = stats?.unique_visitors
    ? Math.round((fpCount / stats.unique_visitors) * 100)
    : 0;

  return (
    <div style={{ padding: '24px 32px', background: '#f4f6fb', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: '#111827', margin: 0 }}>📊 Analytics Dashboard</h1>
          <p style={{ color: '#6b7280', fontSize: 13, margin: '4px 0 0' }}>
            Visitor tracking with FingerprintJS · Real unique IDs · Bot filtered
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {[7,14,30].map(d => (
            <button key={d} onClick={() => setDays(d)}
              style={{ padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                background: days === d ? '#6366f1' : '#fff', color: days === d ? '#fff' : '#6b7280',
                border: days === d ? 'none' : '1px solid #e5e7eb' }}>
              {d}d
            </button>
          ))}
          <button onClick={loadData} style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#fff', cursor: 'pointer', fontSize: 13, color: '#6b7280' }}>
            🔄 Refresh
          </button>
          <a href="/qt-controller" style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#fff', fontSize: 13, color: '#6b7280', textDecoration: 'none' }}>
            ← Admin
          </a>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#6b7280' }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
          <p>Loading analytics...</p>
        </div>
      ) : (
        <>
          {/* Stats cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 24 }}>
            <StatCard icon="👥" label="Total Visits" value={stats?.total_visits?.toLocaleString() || '0'} sub={`Last ${days} days`} color="#6366f1"/>
            <StatCard icon="🦷" label="Unique Visitors (UA)" value={stats?.unique_visitors?.toLocaleString() || '0'} sub="By user agent" color="#f59e0b"/>
            <StatCard icon="🔍" label="Fingerprint IDs" value={fpCount.toLocaleString()} sub={`${fpAccuracy}% coverage`} color="#10b981"/>
            <StatCard icon="🤖" label="Bots Blocked" value={stats?.bot_blocked?.toLocaleString() || '0'} sub="Filtered out" color="#ef4444"/>
            <StatCard icon="📈" label="Avg / Day" value={stats?.avg_per_day?.toFixed(1) || '0'} sub="Real users only" color="#8b5cf6"/>
            <StatCard icon="✅" label="Real Users" value={stats?.real_users?.toLocaleString() || '0'} sub="Human traffic" color="#16a34a"/>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 2, marginBottom: 20, background: '#fff', borderRadius: 10, padding: 4, border: '1px solid #e5e7eb', width: 'fit-content' }}>
            {[
              {id:'overview', label:'📊 Overview'},
              {id:'pages',    label:'📄 Top Pages'},
              {id:'visitors', label:'🔍 Visitor IDs'},
              {id:'realtime', label:'⚡ Realtime'},
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id as any)}
                style={{ padding: '7px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600,
                  background: tab === t.id ? '#6366f1' : 'transparent', color: tab === t.id ? '#fff' : '#6b7280' }}>
                {t.label}
              </button>
            ))}
          </div>

          {/* OVERVIEW TAB */}
          {tab === 'overview' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>

              {/* Daily Chart */}
              <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: 20, gridColumn: '1/-1' }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#111827' }}>📅 Daily Traffic (last 14 days)</h3>
                <DailyChart data={stats?.daily || []}/>
              </div>

              {/* Top Sources */}
              <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#111827' }}>🌐 Traffic Sources</h3>
                <MiniBar items={stats?.top_sources || []} labelKey="utm_source" valueKey="count" color="#6366f1"/>
              </div>

              {/* Top Countries */}
              <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#111827' }}>🌍 Top Countries</h3>
                <MiniBar items={stats?.top_countries || []} labelKey="country" valueKey="count" color="#10b981"/>
              </div>

              {/* Devices */}
              <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#111827' }}>📱 Devices</h3>
                <MiniBar items={stats?.devices || []} labelKey="device_type" valueKey="count" color="#f59e0b"/>
              </div>

              {/* FingerprintJS info */}
              <div style={{ background: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)', borderRadius: 16, border: '1px solid #bae6fd', padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, color: '#0369a1' }}>🔍 FingerprintJS Stats</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: '#374151' }}>Total visits tracked</span>
                    <span style={{ fontWeight: 700 }}>{stats?.total_visits || 0}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: '#374151' }}>Unique fingerprints</span>
                    <span style={{ fontWeight: 700, color: '#0891b2' }}>{fpCount}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: '#374151' }}>Coverage rate</span>
                    <span style={{ fontWeight: 700, color: fpAccuracy > 70 ? '#16a34a' : '#f59e0b' }}>{fpAccuracy}%</span>
                  </div>
                  <div style={{ height: 8, background: '#e0f2fe', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: '#0891b2', width: `${fpAccuracy}%`, borderRadius: 4 }}/>
                  </div>
                  <p style={{ fontSize: 11, color: '#64748b', margin: 0 }}>
                    Coverage improves as more visitors load FingerprintJS. Bots and old sessions may not have IDs.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PAGES TAB */}
          {tab === 'pages' && (
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#111827' }}>📄 Top Pages (last {days} days)</h3>
              {(stats?.top_pages || []).length === 0 ? (
                <p style={{ color: '#94a3b8' }}>No page data yet</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {(stats?.top_pages || []).map((p, i) => {
                    const max = stats?.top_pages[0]?.count || 1;
                    return (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: '#f8fafc', borderRadius: 10 }}>
                        <span style={{ fontSize: 13, color: '#94a3b8', width: 20, textAlign: 'center' }}>#{i+1}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>{p.path}</div>
                          <div style={{ height: 4, background: '#e5e7eb', borderRadius: 2, marginTop: 4, overflow: 'hidden' }}>
                            <div style={{ height: '100%', background: '#6366f1', width: `${(p.count/max)*100}%`, borderRadius: 2 }}/>
                          </div>
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 700, color: '#6366f1' }}>{p.count}</span>
                        <a href={`https://www.quicktoolify.com${p.path}`} target="_blank" rel="noopener noreferrer"
                          style={{ fontSize: 11, color: '#6366f1', textDecoration: 'none', padding: '2px 8px', background: '#eff6ff', borderRadius: 6 }}>
                          Visit →
                        </a>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* VISITORS TAB */}
          {tab === 'visitors' && (
            <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: 20 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: '#111827' }}>🔍 Visitor IDs (FingerprintJS)</h3>
              <p style={{ fontSize: 12, color: '#94a3b8', marginBottom: 16 }}>
                Each visitor gets a unique ID via browser fingerprinting. Same device = same ID across sessions.
              </p>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: '#f8fafc' }}>
                      {['Time','Path','Country','Device','Source','Fingerprint ID'].map(h => (
                        <th key={h} style={{ padding: '8px 12px', textAlign: 'left', color: '#6b7280', fontWeight: 600, borderBottom: '1px solid #e5e7eb', whiteSpace: 'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '8px 12px', color: '#94a3b8', whiteSpace: 'nowrap' }}>
                          {new Date(log.created_at).toLocaleString('en-IN', { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' })}
                        </td>
                        <td style={{ padding: '8px 12px', color: '#374151', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {log.path}
                        </td>
                        <td style={{ padding: '8px 12px', color: '#374151' }}>{log.country || '—'}</td>
                        <td style={{ padding: '8px 12px' }}>
                          <span style={{ padding: '2px 8px', borderRadius: 20, fontSize: 11, background: log.device_type === 'mobile' ? '#fef3c7' : '#eff6ff', color: log.device_type === 'mobile' ? '#92400e' : '#1d4ed8' }}>
                            {log.device_type || 'desktop'}
                          </span>
                        </td>
                        <td style={{ padding: '8px 12px', color: '#374151' }}>{log.utm_source || 'direct'}</td>
                        <td style={{ padding: '8px 12px' }}>
                          {log.visitor_id ? (
                            <span style={{ fontFamily: 'monospace', fontSize: 11, background: '#f0fdf4', color: '#16a34a', padding: '2px 8px', borderRadius: 6 }}>
                              {log.visitor_id.slice(0,12)}…
                            </span>
                          ) : (
                            <span style={{ color: '#d1d5db', fontSize: 11 }}>No ID</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {logs.length === 0 && <p style={{ color: '#94a3b8', textAlign: 'center', padding: 32 }}>No visitor data yet</p>}
              </div>
            </div>
          )}

          {/* REALTIME TAB */}
          {tab === 'realtime' && (
            <div>
              <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
                <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: liveCount > 0 ? '#22c55e' : '#94a3b8', boxShadow: liveCount > 0 ? '0 0 8px #22c55e' : 'none', animation: liveCount > 0 ? 'pulse 2s infinite' : 'none' }}/>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#111827' }}>{liveCount}</div>
                    <div style={{ fontSize: 12, color: '#6b7280' }}>Active (last 30 min)</div>
                  </div>
                </div>
                <button onClick={loadRealtime} disabled={rtLoading}
                  style={{ padding: '12px 20px', borderRadius: 12, border: '1px solid #e5e7eb', background: '#fff', cursor: 'pointer', fontSize: 13, color: '#6b7280' }}>
                  {rtLoading ? '⏳' : '🔄'} Refresh
                </button>
              </div>

              <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: 20 }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>⚡ Live Activity (Last 24hr)</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {realtimeLogs.slice(0, 20).map((log, i) => {
                    const isRecent = Date.now() - new Date(log.created_at).getTime() < 30 * 60 * 1000;
                    return (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: isRecent ? '#f0fdf4' : '#f8fafc', borderRadius: 8, border: `1px solid ${isRecent ? '#bbf7d0' : '#e5e7eb'}` }}>
                        {isRecent && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', flexShrink: 0 }}/>}
                        <span style={{ fontSize: 11, color: '#94a3b8', flexShrink: 0 }}>
                          {new Date(log.created_at).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' })}
                        </span>
                        <span style={{ fontSize: 13, color: '#374151', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {log.path}
                        </span>
                        <span style={{ fontSize: 11, color: '#64748b', flexShrink: 0 }}>{log.country || '—'}</span>
                        <span style={{ fontSize: 11, padding: '1px 6px', borderRadius: 4, background: '#eff6ff', color: '#3b82f6', flexShrink: 0 }}>
                          {log.device_type || 'desktop'}
                        </span>
                        {log.visitor_id && (
                          <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#16a34a', flexShrink: 0 }}>
                            🔍 {log.visitor_id.slice(0, 8)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                  {realtimeLogs.length === 0 && <p style={{ color: '#94a3b8', textAlign: 'center', padding: 24 }}>No recent activity</p>}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
