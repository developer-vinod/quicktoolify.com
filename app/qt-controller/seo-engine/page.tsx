'use client';
import { useState, useEffect } from 'react';

interface SEOLog {
  id: string; run_date: string; gsc_available: boolean;
  total_gsc_rows: number; opportunities_found: number;
  fixes_generated: number; fixes_applied: number;
  blog_generated: boolean; blog_title: string;
  urls_indexed: number; missing_topics: string[];
  top_opportunities: any[]; ai_fixes: any[];
  summary: string; duration_ms: number;
}

interface Stats {
  total_runs: number; blogs_generated: number;
  urls_indexed: number; fixes_applied: number;
  last_run: string; gsc_connected: boolean;
}

const CRON_SECRET = process.env.NEXT_PUBLIC_CRON_SECRET || '';

export default function SEOEnginePage() {
  const [logs, setLogs] = useState<SEOLog[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [runMode, setRunMode] = useState<'full' | 'blog' | 'index' | 'analyze'>('full');
  const [runResult, setRunResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [secretInput, setSecretInput] = useState('');
  const [authed, setAuthed] = useState(false);
  const [dbCounts, setDbCounts] = useState<Record<string, number> | null>(null);
  const [dbLoading, setDbLoading] = useState(false);
  const [cleanupRunning, setCleanupRunning] = useState(false);
  const [cleanupResult, setCleanupResult] = useState<any>(null);

  function getSecret() { return secretInput || sessionStorage.getItem('cron_secret') || ''; }

  useEffect(() => {
    const stored = sessionStorage.getItem('admin_authed');
    if (stored === '1') { setAuthed(true); loadData(); }
    else setLoading(false);
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const s = getSecret();
      const r = await fetch('/api/admin/seo-engine-status?limit=14', {
        headers: { Authorization: `Bearer ${s}` },
      });
      const d = await r.json();
      if (d.success) { setLogs(d.logs || []); setStats(d.stats); }
      else setError(d.message || d.error || 'Failed to load');
    } catch (e: any) { setError(e.message); }
    setLoading(false);
  }

  async function runEngine() {
    setRunning(true); setRunResult(null); setError('');
    try {
      const s = getSecret();
      const r = await fetch('/api/admin/seo-engine-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${s}`,
        },
        body: JSON.stringify({ mode: runMode }),
      });
      const d = await r.json();
      setRunResult(d);
      if (d.success) loadData();
      else setError(d.error || 'Engine run failed');
    } catch (e: any) { setError(e.message); }
    setRunning(false);
  }

  async function loadDbCounts() {
    setDbLoading(true);
    try {
      const s = getSecret();
      const r = await fetch('/api/admin/db-cleanup', {
        headers: { Authorization: `Bearer ${s}` },
      });
      const d = await r.json();
      if (d.success) setDbCounts(d.table_counts);
    } catch {}
    setDbLoading(false);
  }

  async function runCleanup() {
    if (!confirm('Run monthly cleanup? This will delete old traffic logs, trending data, and tasks per the retention policy. Blog posts are NEVER deleted.')) return;
    setCleanupRunning(true); setCleanupResult(null);
    try {
      const s = getSecret();
      const r = await fetch('/api/admin/db-cleanup', {
        method: 'POST',
        headers: { Authorization: `Bearer ${s}` },
      });
      const d = await r.json();
      setCleanupResult(d);
      if (d.success) loadDbCounts();
    } catch (e: any) { setCleanupResult({ success: false, error: (e as any).message }); }
    setCleanupRunning(false);
  }

  if (!authed) return (
    <div style={{ minHeight: '100vh', background: '#f4f6fb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui' }}>
      <div style={{ background: '#fff', borderRadius: 16, padding: 32, maxWidth: 360, width: '100%', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', border: '1px solid #e8ecf4' }}>
        <h1 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 8 }}>🤖 SEO Engine</h1>
        <p style={{ color: '#6b7280', fontSize: '0.85rem', marginBottom: 20 }}>Enter your CRON_SECRET to access.</p>
        <input type="password" placeholder="CRON_SECRET" value={secretInput}
          onChange={e => setSecretInput(e.target.value)}
          style={{ width: '100%', padding: '10px 14px', borderRadius: 10, border: '2px solid #e5e7eb', fontSize: '0.9rem', marginBottom: 12, outline: 'none', boxSizing: 'border-box' }}
        />
        <button onClick={() => { sessionStorage.setItem('cron_secret', secretInput); setAuthed(true); loadData(); }}
          style={{ width: '100%', padding: 12, borderRadius: 10, border: 'none', background: '#f97316', color: '#fff', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer' }}>
          Access Dashboard →
        </button>
        <p style={{ marginTop: 12, fontSize: '0.75rem', color: '#9ca3af', textAlign: 'center' }}>
          Or <a href="/qt-controller" style={{ color: '#6366f1' }}>go to main admin panel</a>
        </p>
      </div>
    </div>
  );

  const S = { card: { background: '#fff', borderRadius: 16, border: '1px solid #e8ecf4', padding: '20px 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' } as const };

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6fb', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e8ecf4', padding: '0 28px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href="/qt-controller" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none' }}>← Admin</a>
          <span style={{ color: '#e5e7eb' }}>|</span>
          <span style={{ fontWeight: 700, fontSize: '1.05rem', color: '#111827' }}>🤖 SEO Engine</span>
          <span style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 999, padding: '2px 9px', fontSize: '0.68rem', fontWeight: 700, color: '#16a34a' }}>AUTONOMOUS</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <a href="/qt-controller/seo-engine?ref=gsc" target="_blank" rel="noopener noreferrer"
            style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none', padding: '6px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', fontWeight: 500 }}>
            GSC Audit →
          </a>
          <button onClick={loadData} style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', cursor: 'pointer', fontSize: '0.8rem', color: '#6b7280', fontWeight: 500 }}>
            🔄 Refresh
          </button>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 24px' }}>
        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: '12px 16px', marginBottom: 20, color: '#dc2626', fontSize: '0.85rem' }}>
            ⚠️ {error}
          </div>
        )}

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, marginBottom: 24 }}>
          {[
            { label: 'Total Runs', value: stats?.total_runs ?? '—', color: '#6366f1', bg: '#eef2ff' },
            { label: 'Blogs Generated', value: stats?.blogs_generated ?? '—', color: '#f97316', bg: '#fff7ed' },
            { label: 'URLs Indexed', value: stats?.urls_indexed ?? '—', color: '#0ea5e9', bg: '#f0f9ff' },
            { label: 'Fixes Applied', value: stats?.fixes_applied ?? '—', color: '#10b981', bg: '#f0fdf4' },
            { label: 'Last Run', value: stats?.last_run ?? 'Never', color: '#8b5cf6', bg: '#f5f3ff' },
            { label: 'GSC', value: stats?.gsc_connected ? '✅ Live' : '⚠️ No key', color: stats?.gsc_connected ? '#16a34a' : '#f59e0b', bg: stats?.gsc_connected ? '#f0fdf4' : '#fffbeb' },
          ].map(s => (
            <div key={s.label} style={{ ...S.card, background: s.bg, border: 'none', padding: '14px 16px' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.68rem', color: '#9ca3af', marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 20, alignItems: 'start' }}>

          {/* Left: Logs */}
          <div>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#111827', marginBottom: 14 }}>📋 Engine Run History</h2>
            {loading ? (
              <div style={{ ...S.card, textAlign: 'center', padding: 40, color: '#9ca3af' }}>Loading…</div>
            ) : logs.length === 0 ? (
              <div style={{ ...S.card, textAlign: 'center', padding: 40 }}>
                <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>🤖</div>
                <div style={{ fontWeight: 700, color: '#374151', marginBottom: 8 }}>No runs yet</div>
                <div style={{ color: '#6b7280', fontSize: '0.85rem', marginBottom: 4 }}>The SEO engine hasn't run yet.</div>
                <div style={{ color: '#6b7280', fontSize: '0.85rem' }}>Run it manually below, or wait for the daily cron at 3 AM UTC.</div>
                {!stats && (
                  <div style={{ marginTop: 16, background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 10, padding: '10px 14px', fontSize: '0.8rem', color: '#92400e' }}>
                    ⚠️ <strong>seo_engine_logs table not created yet.</strong> Run the SQL migration in<br/>
                    <code style={{ fontFamily: 'monospace' }}>supabase/migrations/20260729_seo_engine_logs.sql</code>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {logs.map(log => (
                  <div key={log.id} style={{ ...S.card }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontWeight: 700, fontSize: '0.9rem', color: '#111827' }}>{log.run_date}</span>
                        <span style={{ background: log.gsc_available ? '#f0fdf4' : '#f9fafb', border: `1px solid ${log.gsc_available ? '#bbf7d0' : '#e5e7eb'}`, borderRadius: 6, padding: '1px 7px', fontSize: '0.68rem', color: log.gsc_available ? '#16a34a' : '#9ca3af', fontWeight: 600 }}>
                          {log.gsc_available ? 'GSC ✓' : 'No GSC'}
                        </span>
                        {log.blog_generated && (
                          <span style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 6, padding: '1px 7px', fontSize: '0.68rem', color: '#f97316', fontWeight: 600 }}>Blog ✓</span>
                        )}
                      </div>
                      <span style={{ color: '#9ca3af', fontSize: '0.72rem' }}>{log.duration_ms ? `${(log.duration_ms / 1000).toFixed(1)}s` : ''}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 10 }}>
                      {[
                        { label: 'GSC Rows', value: log.total_gsc_rows },
                        { label: 'Opportunities', value: log.opportunities_found },
                        { label: 'Fixes Applied', value: log.fixes_applied },
                        { label: 'URLs Indexed', value: log.urls_indexed },
                      ].map(m => (
                        <div key={m.label} style={{ background: '#f9fafb', borderRadius: 8, padding: '8px 10px' }}>
                          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#374151' }}>{m.value}</div>
                          <div style={{ fontSize: '0.65rem', color: '#9ca3af', marginTop: 2 }}>{m.label}</div>
                        </div>
                      ))}
                    </div>
                    {log.blog_title && <div style={{ fontSize: '0.78rem', color: '#6366f1', marginBottom: 6 }}>📝 {log.blog_title}</div>}
                    {log.summary && <div style={{ fontSize: '0.75rem', color: '#6b7280', lineHeight: 1.5 }}>{log.summary}</div>}
                    {(log.missing_topics || []).length > 0 && (
                      <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {log.missing_topics.slice(0, 4).map(t => (
                          <span key={t} style={{ background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 6, padding: '2px 8px', fontSize: '0.68rem', color: '#4f46e5' }}>🔍 {t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Control panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Run Engine Card */}
            <div style={{ ...S.card }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#111827', marginBottom: 4 }}>🚀 Run SEO Engine</h3>
              <p style={{ color: '#9ca3af', fontSize: '0.78rem', marginBottom: 16 }}>
                Runs automatically daily at 3 AM UTC. Trigger manually anytime.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
                {(['full', 'blog', 'index', 'analyze'] as const).map(m => (
                  <button key={m} onClick={() => setRunMode(m)} style={{
                    padding: '10px 8px', borderRadius: 10, border: '2px solid',
                    borderColor: runMode === m ? '#6366f1' : '#e5e7eb',
                    background: runMode === m ? '#eef2ff' : '#f9fafb',
                    color: runMode === m ? '#4f46e5' : '#6b7280',
                    fontSize: '0.78rem', fontWeight: runMode === m ? 700 : 500,
                    cursor: 'pointer', transition: 'all 0.15s',
                  }}>
                    {m === 'full' ? '🔄 Full Run' : m === 'blog' ? '📝 Blog Only' : m === 'index' ? '📡 Index Only' : '🔍 Analyze Only'}
                  </button>
                ))}
              </div>
              <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 10, padding: '10px 12px', fontSize: '0.75rem', color: '#6b7280', marginBottom: 14 }}>
                {runMode === 'full' && '📊 GSC analysis + AI fixes + blog generation + indexing. Full autonomous cycle. ~3-5 min.'}
                {runMode === 'blog' && '📝 Generate 1 new blog post on best topic + publish to all platforms + index. ~90 sec.'}
                {runMode === 'index' && '📡 Ping IndexNow + Google Indexing API for all recent posts. Fast, ~15 sec.'}
                {runMode === 'analyze' && '🔍 Pull GSC data, find opportunities, generate and apply AI title/meta fixes. ~60 sec.'}
              </div>
              <button onClick={runEngine} disabled={running} style={{
                width: '100%', padding: '12px', borderRadius: 12, border: 'none',
                background: running ? '#c4b5fd' : 'linear-gradient(135deg,#6366f1,#4f46e5)',
                color: '#fff', fontWeight: 700, fontSize: '0.9rem', cursor: running ? 'not-allowed' : 'pointer',
                boxShadow: running ? 'none' : '0 4px 14px rgba(99,102,241,0.35)',
                transition: 'all 0.2s',
              }}>
                {running ? '⏳ Running…' : `▶ Run ${runMode.charAt(0).toUpperCase() + runMode.slice(1)}`}
              </button>
            </div>

            {/* Cron Schedule Card */}
            <div style={{ ...S.card }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#111827', marginBottom: 12 }}>⏰ Auto Schedule (Vercel Cron)</h3>
              <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '8px 12px', fontSize: '0.72rem', color: '#92400e', marginBottom: 12 }}>
                ⚠️ Vercel Free plan allows max 2 cron jobs. Only the entries below are actually scheduled.
              </div>
              {[
                { time: '3:00 AM UTC daily', label: 'SEO Engine + Blog (master cron)', color: '#6366f1', active: true },
                { time: '2:00 AM UTC, 1st of month', label: 'DB Storage Cleanup', color: '#10b981', active: true },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.color, boxShadow: `0 0 6px ${c.color}`, flexShrink: 0 }} />
                    <span style={{ fontSize: '0.8rem', color: '#374151', fontWeight: 500 }}>{c.label}</span>
                  </div>
                  <span style={{ fontSize: '0.72rem', color: '#9ca3af', fontFamily: 'monospace' }}>{c.time}</span>
                </div>
              ))}
              <div style={{ marginTop: 10, fontSize: '0.7rem', color: '#9ca3af' }}>
                To add Blog #2, Site Re-index etc., upgrade to Vercel Pro (more cron slots) or add entries to vercel.json.
              </div>
            </div>

            {/* Setup Status */}
            <div style={{ ...S.card }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#111827', marginBottom: 12 }}>🔧 Setup Checklist</h3>
              {[
                { label: 'CRON_SECRET set', done: true },
                { label: 'INDEXNOW_KEY + .txt file', done: false, link: '/indexnow-setup.txt' },
                { label: 'GOOGLE_INDEXING_SERVICE_ACCOUNT_KEY', done: !!stats?.gsc_connected, note: 'enables GSC data + indexing' },
                { label: 'Supabase seo_engine_logs table', done: (logs?.length > 0) || false, link: '/supabase/migrations/20260729_seo_engine_logs.sql' },
                { label: 'Vercel cron jobs active', done: true },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <span style={{ fontSize: '1rem' }}>{item.done ? '✅' : '⚪'}</span>
                  <div>
                    <span style={{ fontSize: '0.8rem', color: item.done ? '#374151' : '#9ca3af', fontWeight: item.done ? 600 : 400 }}>{item.label}</span>
                    {item.note && <div style={{ fontSize: '0.68rem', color: '#9ca3af' }}>{item.note}</div>}
                  </div>
                </div>
              ))}
            </div>

            {/* Result */}
            {runResult && (
              <div style={{ ...S.card, background: runResult.success ? '#f0fdf4' : '#fef2f2', border: `1px solid ${runResult.success ? '#bbf7d0' : '#fecaca'}` }}>
                <div style={{ fontWeight: 700, color: runResult.success ? '#16a34a' : '#dc2626', marginBottom: 8, fontSize: '0.9rem' }}>
                  {runResult.success ? '✅ Engine run complete!' : '❌ Run failed'}
                </div>
                {runResult.result?.summary && <p style={{ fontSize: '0.78rem', color: '#374151', margin: 0 }}>{runResult.result.summary}</p>}
                {runResult.error && <p style={{ fontSize: '0.78rem', color: '#dc2626', margin: 0 }}>{runResult.error}</p>}
                {runResult.result?.blog_url && (
                  <a href={runResult.result.blog_url} target="_blank" rel="noopener noreferrer" style={{ display: 'block', marginTop: 8, fontSize: '0.78rem', color: '#4f46e5', wordBreak: 'break-all' }}>
                    📝 {runResult.result.blog_url}
                  </a>
                )}
              </div>
            )}

            {/* DB Storage Card */}
            <div style={{ ...S.card }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: '#111827', margin: 0 }}>🗄️ Storage Cleanup</h3>
                <button onClick={loadDbCounts} style={{ fontSize: '0.72rem', padding: '4px 10px', borderRadius: 6, border: '1px solid #e5e7eb', background: '#f9fafb', cursor: 'pointer', color: '#6b7280' }}>
                  {dbLoading ? '…' : 'Check Sizes'}
                </button>
              </div>

              {dbCounts ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 14 }}>
                  {Object.entries(dbCounts).map(([table, count]) => {
                    const retention: Record<string, string> = {
                      blog_posts: '♾️ permanent',
                      traffic_logs: '90 days',
                      trending_queries: '30 days',
                      optimization_tasks: '30 days',
                      seo_optimized_pages: '60 days',
                      seo_engine_logs: '90 days',
                      not_found_logs: '30 days',
                    };
                    const isHigh = count > 5000;
                    const isMed = count > 1000 && !isHigh;
                    return (
                      <div key={table} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #f3f4f6' }}>
                        <div>
                          <span style={{ fontSize: '0.78rem', color: '#374151', fontFamily: 'monospace' }}>{table}</span>
                          <span style={{ fontSize: '0.65rem', color: '#9ca3af', marginLeft: 6 }}>{retention[table] || '—'}</span>
                        </div>
                        <span style={{ fontSize: '0.78rem', fontWeight: 700, color: isHigh ? '#dc2626' : isMed ? '#f59e0b' : '#16a34a' }}>
                          {count.toLocaleString()} rows {isHigh ? '⚠️' : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ color: '#9ca3af', fontSize: '0.78rem', marginBottom: 14, textAlign: 'center', padding: '10px 0' }}>
                  Click "Check Sizes" to see current row counts
                </div>
              )}

              <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '8px 12px', fontSize: '0.72rem', color: '#92400e', marginBottom: 12 }}>
                🗓️ Auto-cleanup runs on <strong>1st of every month at 2 AM UTC</strong> via Vercel cron.
                Blog posts are <strong>never deleted</strong>. Only old logs and stale data.
              </div>

              <button onClick={runCleanup} disabled={cleanupRunning} style={{
                width: '100%', padding: '10px', borderRadius: 10,
                background: cleanupRunning ? '#e5e7eb' : '#fef2f2',
                color: cleanupRunning ? '#9ca3af' : '#dc2626',
                fontWeight: 700, fontSize: '0.82rem', cursor: cleanupRunning ? 'not-allowed' : 'pointer',
                border: '1px solid #fecaca',
              }}>
                {cleanupRunning ? '⏳ Cleaning…' : '🧹 Run Cleanup Now'}
              </button>

              {cleanupResult && (
                <div style={{ marginTop: 10, background: cleanupResult.success ? '#f0fdf4' : '#fef2f2', border: `1px solid ${cleanupResult.success ? '#bbf7d0' : '#fecaca'}`, borderRadius: 8, padding: '10px 12px' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.8rem', color: cleanupResult.success ? '#16a34a' : '#dc2626', marginBottom: 6 }}>
                    {cleanupResult.success ? `✅ Deleted ${(cleanupResult.result?.total_deleted || cleanupResult.total_deleted || 0).toLocaleString()} rows` : '❌ Cleanup failed'}
                  </div>
                  {cleanupResult.by_table && Object.entries(cleanupResult.by_table as Record<string, number>).map(([t, c]) => (
                    c > 0 ? <div key={t} style={{ fontSize: '0.72rem', color: '#374151' }}>• {t}: {c} deleted</div> : null
                  ))}
                  {cleanupResult.error && <div style={{ fontSize: '0.72rem', color: '#dc2626' }}>{cleanupResult.error}</div>}
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
