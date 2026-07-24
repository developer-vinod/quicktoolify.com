'use client';
import { useState, useEffect } from 'react';

type Tab = 'generate' | 'schedule' | 'blogs' | 'traffic' | 'admin-access' | 'trending-content';
type GenerateMode = 'auto' | 'custom';

interface BlogMeta {
  id: string; slug: string; title: string; excerpt: string;
  category: string; reading_time: string; published_at: string; featured_image?: string;
}

const NAV_ITEMS: { id: Tab; label: string; icon: string; group: string }[] = [
  { id: 'generate',         label: 'Generate',      icon: '⚡', group: 'Content' },
  { id: 'schedule',         label: 'Schedule',      icon: '📅', group: 'Content' },
  { id: 'blogs',            label: 'All Blogs',     icon: '📝', group: 'Content' },
  { id: 'traffic',          label: 'Traffic',       icon: '📊', group: 'Analytics' },
  { id: 'trending-content', label: 'Trending',      icon: '📈', group: 'Analytics' },
  { id: 'admin-access',     label: 'Access Logs',   icon: '🔐', group: 'System' },
];

const TAB_TITLES: Record<Tab, string> = {
  generate: 'Generate Blog', schedule: 'Post Schedule',
  blogs: 'All Blogs', traffic: 'Traffic Stats',
  'trending-content': 'Trending Content', 'admin-access': 'Access Logs',
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('generate');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Generate tab state
  const [topic, setTopic] = useState('');
  const [mode, setMode] = useState<GenerateMode>('auto');
  const [generating, setGenerating] = useState(false);
  const [genResult, setGenResult] = useState<any>(null);
  const [genError, setGenError] = useState('');
  const [generatingAll, setGeneratingAll] = useState(false);
  const [genAllResult, setGenAllResult] = useState<any>(null);

  // Catch-up tab (kept for data but tab removed)
  const [catchupLoading, setCatchupLoading] = useState(false);
  const [catchupResult, setCatchupResult] = useState<any[]>([]);

  // Schedule tab
  const [scheduleData, setScheduleData] = useState<any>(null);

  // Blogs tab
  const [blogs, setBlogs] = useState<BlogMeta[]>([]);
  const [blogsLoading, setBlogsLoading] = useState(false);

  // Logs tab
  const [logs, setLogs] = useState<any[]>([]);
  const [logsLoading, setLogsLoading] = useState(false);

  // 404 tab
  const [notFoundLogs, setNotFoundLogs] = useState<any[]>([]);
  const [notFoundLoading, setNotFoundLoading] = useState(false);

  // Traffic tab
  const [trafficStats, setTrafficStats] = useState<any>(null);
  const [trafficLogs, setTrafficLogs] = useState<any[]>([]);
  const [trafficLoading, setTrafficLoading] = useState(false);
  const [trafficDays, setTrafficDays] = useState(7);

  // Admin Access Logs
  const [adminAccessLogs, setAdminAccessLogs] = useState<any[]>([]);
  const [adminAccessLoading, setAdminAccessLoading] = useState(false);

  // Trending
  const [trendingQueries, setTrendingQueries] = useState<any[]>([]);
  const [trendingLoading, setTrendingLoading] = useState(false);
  const [trendingCountry, setTrendingCountry] = useState('US');
  const [trendingDays, setTrendingDays] = useState(7);

  // Video Studio
  const [videoStudioTopic, setVideoStudioTopic] = useState('');
  const [videoStudioToolName, setVideoStudioToolName] = useState('');
  const [videoStudioToolSlug, setVideoStudioToolSlug] = useState('');
  const [videoStudioLoading, setVideoStudioLoading] = useState(false);
  const [videoStudioScript, setVideoStudioScript] = useState<any>(null);
  const [videoStudioClips, setVideoStudioClips] = useState<string[]>([]);
  const [videoStudioError, setVideoStudioError] = useState('');

  // Social / LinkedIn
  const [linkedinStatus, setLinkedinStatus] = useState<any>(null);
  const [linkedinLoading, setLinkedinLoading] = useState(false);
  const [linkedinTestResult, setLinkedinTestResult] = useState<any>(null);
  const [linkedinTestLoading, setLinkedinTestLoading] = useState(false);

  async function checkLinkedinStatus() {
    setLinkedinLoading(true);
    try { const r = await fetch('/api/admin/linkedin-test'); setLinkedinStatus(await r.json()); }
    catch (e: any) { setLinkedinStatus({ configured: false, error: e.message }); }
    setLinkedinLoading(false);
  }
  async function testLinkedinDryRun() {
    setLinkedinTestLoading(true); setLinkedinTestResult(null);
    try { const r = await fetch('/api/admin/linkedin-test', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dry_run: true }) }); setLinkedinTestResult(await r.json()); }
    catch (e: any) { setLinkedinTestResult({ success: false, error: e.message }); }
    setLinkedinTestLoading(false);
  }
  async function testLinkedinRealPost() {
    if (!confirm('This will publish a real TEST post on your LinkedIn. Continue?')) return;
    setLinkedinTestLoading(true); setLinkedinTestResult(null);
    try { const r = await fetch('/api/admin/linkedin-test', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dry_run: false }) }); setLinkedinTestResult(await r.json()); }
    catch (e: any) { setLinkedinTestResult({ success: false, error: e.message }); }
    setLinkedinTestLoading(false);
  }
  async function generateBlog() {
    setGenerating(true); setGenResult(null); setGenError('');
    if (mode === 'custom' && !topic.trim()) { setGenError('Please enter a custom topic or switch to AI mode.'); setGenerating(false); return; }
    try {
      const r = await fetch('/api/admin/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic: topic.trim() || undefined, mode }) });
      const d = await r.json();
      if (d.success) { setGenResult(d); setTopic(''); loadBlogs(); } else setGenError(d.message || 'Generation failed');
    } catch (e: any) { setGenError(e.message); }
    setGenerating(false);
  }
  async function generateAll() {
    setGeneratingAll(true); setGenAllResult(null); setGenError('');
    if (mode === 'custom' && !topic.trim()) { setGenError('Please enter a custom topic or switch to AI mode.'); setGeneratingAll(false); return; }
    try {
      const r = await fetch('/api/admin/generate-all', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic: topic.trim() || undefined, mode }) });
      const d = await r.json();
      if (d.success) { setGenAllResult(d); setTopic(''); loadBlogs(); } else setGenError(d.message || 'Generation failed');
    } catch (e: any) { setGenError(e.message); }
    setGeneratingAll(false);
  }
  async function runCatchup(count: number) {
    setCatchupLoading(true); setCatchupResult([]);
    try { const r = await fetch('/api/admin/catchup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ count }) }); const d = await r.json(); setCatchupResult(d.success ? d.results || [] : [{ error: d.message }]); }
    catch (e: any) { setCatchupResult([{ error: e.message }]); }
    setCatchupLoading(false);
  }
  async function loadSchedule() { const r = await fetch('/api/admin/schedule'); const d = await r.json(); if (d.success) setScheduleData(d); }
  async function loadBlogs() {
    setBlogsLoading(true);
    const r = await fetch('/api/admin/blogs'); const d = await r.json();
    if (d.blogs) setBlogs(d.blogs); setBlogsLoading(false);
  }
  async function deleteBlog(id: string) {
    if (!confirm('Delete this blog?')) return;
    await fetch('/api/admin/blogs', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    loadBlogs();
  }
  async function loadLogs() { setLogsLoading(true); const r = await fetch('/api/admin/logs'); const d = await r.json(); if (d.logs) setLogs(d.logs); setLogsLoading(false); }
  async function load404Logs() { setNotFoundLoading(true); const r = await fetch('/api/admin/404-logs'); const d = await r.json(); if (d.logs) setNotFoundLogs(d.logs); setNotFoundLoading(false); }
  async function loadTraffic() { setTrafficLoading(true); const r = await fetch(`/api/admin/traffic?days=${trafficDays}`); const d = await r.json(); if (d.stats) setTrafficStats(d.stats); if (d.logs) setTrafficLogs(d.logs); setTrafficLoading(false); }
  async function loadAdminAccessLogs() { setAdminAccessLoading(true); const r = await fetch('/api/admin/access-logs'); const d = await r.json(); if (d.logs) setAdminAccessLogs(d.logs); setAdminAccessLoading(false); }
  async function loadTrendingQueries() {
    setTrendingLoading(true);
    try { const r = await fetch(`/api/admin/trending?days=${trendingDays}&country=${trendingCountry}`); const d = await r.json(); if (d.success) setTrendingQueries(d.trends || []); } catch {}
    setTrendingLoading(false);
  }
  async function refreshTrendingQueries() {
    setTrendingLoading(true);
    try { const r = await fetch('/api/admin/trending', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ country: trendingCountry, autoGenerate: false }) }); const d = await r.json(); if (d.success) setTrendingQueries(d.trends || []); } catch {}
    setTrendingLoading(false);
  }
  async function runAutoOptimization() {
    if (!confirm(`Run automatic SEO optimization for ${trendingCountry}?`)) return;
    setTrendingLoading(true);
    try { const r = await fetch('/api/admin/auto-optimize', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ country: trendingCountry }) }); const d = await r.json(); if (d.success) { alert(`✅ Optimization complete! Fetched ${d.trendsCount} trends and optimized ${d.optimizedPagesCount} pages.`); loadTrendingQueries(); } else alert('❌ ' + d.message); } catch { alert('❌ Error'); }
    setTrendingLoading(false);
  }
  async function generateVideo() {
    if (!videoStudioTopic.trim()) { setVideoStudioError('Please enter a topic.'); return; }
    setVideoStudioLoading(true); setVideoStudioScript(null); setVideoStudioError('');
    try { const r = await fetch('/api/admin/video-generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic: videoStudioTopic.trim(), toolName: videoStudioToolName.trim() || undefined, toolSlug: videoStudioToolSlug.trim() || undefined }) }); const d = await r.json(); if (d.success) { setVideoStudioScript(d.script); setVideoStudioClips(d.videoClips || []); } else setVideoStudioError(d.message || 'Failed'); } catch (e: any) { setVideoStudioError(e.message); }
    setVideoStudioLoading(false);
  }

  useEffect(() => {
    if (blogs.length === 0) loadBlogs();
    if (activeTab === 'blogs') loadBlogs();
    if (activeTab === 'logs') loadLogs();
    if (activeTab === '404') load404Logs();
    if (activeTab === 'traffic') loadTraffic();
    if (activeTab === 'schedule') loadSchedule();
    if (activeTab === 'admin-access') loadAdminAccessLogs();
    if (activeTab === 'trending-content') loadTrendingQueries();
    if (activeTab === 'catchup') setCatchupResult([]);
    if (activeTab === 'social') checkLinkedinStatus();
  }, [activeTab, trafficDays, trendingCountry, trendingDays]);

  // ── Sidebar groups ──────────────────────────────────────────────────────────
  const groups = ['Content', 'Analytics', 'Tools', 'System'];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f4f6fb', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>

      {/* ── SIDEBAR ─────────────────────────────────────────────────────────── */}
      <aside style={{
        width: sidebarOpen ? 220 : 64,
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.25s cubic-bezier(.4,0,.2,1)',
        flexShrink: 0, zIndex: 10,
        boxShadow: '2px 0 20px rgba(0,0,0,0.15)',
        overflow: 'hidden',
      }}>
        {/* Sidebar header */}
        <div style={{ padding: '20px 16px 16px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#f97316,#ea580c)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 12px rgba(249,115,22,0.4)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          {sidebarOpen && (
            <div style={{ overflow: 'hidden' }}>
              <div style={{ color: '#fff', fontSize: '0.88rem', fontWeight: 700, whiteSpace: 'nowrap' }}>QuickToolify</div>
              <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.68rem', whiteSpace: 'nowrap', marginTop: 1 }}>Admin Panel</div>
            </div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 7, width: 28, height: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              {sidebarOpen ? <path d="M15 18l-6-6 6-6"/> : <path d="M9 18l6-6-6-6"/>}
            </svg>
          </button>
        </div>

        {/* Blog count pill */}
        {sidebarOpen && (
          <div style={{ margin: '12px 14px 4px', background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: 10, padding: '8px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.72rem' }}>Published Blogs</span>
            <span style={{ color: '#fb923c', fontWeight: 800, fontSize: '1rem' }}>{blogsLoading ? '…' : blogs.length}</span>
          </div>
        )}

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '8px 10px', overflowY: 'auto' }}>
          {groups.map(group => {
            const items = NAV_ITEMS.filter(i => i.group === group);
            return (
              <div key={group} style={{ marginBottom: 4 }}>
                {sidebarOpen && (
                  <div style={{ color: 'rgba(255,255,255,0.22)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '10px 8px 4px' }}>{group}</div>
                )}
                {items.map(item => {
                  const active = activeTab === item.id;
                  return (
                    <button key={item.id} onClick={() => setActiveTab(item.id)} title={!sidebarOpen ? item.label : ''} style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: sidebarOpen ? '9px 10px' : '9px 0', justifyContent: sidebarOpen ? 'flex-start' : 'center',
                      background: active ? 'rgba(249,115,22,0.18)' : 'transparent',
                      border: active ? '1px solid rgba(249,115,22,0.3)' : '1px solid transparent',
                      borderRadius: 9, cursor: 'pointer', transition: 'all 0.15s',
                      color: active ? '#fb923c' : 'rgba(255,255,255,0.55)',
                    }}
                    onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.85)'; } }}
                    onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.55)'; } }}
                    >
                      <span style={{ fontSize: '1rem', flexShrink: 0 }}>{item.icon}</span>
                      {sidebarOpen && <span style={{ fontSize: '0.83rem', fontWeight: active ? 700 : 500, whiteSpace: 'nowrap' }}>{item.label}</span>}
                      {sidebarOpen && active && <span style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#f97316', boxShadow: '0 0 8px #f97316', flexShrink: 0 }} />}
                    </button>
                  );
                })}
                {!sidebarOpen && group !== 'System' && <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '6px 8px' }} />}
              </div>
            );
          })}
        </nav>

        {/* Sidebar footer */}
        {sidebarOpen && (
          <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e', flexShrink: 0 }} />
              <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem' }}>quicktoolify.com</span>
            </div>
          </div>
        )}
      </aside>

      {/* ── MAIN CONTENT ─────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top bar */}
        <header style={{ background: '#fff', borderBottom: '1px solid #e8ecf4', padding: '0 28px', height: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: '1.1rem', fontWeight: 700, color: '#111827' }}>{TAB_TITLES[activeTab]}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 999, padding: '2px 9px', fontSize: '0.68rem', fontWeight: 700, color: '#16a34a', letterSpacing: '0.05em' }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} /> LIVE
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <a href="/blog" target="_blank" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none', padding: '6px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              View Blog
            </a>
            <a href="/" target="_blank" style={{ color: '#6b7280', fontSize: '0.8rem', textDecoration: 'none', padding: '6px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 5 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              View Site
            </a>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '28px', overflowY: 'auto' }}>

          {/* ── GENERATE TAB ────────────────────────────────────────────── */}
          {activeTab === 'generate' && (
            <div style={{ maxWidth: 680 }}>
              {/* Stats row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 24 }}>
                {[
                  { label: 'Published', value: blogsLoading ? '…' : blogs.length, color: '#f97316', bg: '#fff7ed', border: '#fed7aa' },
                  { label: 'Latest Post', value: blogs[0] ? blogs[0].category : '—', color: '#6366f1', bg: '#eef2ff', border: '#c7d2fe' },
                  { label: 'Status', value: 'Active', color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
                ].map(s => (
                  <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 14, padding: '16px 18px' }}>
                    <div style={{ color: s.color, fontSize: '1.5rem', fontWeight: 800 }}>{s.value}</div>
                    <div style={{ color: '#9ca3af', fontSize: '0.72rem', marginTop: 4, textTransform: 'uppercase', letterSpacing: '0.07em' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Generate card */}
              <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#111827', marginBottom: 6 }}>Generate AI Blog</h2>
                <p style={{ color: '#9ca3af', fontSize: '0.83rem', marginBottom: 22 }}>Publish a new AI-written blog directly to the website.</p>

                <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
                  {(['auto', 'custom'] as const).map(m => (
                    <button key={m} onClick={() => setMode(m)} style={{
                      flex: 1, padding: '10px', borderRadius: 12, fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s',
                      background: mode === m ? '#f97316' : '#f9fafb',
                      color: mode === m ? '#fff' : '#6b7280',
                      border: mode === m ? '2px solid #f97316' : '2px solid #e5e7eb',
                    }}>
                      {m === 'auto' ? '🤖 AI Topic' : '✍️ Custom Topic'}
                    </button>
                  ))}
                </div>

                <input type="text" placeholder="Enter custom topic (leave empty for AI auto-select)"
                  value={topic} onChange={e => setTopic(e.target.value)}
                  style={{ width: '100%', border: '2px solid #e5e7eb', borderRadius: 12, padding: '12px 16px', fontSize: '0.88rem', outline: 'none', marginBottom: 16, boxSizing: 'border-box', color: '#111827', background: '#fafafa' }}
                  onFocus={e => e.target.style.borderColor = '#f97316'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />

                <button onClick={generateBlog} disabled={generating || generatingAll} style={{
                  width: '100%', padding: '14px', borderRadius: 14, border: 'none', cursor: (generating || generatingAll) ? 'not-allowed' : 'pointer',
                  background: generating ? '#fed7aa' : 'linear-gradient(135deg,#f97316,#ea580c)',
                  color: '#fff', fontSize: '1rem', fontWeight: 700, transition: 'all 0.2s',
                  boxShadow: generating ? 'none' : '0 4px 16px rgba(249,115,22,0.35)',
                }}>
                  {generating ? '⏳ Generating… please wait' : '🚀 Generate & Publish Blog'}
                </button>

                {/* NEW: Generate Blog + Video button */}
                <button onClick={generateAll} disabled={generating || generatingAll} style={{
                  width: '100%', padding: '14px', borderRadius: 14, border: 'none', cursor: (generating || generatingAll) ? 'not-allowed' : 'pointer',
                  background: generatingAll ? '#c4b5fd' : 'linear-gradient(135deg,#7c3aed,#4f46e5)',
                  color: '#fff', fontSize: '1rem', fontWeight: 700, transition: 'all 0.2s', marginTop: 10,
                  boxShadow: generatingAll ? 'none' : '0 4px 16px rgba(124,58,237,0.35)',
                }}>
                  {generatingAll ? '⏳ Generating Blog + Video… please wait (60s)' : '🎬 Generate Blog + Video + Cross-Publish'}
                </button>
                <p style={{ color: '#d1d5db', fontSize: '0.72rem', marginTop: 10, textAlign: 'center' }}>
                  Blog → all platforms • Video script → YouTube (if configured) • LinkedIn video post • All cross-linked
                </p>
              </div>

              {/* Generate All Result */}
              {genAllResult && (
                <div style={{ marginTop: 16, background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 14, padding: '18px 20px' }}>
                  <div style={{ fontWeight: 700, color: '#16a34a', marginBottom: 12, fontSize: '0.95rem' }}>✅ Blog + Video Generated!</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {genAllResult.blogUrl && (() => {
                      const trackBlog = `${genAllResult.blogUrl}?utm_source=admin&utm_medium=auto-publish&utm_campaign=blog-video`
                      return (
                        <div>
                          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: 3 }}>📖 Blog (trackable link)</div>
                          <a href={trackBlog} target="_blank" style={{ color: '#4f46e5', fontSize: '0.82rem', wordBreak: 'break-all' }}>{trackBlog}</a>
                        </div>
                      )
                    })()}
                    {genAllResult.youtubeUrl && (() => {
                      const trackYT = `${genAllResult.youtubeUrl}?utm_source=admin&utm_medium=youtube&utm_campaign=blog-video`
                      return (
                        <div>
                          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: 3 }}>▶️ YouTube (trackable link)</div>
                          <a href={trackYT} target="_blank" style={{ color: '#dc2626', fontSize: '0.82rem' }}>{genAllResult.youtubeUrl}</a>
                        </div>
                      )
                    })()}
                    {genAllResult.summary && (
                      <div style={{ marginTop: 8, background: '#fff', borderRadius: 8, padding: '10px 14px', fontSize: '0.8rem', color: '#374151' }}>
                        {Object.entries(genAllResult.summary as Record<string, string>).map(([k, v]) => (
                          <div key={k} style={{ marginBottom: 4, display: 'flex', gap: 6 }}>
                            <span style={{ fontWeight: 600, minWidth: 80, textTransform: 'capitalize' }}>{k}:</span>
                            <span>{v}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {!genAllResult.youtubeUrl && (
                      <div style={{ marginTop: 6, padding: '10px 14px', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, fontSize: '0.8rem', color: '#92400e' }}>
                        💡 Video script generated! Next click of "Generate Blog + Video" will auto-upload to YouTube — script is ready.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {genError && (
                <div style={{ marginTop: 16, background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 12, padding: '14px 18px', color: '#dc2626', fontSize: '0.85rem' }}>❌ {genError}</div>
              )}

              {genResult?.success && (() => {
                const results: any[] = genResult.publishResults || [];
                const succeeded = results.filter((r: any) => r.success);
                const failed = results.filter((r: any) => !r.success);

                // Platform icons map
                const icons: Record<string, string> = {
                  'WordPress': '🌐', 'LinkedIn': '💼', 'Blogger': '📰', 'Bluesky': '🦋',
                  'Tumblr': '📓', 'Substack': '📬', 'Pinterest': '📌', 'LiveJournal': '📖',
                  'Twitter/X': '🐦', 'Telegram': '✈️', 'Dev.to': '👨‍💻',
                  'Mastodon': '🐘', 'Vocal.media': '🎙️', 'HubPages': '📄',
                };

                return (
                  <div style={{ marginTop: 16, background: '#fff', border: '1px solid #e8ecf4', borderRadius: 18, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                    {/* Header */}
                    <div style={{ background: 'linear-gradient(135deg,#16a34a,#15803d)', padding: '16px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ color: '#fff', fontWeight: 700, fontSize: '1rem' }}>✅ Blog Published!</div>
                        <div style={{ color: '#bbf7d0', fontSize: '0.8rem', marginTop: 2 }}>
                          {succeeded.length}/{results.length} platforms ✅ | {failed.length} ❌
                        </div>
                      </div>
                      <a href={`/blog/${genResult.post?.slug}`} target="_blank" style={{ background: '#fff', color: '#16a34a', fontWeight: 700, fontSize: '0.82rem', padding: '7px 14px', borderRadius: 9, textDecoration: 'none' }}>View Post →</a>
                    </div>

                    {/* Blog info */}
                    <div style={{ padding: '14px 22px', borderBottom: '1px solid #f0f0f0' }}>
                      <p style={{ fontWeight: 700, color: '#111827', fontSize: '0.9rem', marginBottom: 2 }}>{genResult.post?.title}</p>
                      <p style={{ color: '#9ca3af', fontSize: '0.75rem' }}>{genResult.post?.category} • {genResult.post?.reading_time}</p>
                    </div>

                    {/* Platform grid */}
                    <div style={{ padding: '14px 22px' }}>
                      <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>
                        Platform Status
                      </p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                        {results.map((r: any) => (
                          <div key={r.platform} style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            padding: '8px 10px', borderRadius: 10,
                            background: r.success ? '#f0fdf4' : r.error === 'Not configured' ? '#f9fafb' : '#fef2f2',
                            border: `1px solid ${r.success ? '#bbf7d0' : r.error === 'Not configured' ? '#e5e7eb' : '#fecaca'}`,
                          }}>
                            <span style={{ fontSize: '1rem' }}>{icons[r.platform] || '🔗'}</span>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#374151' }}>{r.platform}</div>
                              {r.success && r.url ? (
                                <a href={r.url} target="_blank" rel="noopener noreferrer"
                                  style={{ fontSize: '0.65rem', color: '#16a34a', textDecoration: 'none', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'block' }}>
                                  ✅ View post →
                                </a>
                              ) : r.success ? (
                                <div style={{ fontSize: '0.65rem', color: '#16a34a' }}>✅ Posted</div>
                              ) : r.error === 'Not configured' ? (
                                <div style={{ fontSize: '0.65rem', color: '#9ca3af' }}>⚙️ Not configured</div>
                              ) : (
                                <div style={{ fontSize: '0.65rem', color: '#dc2626', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                  ❌ {r.error?.slice(0, 35) || 'Failed'}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Fix hints for failed platforms */}
                      {failed.filter((r: any) => r.error !== 'Not configured' && r.error).length > 0 && (
                        <div style={{ marginTop: 12, padding: '10px 12px', background: '#fff7ed', borderRadius: 10, border: '1px solid #fed7aa' }}>
                          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#92400e', marginBottom: 6 }}>⚠️ Failed platforms — errors:</p>
                          {failed.filter((r: any) => r.error && r.error !== 'Not configured').map((r: any) => (
                            <p key={r.platform} style={{ fontSize: '0.7rem', color: '#b45309', marginBottom: 2 }}>
                              <strong>{r.platform}:</strong> {r.error?.slice(0, 80)}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* ── CATCH-UP TAB ────────────────────────────────────────────── */}
          {activeTab === 'catchup' && (
            <div style={{ maxWidth: 600 }}>
              <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#111827', marginBottom: 6 }}>🔄 Catch-up Blogs</h2>
                <p style={{ color: '#9ca3af', fontSize: '0.83rem', marginBottom: 24 }}>Generate blogs for missed days to keep publishing schedule consistent.</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                  {[1, 3, 6].map(n => (
                    <button key={n} onClick={() => runCatchup(n)} disabled={catchupLoading} style={{
                      padding: '16px', borderRadius: 14, border: '2px solid #fed7aa', background: catchupLoading ? '#f9fafb' : '#fff7ed',
                      color: catchupLoading ? '#d1d5db' : '#ea580c', fontWeight: 700, fontSize: '0.9rem', cursor: catchupLoading ? 'not-allowed' : 'pointer', transition: 'all 0.15s',
                    }}>
                      {catchupLoading ? '…' : `${n} Blog${n > 1 ? 's' : ''}`}
                    </button>
                  ))}
                </div>
              </div>
              {catchupResult.length > 0 && (
                <div style={{ marginTop: 16, background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', padding: '22px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                  <h3 style={{ fontWeight: 700, color: '#111827', marginBottom: 12 }}>Results ({catchupResult.length})</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {catchupResult.map((r, i) => (
                      <div key={i} style={{ padding: '12px 16px', borderRadius: 10, background: r.error ? '#fef2f2' : '#f0fdf4', color: r.error ? '#dc2626' : '#15803d', fontSize: '0.85rem', border: `1px solid ${r.error ? '#fecaca' : '#bbf7d0'}` }}>
                        {r.error ? `❌ ${r.error}` : `✅ ${r.title} — ${r.published} platforms`}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── SCHEDULE TAB ────────────────────────────────────────────── */}
          {activeTab === 'schedule' && (
            <div style={{ maxWidth: 800 }}>
              {!scheduleData ? (
                <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', padding: '40px', textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                  <button onClick={loadSchedule} style={{ background: '#f97316', color: '#fff', border: 'none', borderRadius: 12, padding: '12px 28px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>Load Schedule</button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ background: 'linear-gradient(135deg,#fff7ed,#ffedd5)', borderRadius: 18, border: '1px solid #fed7aa', padding: '22px 26px' }}>
                    <h2 style={{ fontWeight: 800, color: '#c2410c', marginBottom: 10, fontSize: '1.05rem' }}>📅 Today: {scheduleData.today?.dayName}</h2>
                    <p style={{ color: '#374151', marginBottom: 4, fontSize: '0.88rem' }}><strong>Content:</strong> {scheduleData.today?.contentType} blog</p>
                    <p style={{ color: '#374151', marginBottom: 4, fontSize: '0.88rem' }}><strong>Topic:</strong> {scheduleData.today?.topic}</p>
                    <p style={{ color: '#16a34a', fontSize: '0.82rem', marginTop: 6 }}>⏰ Auto-post: {scheduleData.today?.nextCron}</p>
                  </div>
                  <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                      <thead><tr style={{ background: '#f9fafb' }}>
                        {['Day','Content Type','Platforms','Priority'].map(h => <th key={h} style={{ textAlign: 'left', padding: '12px 18px', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e8ecf4' }}>{h}</th>)}
                      </tr></thead>
                      <tbody>
                        {scheduleData.weeklySchedule?.map((s: any, i: number) => (
                          <tr key={s.day} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                            <td style={{ padding: '11px 18px', fontWeight: 600, color: '#111827' }}>{s.day}</td>
                            <td style={{ padding: '11px 18px', color: '#f97316', textTransform: 'capitalize' }}>{s.contentType}</td>
                            <td style={{ padding: '11px 18px', color: '#9ca3af', fontSize: '0.78rem' }}>{s.platforms?.join(', ')}</td>
                            <td style={{ padding: '11px 18px' }}>
                              <span style={{ padding: '3px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700, background: s.priority === 'high' ? '#fef2f2' : '#f3f4f6', color: s.priority === 'high' ? '#dc2626' : '#6b7280' }}>{s.priority}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── BLOGS TAB ───────────────────────────────────────────────── */}
          {activeTab === 'blogs' && (
            <div style={{ maxWidth: 900 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '1.05rem' }}>All Blogs <span style={{ color: '#9ca3af', fontWeight: 500 }}>({blogs.length})</span></h2>
                <button onClick={loadBlogs} style={{ color: '#f97316', background: 'none', border: '1px solid #fed7aa', borderRadius: 8, padding: '6px 14px', fontSize: '0.8rem', cursor: 'pointer', fontWeight: 600 }}>↻ Refresh</button>
              </div>
              {blogsLoading ? (
                <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>Loading…</div>
              ) : blogs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af', background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4' }}>No blogs yet. Generate one!</div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {blogs.map(blog => (
                    <div key={blog.id} style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 1px 6px rgba(0,0,0,0.03)' }}>
                      {blog.featured_image && <img src={blog.featured_image} alt="" style={{ width: 60, height: 46, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }} />}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 600, color: '#111827', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.9rem' }}>{blog.title}</p>
                        <p style={{ color: '#9ca3af', fontSize: '0.72rem', marginTop: 3 }}>{blog.category} · {blog.reading_time} · {new Date(blog.published_at).toLocaleDateString('en-IN')}</p>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                        <a href={`/blog/${blog.slug}`} target="_blank" style={{ background: '#f97316', color: '#fff', fontSize: '0.75rem', padding: '6px 14px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>View</a>
                        <button onClick={() => deleteBlog(blog.id)} style={{ background: '#fef2f2', color: '#dc2626', fontSize: '0.75rem', padding: '6px 12px', borderRadius: 8, border: '1px solid #fecaca', cursor: 'pointer', fontWeight: 600 }}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── TRAFFIC TAB ─────────────────────────────────────────────── */}
          {activeTab === 'traffic' && (
            <div style={{ maxWidth: 1000 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '1.05rem' }}>Traffic Statistics</h2>
                <div style={{ display: 'flex', gap: 10 }}>
                  <select value={trafficDays} onChange={e => setTrafficDays(parseInt(e.target.value))} style={{ padding: '7px 12px', borderRadius: 9, border: '1px solid #e5e7eb', fontSize: '0.82rem', color: '#374151', background: '#fff' }}>
                    <option value={1}>Last 24h</option><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option>
                  </select>
                  <button onClick={loadTraffic} style={{ background: '#f97316', color: '#fff', border: 'none', borderRadius: 9, padding: '7px 16px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>Refresh</button>
                </div>
              </div>
              {trafficLoading && <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>Loading…</div>}
              {!trafficLoading && trafficStats && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
                    {[
                      { label: 'Total Visits', value: trafficStats.totalVisits, color: '#3b82f6', bg: '#eff6ff', border: '#bfdbfe' },
                      { label: 'Unique Pages', value: Object.keys(trafficStats.byPath).length, color: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe' },
                      { label: 'Countries', value: Object.keys(trafficStats.byCountry).length, color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
                    ].map(s => (
                      <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 14, padding: '18px 20px' }}>
                        <div style={{ color: '#9ca3af', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{s.label}</div>
                        <div style={{ color: s.color, fontSize: '2rem', fontWeight: 800 }}>{s.value}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    {[
                      { title: '👀 Top Pages', data: trafficStats.byPath, color: '#f97316' },
                      { title: '🌍 Countries', data: trafficStats.byCountry, color: '#3b82f6' },
                      { title: '📊 Source / Medium', data: trafficStats.bySourceMedium, color: '#8b5cf6' },
                      { title: '📱 Device Types', data: trafficStats.byDevice, color: '#ec4899' },
                    ].map(panel => (
                      <div key={panel.title} style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', padding: '18px 20px', boxShadow: '0 1px 6px rgba(0,0,0,0.03)' }}>
                        <h3 style={{ fontWeight: 600, color: '#374151', marginBottom: 14, fontSize: '0.88rem' }}>{panel.title}</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, maxHeight: 220, overflowY: 'auto' }}>
                          {Object.entries(panel.data as Record<string, number>).sort(([,a],[,b]) => b-a).slice(0,10).map(([key, count]) => (
                            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                              <span style={{ color: '#374151', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '75%' }}>{key}</span>
                              <span style={{ fontWeight: 700, color: panel.color, flexShrink: 0 }}>{count}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e8ecf4', overflow: 'hidden', boxShadow: '0 1px 6px rgba(0,0,0,0.03)' }}>
                    <div style={{ padding: '16px 20px', borderBottom: '1px solid #e8ecf4', fontWeight: 600, color: '#374151', fontSize: '0.88rem' }}>📋 Recent Visits</div>
                    <div style={{ maxHeight: 360, overflowY: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem' }}>
                        <thead><tr style={{ background: '#f9fafb', position: 'sticky', top: 0 }}>
                          {['Path','Country','Device','Referer','Time'].map(h => <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontWeight: 600, color: '#6b7280', borderBottom: '1px solid #e8ecf4' }}>{h}</th>)}
                        </tr></thead>
                        <tbody>
                          {trafficLogs.map((log, i) => (
                            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                              <td style={{ padding: '9px 16px', fontFamily: 'monospace', color: '#374151', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.path}</td>
                              <td style={{ padding: '9px 16px', color: '#6b7280' }}>{log.country || '—'}</td>
                              <td style={{ padding: '9px 16px', color: '#6b7280', textTransform: 'capitalize' }}>{log.device_type || '—'}</td>
                              <td style={{ padding: '9px 16px', color: '#9ca3af', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.referer || '—'}</td>
                              <td style={{ padding: '9px 16px', color: '#9ca3af', whiteSpace: 'nowrap' }}>{new Date(log.created_at).toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── TRENDING TAB ─────────────────────────────────────────────── */}
          {activeTab === 'trending-content' && (
            <div style={{ maxWidth: 1000 }}>
              <div style={{ background: 'linear-gradient(135deg,#fff7ed,#ffedd5)', borderRadius: 18, border: '1px solid #fed7aa', padding: '22px 26px', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 800, color: '#c2410c', marginBottom: 8, fontSize: '1.05rem' }}>🚀 Auto SEO Optimization</h3>
                <p style={{ color: '#92400e', fontSize: '0.85rem', marginBottom: 14 }}>Fetch trending Google searches and auto-optimize your tool pages.</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <select value={trendingCountry} onChange={e => setTrendingCountry(e.target.value)} style={{ padding: '8px 12px', borderRadius: 9, border: '1px solid #fed7aa', fontSize: '0.82rem', background: '#fff' }}>
                    <option value="US">🇺🇸 United States</option><option value="GB">🇬🇧 United Kingdom</option>
                    <option value="CA">🇨🇦 Canada</option><option value="AU">🇦🇺 Australia</option><option value="IN">🇮🇳 India</option>
                  </select>
                  <button onClick={runAutoOptimization} disabled={trendingLoading} style={{ padding: '9px 22px', background: trendingLoading ? '#fed7aa' : 'linear-gradient(135deg,#f97316,#ea580c)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: '0.88rem', cursor: trendingLoading ? 'not-allowed' : 'pointer' }}>
                    {trendingLoading ? '⏳ Running…' : '🚀 Run Auto Optimization'}
                  </button>
                  <button onClick={refreshTrendingQueries} disabled={trendingLoading} style={{ padding: '9px 18px', background: '#fff', color: '#3b82f6', border: '1px solid #bfdbfe', borderRadius: 10, fontWeight: 600, fontSize: '0.88rem', cursor: trendingLoading ? 'not-allowed' : 'pointer' }}>Refresh Trends</button>
                </div>
              </div>
              <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                {trendingLoading ? <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>Loading…</div> : (
                  <div style={{ maxHeight: 560, overflowY: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                      <thead><tr style={{ background: '#f9fafb', position: 'sticky', top: 0 }}>
                        {['#','Query','Score','Category','Type'].map(h => <th key={h} style={{ textAlign: 'left', padding: '12px 18px', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e8ecf4' }}>{h}</th>)}
                      </tr></thead>
                      <tbody>
                        {trendingQueries.length === 0 ? (
                          <tr><td colSpan={5} style={{ padding: '60px', textAlign: 'center', color: '#9ca3af' }}>No data yet — click Refresh Trends</td></tr>
                        ) : trendingQueries.map((t, i) => (
                          <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                            <td style={{ padding: '11px 18px', color: '#9ca3af', fontWeight: 600 }}>{i+1}</td>
                            <td style={{ padding: '11px 18px', fontWeight: 600, color: '#111827' }}>{t.query}</td>
                            <td style={{ padding: '11px 18px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span style={{ fontWeight: 700, color: '#f97316' }}>{t.score}</span>
                                <div style={{ width: 80, height: 5, background: '#f3f4f6', borderRadius: 999 }}>
                                  <div style={{ width: `${Math.min(t.score,100)}%`, height: '100%', background: '#f97316', borderRadius: 999 }} />
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: '11px 18px' }}><span style={{ padding: '3px 10px', background: '#eff6ff', color: '#3b82f6', borderRadius: 999, fontSize: '0.75rem', fontWeight: 600 }}>{t.category}</span></td>
                            <td style={{ padding: '11px 18px' }}><span style={{ padding: '3px 10px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 700, background: t.trendType === 'rising' ? '#f0fdf4' : '#f5f3ff', color: t.trendType === 'rising' ? '#16a34a' : '#7c3aed' }}>{t.trendType === 'rising' ? '📈 Rising' : '⭐ Top'}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── VIDEO STUDIO TAB ─────────────────────────────────────────── */}
          {activeTab === 'video-studio' && (
            <VideoStudioTab
              topic={videoStudioTopic} setTopic={setVideoStudioTopic}
              toolName={videoStudioToolName} setToolName={setVideoStudioToolName}
              toolSlug={videoStudioToolSlug} setToolSlug={setVideoStudioToolSlug}
              loading={videoStudioLoading} script={videoStudioScript} clips={videoStudioClips}
              error={videoStudioError} onGenerate={generateVideo}
            />
          )}

          {/* ── SOCIAL MEDIA TAB ─────────────────────────────────────────── */}
          {activeTab === 'social' && (
            <div style={{ maxWidth: 720 }}>
              <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '20px 24px', borderBottom: '1px solid #e8ecf4', background: 'linear-gradient(135deg,#eff6ff,#dbeafe)' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: '#0077b5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: '1rem' }}>in</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: '#111827', fontSize: '0.95rem' }}>LinkedIn Auto-Posting</div>
                    <div style={{ color: '#6b7280', fontSize: '0.78rem' }}>Posts automatically when a blog is generated</div>
                  </div>
                  <button onClick={checkLinkedinStatus} disabled={linkedinLoading} style={{ padding: '8px 16px', background: '#fff', border: '1px solid #bfdbfe', borderRadius: 9, color: '#3b82f6', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}>
                    {linkedinLoading ? '🔄 Checking…' : '🔍 Check Status'}
                  </button>
                </div>
                <div style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {linkedinStatus && (
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '14px 18px', borderRadius: 12, background: linkedinStatus.token_valid ? '#f0fdf4' : linkedinStatus.configured ? '#fef2f2' : '#fffbeb', border: `1px solid ${linkedinStatus.token_valid ? '#bbf7d0' : linkedinStatus.configured ? '#fecaca' : '#fde68a'}` }}>
                      <span style={{ fontSize: '1.4rem' }}>{linkedinStatus.token_valid ? '✅' : linkedinStatus.configured ? '❌' : '⚠️'}</span>
                      <div>
                        <p style={{ fontWeight: 700, color: linkedinStatus.token_valid ? '#15803d' : linkedinStatus.configured ? '#dc2626' : '#92400e', fontSize: '0.88rem' }}>
                          {linkedinStatus.token_valid ? 'Token valid — Connected!' : linkedinStatus.configured ? `Token expired (HTTP ${linkedinStatus.status})` : 'Not configured'}
                        </p>
                        {linkedinStatus.profile && <p style={{ color: '#16a34a', fontSize: '0.8rem', marginTop: 4 }}>Posting as: <strong>{linkedinStatus.profile.name}</strong></p>}
                        {!linkedinStatus.token_valid && linkedinStatus.configured && <p style={{ color: '#dc2626', fontSize: '0.8rem', marginTop: 4 }}>{linkedinStatus.error}</p>}
                        {!linkedinStatus.configured && <p style={{ color: '#92400e', fontSize: '0.8rem', marginTop: 4 }}>Set LINKEDIN_ACCESS_TOKEN in your .env</p>}
                      </div>
                    </div>
                  )}
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={testLinkedinDryRun} disabled={linkedinTestLoading} style={{ flex: 1, padding: '11px', borderRadius: 12, background: '#eff6ff', border: '2px solid #bfdbfe', color: '#1d4ed8', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>
                      {linkedinTestLoading ? '🔄 Testing…' : '🔍 Verify Token Only'}
                    </button>
                    <button onClick={testLinkedinRealPost} disabled={linkedinTestLoading} style={{ flex: 1, padding: '11px', borderRadius: 12, background: '#0077b5', border: 'none', color: '#fff', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>
                      {linkedinTestLoading ? '🔄 Posting…' : '🚀 Send Test Post'}
                    </button>
                  </div>
                  {linkedinTestResult && (
                    <div style={{ padding: '14px 18px', borderRadius: 12, background: linkedinTestResult.success ? '#f0fdf4' : '#fef2f2', border: `1px solid ${linkedinTestResult.success ? '#bbf7d0' : '#fecaca'}`, color: linkedinTestResult.success ? '#15803d' : '#dc2626', fontSize: '0.85rem' }}>
                      <p style={{ fontWeight: 700 }}>{linkedinTestResult.message || (linkedinTestResult.success ? '✅ Success' : '❌ Failed')}</p>
                      {linkedinTestResult.profile && <p style={{ marginTop: 6 }}>Profile: <strong>{linkedinTestResult.profile.name}</strong></p>}
                      {linkedinTestResult.error && <p style={{ marginTop: 6 }}>{linkedinTestResult.error}</p>}
                    </div>
                  )}
                  <div style={{ background: '#eff6ff', borderRadius: 12, padding: '14px 18px', fontSize: '0.82rem', color: '#1e40af', border: '1px solid #bfdbfe' }}>
                    <p style={{ fontWeight: 700, marginBottom: 4 }}>ℹ️ Auto-posting is already wired in</p>
                    <p style={{ color: '#3b82f6', lineHeight: 1.5 }}>Every time you click <strong>Generate Blog</strong> or the cron runs, LinkedIn is automatically included. Just set the token and it starts working.</p>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { name: 'Twitter / X', icon: '🐦', env: 'TWITTER_API_KEY' },
                  { name: 'Telegram', icon: '✈️', env: 'TELEGRAM_BOT_TOKEN' },
                  { name: 'Bluesky', icon: '🦋', env: 'BLUESKY_APP_PASSWORD' },
                  { name: 'Dev.to', icon: '👩‍💻', env: 'DEVTO_API_KEY' },
                ].map(p => (
                  <div key={p.name} style={{ background: '#fff', border: '1px solid #e8ecf4', borderRadius: 14, padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: '1.5rem' }}>{p.icon}</span>
                    <div>
                      <p style={{ fontWeight: 600, color: '#111827', fontSize: '0.88rem' }}>{p.name}</p>
                      <p style={{ color: '#9ca3af', fontSize: '0.72rem', marginTop: 2 }}>via <code style={{ background: '#f3f4f6', padding: '1px 5px', borderRadius: 4 }}>{p.env}</code></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── ADMIN ACCESS LOGS TAB ────────────────────────────────────── */}
          {activeTab === 'admin-access' && (
            <div style={{ maxWidth: 1000 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '1.05rem' }}>Access Logs</h2>
                <button onClick={loadAdminAccessLogs} style={{ background: '#f97316', color: '#fff', border: 'none', borderRadius: 9, padding: '7px 16px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>Refresh</button>
              </div>
              {adminAccessLoading ? <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>Loading…</div> : (
                <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                  <div style={{ maxHeight: 500, overflowY: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                      <thead><tr style={{ background: '#f9fafb', position: 'sticky', top: 0 }}>
                        {['Time','IP','Country','Device','Referer','Result'].map(h => <th key={h} style={{ textAlign: 'left', padding: '11px 16px', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e8ecf4' }}>{h}</th>)}
                      </tr></thead>
                      <tbody>
                        {adminAccessLogs.length === 0 ? (
                          <tr><td colSpan={6} style={{ padding: '60px', textAlign: 'center', color: '#9ca3af' }}>No access attempts yet</td></tr>
                        ) : adminAccessLogs.map((log, i) => (
                          <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                            <td style={{ padding: '9px 16px', color: '#6b7280', whiteSpace: 'nowrap' }}>{new Date(log.created_at).toLocaleString()}</td>
                            <td style={{ padding: '9px 16px', fontFamily: 'monospace', color: '#374151' }}>{log.ip || '—'}</td>
                            <td style={{ padding: '9px 16px', color: '#6b7280' }}>{log.country || '—'}</td>
                            <td style={{ padding: '9px 16px', color: '#9ca3af', maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.user_agent?.slice(0, 40) || '—'}</td>
                            <td style={{ padding: '9px 16px', color: '#9ca3af', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{log.referer || '—'}</td>
                            <td style={{ padding: '9px 16px' }}><span style={{ padding: '3px 10px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700, background: log.success ? '#f0fdf4' : '#fef2f2', color: log.success ? '#16a34a' : '#dc2626' }}>{log.success ? '✅ Yes' : '❌ No'}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── SYSTEM LOGS TAB ─────────────────────────────────────────── */}
          {activeTab === 'logs' && (
            <div style={{ maxWidth: 900 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '1.05rem' }}>System Logs</h2>
                <button onClick={loadLogs} style={{ background: '#f97316', color: '#fff', border: 'none', borderRadius: 9, padding: '7px 16px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>Refresh</button>
              </div>
              <div style={{ background: '#111827', borderRadius: 18, border: '1px solid #374151', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.1)' }}>
                <div style={{ padding: '10px 16px', borderBottom: '1px solid #374151', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
                  <span style={{ color: '#6b7280', fontSize: '0.72rem', marginLeft: 8 }}>system.log</span>
                </div>
                <div style={{ maxHeight: 480, overflowY: 'auto', padding: '16px', fontFamily: 'monospace', fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {logsLoading && <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>Loading logs…</p>}
                  {!logsLoading && logs.length === 0 && <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>No logs today yet.</p>}
                  {logs.map((log, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, color: log.level === 'ERROR' ? '#f87171' : log.level === 'SUCCESS' ? '#4ade80' : log.level === 'WARN' ? '#fbbf24' : '#9ca3af' }}>
                      <span style={{ color: '#4b5563', flexShrink: 0 }}>{log.timestamp?.slice(11, 19)}</span>
                      <span style={{ flexShrink: 0, fontWeight: 700 }}>[{log.module}]</span>
                      <span style={{ wordBreak: 'break-all' }}>{log.message}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── 404 ERRORS TAB ──────────────────────────────────────────── */}
          {activeTab === '404' && (
            <div style={{ maxWidth: 900 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <h2 style={{ fontWeight: 700, color: '#111827', fontSize: '1.05rem' }}>404 Error Logs</h2>
                <button onClick={load404Logs} style={{ background: '#f97316', color: '#fff', border: 'none', borderRadius: 9, padding: '7px 16px', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>Refresh</button>
              </div>
              <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #e8ecf4', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                <div style={{ maxHeight: 500, overflowY: 'auto' }}>
                  {notFoundLoading ? <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>Loading…</div> : notFoundLogs.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af' }}>No 404 errors logged yet.</div>
                  ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                      <thead><tr style={{ background: '#f9fafb', position: 'sticky', top: 0 }}>
                        {['Path','Referer','Timestamp'].map(h => <th key={h} style={{ textAlign: 'left', padding: '11px 18px', fontWeight: 600, color: '#374151', borderBottom: '1px solid #e8ecf4' }}>{h}</th>)}
                      </tr></thead>
                      <tbody>
                        {notFoundLogs.map((log, i) => (
                          <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                            <td style={{ padding: '10px 18px', fontFamily: 'monospace', color: '#dc2626', fontSize: '0.78rem' }}>{log.path}</td>
                            <td style={{ padding: '10px 18px', color: '#6b7280', maxWidth: 220, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.78rem' }}>{log.referer || '—'}</td>
                            <td style={{ padding: '10px 18px', color: '#9ca3af', whiteSpace: 'nowrap', fontSize: '0.78rem' }}>{new Date(log.created_at).toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
