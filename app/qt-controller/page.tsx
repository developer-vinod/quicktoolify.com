'use client';
import { useState, useEffect } from 'react';
import VideoStudioTab from '@/components/VideoStudioTab';

type Tab = 'generate' | 'catchup' | 'schedule' | 'blogs' | 'logs' | '404' | 'traffic' | 'admin-access' | 'trending-content' | 'video-studio' | 'social';

type GenerateMode = 'auto' | 'custom';

interface BlogMeta {
  id: string; slug: string; title: string; excerpt: string;
  category: string; reading_time: string; published_at: string; featured_image?: string;
}

const TABS: [Tab, string][] = [
  ['generate', '⚡ Generate'],
  ['catchup', '🔄 Catch-up'],
  ['schedule', '📅 Schedule'],
  ['blogs', '📝 All Blogs'],
  ['traffic', '📊 Traffic Stats'],
  ['trending-content', '📈 Trending Content'],
  ['video-studio', '🎬 Video Studio'],
  ['admin-access', '🔐 Admin Access Logs'],
  ['social', '🔗 Social Media'],
  ['logs', '📋 Logs'],
  ['404', '🔍 404 Errors'],
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<Tab>('generate');

  // Generate tab
  const [topic, setTopic] = useState('');
  const [mode, setMode] = useState<GenerateMode>('auto');
  const [generating, setGenerating] = useState(false);
  const [genResult, setGenResult] = useState<any>(null);
  const [genError, setGenError] = useState('');

  // Catch-up tab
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
  
  // Admin Access Logs tab
  const [adminAccessLogs, setAdminAccessLogs] = useState<any[]>([]);
  const [adminAccessLoading, setAdminAccessLoading] = useState(false);

  // Trending Content tab
  const [trendingQueries, setTrendingQueries] = useState<any[]>([]);
  const [trendingLoading, setTrendingLoading] = useState(false);
  const [trendingCountry, setTrendingCountry] = useState('US');
  const [trendingDays, setTrendingDays] = useState(7);

  // Video Studio tab — state only (rendering done in VideoStudio component)
  const [videoStudioTopic, setVideoStudioTopic] = useState('');
  const [videoStudioToolName, setVideoStudioToolName] = useState('');
  const [videoStudioToolSlug, setVideoStudioToolSlug] = useState('');
  const [videoStudioLoading, setVideoStudioLoading] = useState(false);
  const [videoStudioScript, setVideoStudioScript] = useState<any>(null);
  const [videoStudioClips, setVideoStudioClips] = useState<string[]>([]);
  const [videoStudioError, setVideoStudioError] = useState('');

  // Social Media tab — LinkedIn
  const [linkedinStatus, setLinkedinStatus] = useState<any>(null);
  const [linkedinLoading, setLinkedinLoading] = useState(false);
  const [linkedinTestResult, setLinkedinTestResult] = useState<any>(null);
  const [linkedinTestLoading, setLinkedinTestLoading] = useState(false);

  async function checkLinkedinStatus() {
    setLinkedinLoading(true);
    try {
      const res = await fetch('/api/admin/linkedin-test');
      const data = await res.json();
      setLinkedinStatus(data);
    } catch (e: any) {
      setLinkedinStatus({ configured: false, error: e.message });
    }
    setLinkedinLoading(false);
  }

  async function testLinkedinDryRun() {
    setLinkedinTestLoading(true);
    setLinkedinTestResult(null);
    try {
      const res = await fetch('/api/admin/linkedin-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dry_run: true }),
      });
      const data = await res.json();
      setLinkedinTestResult(data);
    } catch (e: any) {
      setLinkedinTestResult({ success: false, error: e.message });
    }
    setLinkedinTestLoading(false);
  }

  async function testLinkedinRealPost() {
    if (!confirm('This will publish a real TEST post on your LinkedIn. Continue?')) return;
    setLinkedinTestLoading(true);
    setLinkedinTestResult(null);
    try {
      const res = await fetch('/api/admin/linkedin-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dry_run: false }),
      });
      const data = await res.json();
      setLinkedinTestResult(data);
    } catch (e: any) {
      setLinkedinTestResult({ success: false, error: e.message });
    }
    setLinkedinTestLoading(false);
  }
>>>>>>> Stashed changes

  async function generateBlog() {
    setGenerating(true); setGenResult(null); setGenError('');
    if (mode === 'custom' && !topic.trim()) {
      setGenError('Please enter a custom topic or switch to AI mode.');
      setGenerating(false);
      return;
    }

    try {
      const res = await fetch('/api/admin/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: topic.trim() || undefined, mode }),
      });
      const data = await res.json();
      if (data.success) {
        setGenResult(data); setTopic('');
        loadBlogs();
      } else setGenError(data.message || 'Generation failed');
    } catch (e: any) { setGenError(e.message); }
    setGenerating(false);
  }

  async function runCatchup(count: number) {
    setCatchupLoading(true); setCatchupResult([]);
    try {
      const res = await fetch('/api/admin/catchup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count }),
      });
      const data = await res.json();
      if (data.success) setCatchupResult(data.results || []);
      else setCatchupResult([{ error: data.message }]);
    } catch (e: any) { setCatchupResult([{ error: e.message }]); }
    setCatchupLoading(false);
  }

  async function loadSchedule() {
    const res = await fetch('/api/admin/schedule');
    const data = await res.json();
    if (data.success) setScheduleData(data);
  }

  async function loadBlogs() {
    setBlogsLoading(true);
    const res = await fetch('/api/admin/blogs');
    const data = await res.json();
    if (data.blogs) setBlogs(data.blogs);
    setBlogsLoading(false);
  }

  async function deleteBlog(id: string) {
    if (!confirm('Delete this blog?')) return;
    await fetch('/api/admin/blogs', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    loadBlogs();
  }

  async function loadLogs() {
    setLogsLoading(true);
    const res = await fetch('/api/admin/logs');
    const data = await res.json();
    if (data.logs) setLogs(data.logs);
    setLogsLoading(false);
  }
  async function load404Logs() {
    setNotFoundLoading(true);
    const res = await fetch('/api/admin/404-logs');
    const data = await res.json();
    if (data.logs) setNotFoundLogs(data.logs);
    setNotFoundLoading(false);
  }
  
  async function loadTraffic() {
    setTrafficLoading(true);
    const res = await fetch(`/api/admin/traffic?days=${trafficDays}`);
    const data = await res.json();
    if (data.stats) setTrafficStats(data.stats);
    if (data.logs) setTrafficLogs(data.logs);
    setTrafficLoading(false);
  }
  
  async function loadAdminAccessLogs() {
    setAdminAccessLoading(true);
    const res = await fetch('/api/admin/access-logs');
    const data = await res.json();
    if (data.logs) setAdminAccessLogs(data.logs);
    setAdminAccessLoading(false);
  }

  async function loadTrendingQueries() {
    setTrendingLoading(true);
    try {
      const res = await fetch(`/api/admin/trending?days=${trendingDays}&country=${trendingCountry}`);
      const data = await res.json();
      if (data.success) setTrendingQueries(data.trends || []);
    } catch (error) {
      console.error('Error loading trends:', error);
    }
    setTrendingLoading(false);
  }

  async function refreshTrendingQueries() {
    setTrendingLoading(true);
    try {
      const res = await fetch('/api/admin/trending', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country: trendingCountry, autoGenerate: false })
      });
      const data = await res.json();
      if (data.success) setTrendingQueries(data.trends || []);
    } catch (error) {
      console.error('Error refreshing trends:', error);
    }
    setTrendingLoading(false);
  }

  async function runAutoOptimization() {
    if (!confirm(`Run automatic SEO optimization for ${trendingCountry}?`)) return;
    setTrendingLoading(true);
    try {
      const res = await fetch('/api/admin/auto-optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ country: trendingCountry })
      });
      const data = await res.json();
      if (data.success) {
        alert(`✅ Optimization complete! Fetched ${data.trendsCount} trends and optimized ${data.optimizedPagesCount} pages.`);
        loadTrendingQueries();
      } else {
        alert('❌ Optimization failed: ' + data.message);
      }
    } catch (error) {
      console.error('Error auto-optimizing:', error);
      alert('❌ Error running optimization');
    }
    setTrendingLoading(false);
  }

  async function generateVideo() {
    if (!videoStudioTopic.trim()) { setVideoStudioError('Please enter a topic or tool name.'); return; }
    setVideoStudioLoading(true); setVideoStudioScript(null); setVideoStudioError('');
    try {
      const res = await fetch('/api/admin/video-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: videoStudioTopic.trim(),
          toolName: videoStudioToolName.trim() || undefined,
          toolSlug: videoStudioToolSlug.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setVideoStudioScript(data.script);
        setVideoStudioClips(data.videoClips || []);
      } else {
        setVideoStudioError(data.message || 'Video generation failed');
      }
    } catch (e: any) { setVideoStudioError(e.message); }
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

  // ── Main admin ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">QuickToolify Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">QuickToolify blog publishing and site management</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id)} data-tab={id}
              className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition ${
                activeTab === id ? 'border-orange-500 text-orange-600' : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid gap-4 mb-8 md:grid-cols-[1.8fr_auto]">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
            <p className="text-sm text-gray-500 uppercase tracking-[0.2em] mb-3">Website Blog Page</p>
            <div className="flex items-end gap-4">
              <div>
                <p className="text-4xl font-bold text-gray-900">{blogsLoading ? '...' : blogs.length}</p>
                <p className="text-sm text-gray-500 mt-1">Published posts visible on / and /blog</p>
              </div>
              <div className="rounded-full bg-orange-50 text-orange-700 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em]">Live</div>
            </div>
            {blogs[0] && (
              <p className="mt-4 text-sm text-gray-600">
                Latest: <span className="font-semibold">{blogs[0].title}</span>
              </p>
            )}
          </div>
          <div className="flex items-center justify-end">
            <a href="/blog" target="_blank" rel="noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500 transition">
              View Blog Page
            </a>
          </div>
        </div>

        {/* ── GENERATE TAB ────────────────────────────────────────────── */}
        {activeTab === 'generate' && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-5">Generate QuickToolify Blog</h2>
              <p className="text-sm text-gray-500 mb-4">Publish a new AI-written blog directly to the website blog page.</p>

              {/* Mode selector */}
              <div className="flex gap-3 mb-4">
                {(['auto', 'custom'] as const).map(m => (
                  <button key={m} onClick={() => setMode(m)}
                    className={`flex-1 py-2.5 rounded-xl font-medium text-sm border-2 transition ${
                      mode === m ? 'bg-orange-600 border-orange-600 text-white' : 'border-gray-200 text-gray-600 hover:border-orange-300'
                    }`}>
                    {m === 'auto' ? '🤖 AI Topic' : '✍️ Custom Topic'}
                  </button>
                ))}
              </div>

              {/* Topic input */}
              <input
                type="text" placeholder="Enter custom blog topic when in Custom Topic mode"
                value={topic} onChange={e => setTopic(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 mb-4 focus:outline-none focus:border-orange-400"
              />

              <button onClick={generateBlog} disabled={generating}
                className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-orange-300 text-white font-bold py-4 rounded-xl text-lg transition">
                {generating ? '🔄 Generating... hold on' : '🚀 Generate Blog'}
              </button>
              <p className="text-xs text-gray-400 mt-3">Generated posts are saved to the website blog page automatically.</p>
            </div>

            {/* Error */}
            {genError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700">
                ❌ {genError}
              </div>
            )}

            {/* Success */}
            {genResult?.success && (() => {
              const results: any[] = genResult.publishResults || [];
              const succeeded = results.filter((r: any) => r.success);
              const failed = results.filter((r: any) => !r.success);

              const platformMeta: Record<string, { icon: string; color: string; bg: string; border: string }> = {
                'Blogger':      { icon: 'B',  color: 'text-orange-700', bg: 'bg-orange-50',  border: 'border-orange-200' },
                'WordPress':    { icon: 'W',  color: 'text-blue-700',   bg: 'bg-blue-50',    border: 'border-blue-200'   },
                'LinkedIn':     { icon: 'in', color: 'text-white',      bg: 'bg-[#0077b5]',  border: 'border-[#0077b5]'  },
                'Dev.to':       { icon: 'D',  color: 'text-gray-900',   bg: 'bg-gray-100',   border: 'border-gray-300'   },
                'Twitter/X':    { icon: '𝕏',  color: 'text-white',      bg: 'bg-black',      border: 'border-gray-700'   },
                'Substack':     { icon: 'S',  color: 'text-orange-900', bg: 'bg-orange-50',  border: 'border-orange-300' },
                'Tumblr':       { icon: 't',  color: 'text-white',      bg: 'bg-[#35465c]',  border: 'border-[#35465c]'  },
                'Telegram':     { icon: '✈',  color: 'text-white',      bg: 'bg-[#2CA5E0]',  border: 'border-[#2CA5E0]'  },
                'Mastodon':     { icon: 'M',  color: 'text-white',      bg: 'bg-[#6364FF]',  border: 'border-[#6364FF]'  },
                'Bluesky':      { icon: '🦋', color: 'text-blue-900',   bg: 'bg-blue-50',    border: 'border-blue-300'   },
                'Vocal.media':  { icon: 'V',  color: 'text-gray-600',   bg: 'bg-gray-100',   border: 'border-gray-300'   },
                'HubPages':     { icon: 'H',  color: 'text-red-700',    bg: 'bg-red-50',     border: 'border-red-200'    },
              };

              return (
                <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                  {/* Top bar */}
                  <div className="bg-green-600 px-6 py-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-bold text-lg">✅ Blog Generated & Published!</h3>
                      <p className="text-green-100 text-sm mt-0.5">
                        {succeeded.length} of {results.length} platforms succeeded
                        {failed.length > 0 && ` · ${failed.length} failed`}
                      </p>
                    </div>
                    <a href={`/blog/${genResult.post?.slug}`} target="_blank"
                      className="bg-white text-green-700 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-green-50 transition whitespace-nowrap">
                      View Blog →
                    </a>
                  </div>

                  {/* Blog meta */}
                  <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                    <p className="font-semibold text-gray-900">{genResult.post?.title}</p>
                    <p className="text-gray-500 text-sm mt-1">{genResult.post?.excerpt?.slice(0, 130)}...</p>
                  </div>

                  {/* Platform results grid */}
                  <div className="p-5">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                      Cross-posting results
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {results.map((r: any) => {
                        const meta = platformMeta[r.platform] || { icon: '•', color: 'text-gray-700', bg: 'bg-gray-100', border: 'border-gray-200' };
                        return (
                          <div key={r.platform}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${
                              r.success
                                ? 'bg-green-50 border-green-200'
                                : 'bg-gray-50 border-gray-200'
                            }`}>
                            {/* Platform icon */}
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${meta.bg} ${meta.color} ${meta.border} border`}>
                              {meta.icon}
                            </div>

                            {/* Name + status */}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-800">{r.platform}</p>
                              {r.success ? (
                                <p className="text-xs text-green-600 font-medium">✅ Posted successfully</p>
                              ) : (
                                <p className="text-xs text-gray-500 truncate" title={r.error}>
                                  {r.error?.includes('Not configured')
                                    ? '⚙️ Not configured'
                                    : r.error?.includes('No public API')
                                    ? '🚫 No API available'
                                    : r.error?.includes('expired') || r.error?.includes('401')
                                    ? '🔑 Token expired'
                                    : `❌ ${r.error?.slice(0, 45) || 'Failed'}`}
                                </p>
                              )}
                            </div>

                            {/* Link if available */}
                            {r.success && r.url && (
                              <a href={r.url} target="_blank" rel="noreferrer"
                                className="text-xs text-blue-600 hover:underline shrink-0">
                                View →
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Summary footer */}
                    {failed.length > 0 && (
                      <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-xs text-yellow-800">
                        <strong>💡 Tip:</strong> Platforms showing "Not configured" need their API keys set in <code className="bg-yellow-100 px-1 rounded">.env</code>.
                        Go to the <button
                          onClick={() => {
                            // Switch to social tab
                            const el = document.querySelector('[data-tab="social"]') as HTMLElement;
                            el?.click();
                          }}
                          className="underline font-semibold">🔗 Social Media</button> tab to configure them.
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
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-2">🔄 Generate Missed Blogs</h2>
              <p className="text-gray-500 text-sm mb-5">
                Last post was 2 Jun. Generate catch-up blogs for June 3–8 (6 missed days).
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[1, 3, 6].map(n => (
                  <button key={n} onClick={() => runCatchup(n)} disabled={catchupLoading}
                    className="bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white py-4 rounded-xl font-bold">
                    {catchupLoading ? '...' : `Generate ${n} Blog${n > 1 ? 's' : ''}`}
                  </button>
                ))}
              </div>
            </div>

            {catchupResult.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-3">Results ({catchupResult.length})</h3>
                <div className="space-y-2">
                  {catchupResult.map((r, i) => (
                    <div key={i} className={`p-3 rounded-xl text-sm ${r.error ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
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
          <div className="space-y-5">
            {!scheduleData ? (
              <div className="bg-white rounded-2xl p-6 text-center">
                <button onClick={loadSchedule} className="bg-orange-600 text-white px-8 py-3 rounded-xl font-bold">
                  Load Schedule
                </button>
              </div>
            ) : (
              <>
                <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-orange-800 mb-1">📅 Today: {scheduleData.today?.dayName}</h2>
                  <p className="text-gray-700"><strong>Content:</strong> {scheduleData.today?.contentType} blog</p>
                  <p className="text-gray-700"><strong>Topic:</strong> {scheduleData.today?.topic}</p>
                  <p className="text-gray-600 text-sm mt-1"><strong>Platforms:</strong> {scheduleData.today?.platforms?.join(', ')}</p>
                  <p className="text-green-700 text-sm mt-2">⏰ Auto-post: {scheduleData.today?.nextCron}</p>
                </div>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Day</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Content Type</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Platforms</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Priority</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scheduleData.weeklySchedule?.map((s: any, i: number) => (
                        <tr key={s.day} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-3 font-medium">{s.day}</td>
                          <td className="px-4 py-3 capitalize text-orange-700">{s.contentType}</td>
                          <td className="px-4 py-3 text-gray-500 text-xs">{s.platforms?.join(', ')}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${s.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'}`}>
                              {s.priority}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}

        {/* ── BLOGS TAB ───────────────────────────────────────────────── */}
        {activeTab === 'blogs' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-900">All Blogs ({blogs.length})</h2>
              <button onClick={loadBlogs} className="text-orange-600 text-sm hover:underline">Refresh</button>
            </div>
            {blogsLoading ? (
              <p className="text-center text-gray-400 py-10">Loading...</p>
            ) : blogs.length === 0 ? (
              <p className="text-center text-gray-400 py-10">No blogs yet. Generate one!</p>
            ) : (
              <div className="space-y-3">
                {blogs.map(blog => (
                  <div key={blog.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
                    {blog.featured_image && (
                      <img src={blog.featured_image} alt="" className="w-16 h-12 object-cover rounded-lg" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{blog.title}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{blog.category} · {blog.reading_time} · {new Date(blog.published_at).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div className="flex gap-2">
                      <a href={`/blog/${blog.slug}`} target="_blank"
                        className="bg-orange-600 text-white text-xs px-3 py-2 rounded-lg hover:bg-orange-500">View</a>
                      <button onClick={() => deleteBlog(blog.id)}
                        className="bg-red-50 text-red-600 text-xs px-3 py-2 rounded-lg hover:bg-red-100 border border-red-100">Del</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── LOGS TAB ────────────────────────────────────────────────── */}
        {activeTab === 'logs' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-900">System Logs</h2>
              <button onClick={loadLogs} className="text-orange-600 text-sm hover:underline">Refresh</button>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="max-h-96 overflow-y-auto p-4 font-mono text-xs space-y-1">
                {logsLoading && <p className="text-gray-400 text-center py-4">Loading logs...</p>}
                {!logsLoading && logs.length === 0 && <p className="text-gray-400 text-center py-4">No logs today yet.</p>}
                {logs.map((log, i) => (
                  <div key={i} className={`flex gap-2 ${log.level === 'ERROR' ? 'text-red-600' : log.level === 'SUCCESS' ? 'text-green-600' : log.level === 'WARN' ? 'text-yellow-600' : 'text-gray-500'}`}>
                    <span className="text-gray-400 shrink-0">{log.timestamp?.slice(11, 19)}</span>
                    <span className="shrink-0 font-bold">[{log.module}]</span>
                    <span className="break-all">{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        {/* ── 404 TAB ────────────────────────────────────────────────── */}
        {activeTab === '404' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-900">404 Error Logs</h2>
              <button onClick={load404Logs} className="text-orange-600 text-sm hover:underline">Refresh</button>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="max-h-96 overflow-y-auto">
                {notFoundLoading && <p className="text-gray-400 text-center py-4">Loading 404 logs...</p>}
                {!notFoundLoading && notFoundLogs.length === 0 && <p className="text-gray-400 text-center py-4">No 404 errors logged yet.</p>}
                {!notFoundLoading && notFoundLogs.length > 0 && (
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Path</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Referer</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Timestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {notFoundLogs.map((log, i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                          <td className="px-4 py-3 font-mono text-xs text-gray-800">{log.path}</td>
                          <td className="px-4 py-3 font-mono text-xs text-gray-600">{log.referer || '-'}</td>
                          <td className="px-4 py-3 text-xs text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}
        
        {/* ── TRAFFIC TAB ────────────────────────────────────────────────── */}
        {activeTab === 'traffic' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-900">📊 Traffic Statistics</h2>
              <div className="flex items-center gap-3">
                <select 
                  value={trafficDays}
                  onChange={(e) => setTrafficDays(parseInt(e.target.value))}
                  className="px-3 py-2 rounded-lg border border-gray-300 text-sm"
                >
                  <option value={1}>Last 24 Hours</option>
                  <option value={7}>Last 7 Days</option>
                  <option value={30}>Last 30 Days</option>
                </select>
                <button onClick={loadTraffic} className="text-orange-600 text-sm hover:underline">Refresh</button>
              </div>
            </div>
            
            {trafficLoading && <p className="text-gray-400 text-center py-10">Loading traffic data...</p>}
            
            {!trafficLoading && trafficStats && (
              <div className="space-y-5">
                {/* Total Visits */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
                    <p className="text-xs text-blue-600 uppercase tracking-wider mb-2">Total Visits</p>
                    <p className="text-4xl font-bold text-blue-900">{trafficStats.totalVisits}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200">
                    <p className="text-xs text-purple-600 uppercase tracking-wider mb-2">Unique Pages</p>
                    <p className="text-4xl font-bold text-purple-900">{Object.keys(trafficStats.byPath).length}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
                    <p className="text-xs text-green-600 uppercase tracking-wider mb-2">Countries</p>
                    <p className="text-4xl font-bold text-green-900">{Object.keys(trafficStats.byCountry).length}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* By Path */}
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <h3 className="font-semibold text-gray-800 mb-4">👀 Most Visited Pages</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {Object.entries(trafficStats.byPath as Record<string, number>)
                        .sort(([,a], [,b]) => (b as number) - (a as number))
                        .slice(0, 10)
                        .map(([path, count]) => (
                          <div key={path} className="flex items-center justify-between text-sm">
                            <span className="font-mono text-gray-700 truncate max-w-[70%]">{path}</span>
                            <span className="font-bold text-orange-600">{count}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                  
                  {/* By Country */}
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <h3 className="font-semibold text-gray-800 mb-4">🌍 Countries</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {Object.entries(trafficStats.byCountry as Record<string, number>)
                        .sort(([,a], [,b]) => (b as number) - (a as number))
                        .map(([country, count]) => (
                          <div key={country} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{country}</span>
                            <span className="font-bold text-blue-600">{count}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                  
                  {/* By Source/Medium (Detailed) */}
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <h3 className="font-semibold text-gray-800 mb-4">📊 Source / Medium</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {Object.entries(trafficStats.bySourceMedium as Record<string, number>)
                        .sort(([,a], [,b]) => (b as number) - (a as number))
                        .map(([sourceMedium, count]) => (
                          <div key={sourceMedium} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700 truncate max-w-[70%]">{sourceMedium}</span>
                            <span className="font-bold text-purple-600">{count}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                  
                  {/* By UTM Source */}
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <h3 className="font-semibold text-gray-800 mb-4">🎯 UTM Source</h3>
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {Object.entries(trafficStats.byUtmSource as Record<string, number>)
                        .sort(([,a], [,b]) => (b as number) - (a as number))
                        .map(([source, count]) => (
                          <div key={source} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{source}</span>
                            <span className="font-bold text-orange-600">{count}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                  
                  {/* By UTM Medium */}
                  {Object.keys(trafficStats.byUtmMedium as Record<string, number>).length > 0 && (
                    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                      <h3 className="font-semibold text-gray-800 mb-4">📣 UTM Medium</h3>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {Object.entries(trafficStats.byUtmMedium as Record<string, number>)
                          .sort(([,a], [,b]) => (b as number) - (a as number))
                          .map(([medium, count]) => (
                            <div key={medium} className="flex items-center justify-between text-sm">
                              <span className="text-gray-700">{medium}</span>
                              <span className="font-bold text-blue-600">{count}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                  
                  {/* By UTM Campaign */}
                  {Object.keys(trafficStats.byUtmCampaign as Record<string, number>).length > 0 && (
                    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                      <h3 className="font-semibold text-gray-800 mb-4">📢 UTM Campaign</h3>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {Object.entries(trafficStats.byUtmCampaign as Record<string, number>)
                          .sort(([,a], [,b]) => (b as number) - (a as number))
                          .map(([campaign, count]) => (
                            <div key={campaign} className="flex items-center justify-between text-sm">
                              <span className="text-gray-700">{campaign}</span>
                              <span className="font-bold text-green-600">{count}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                  
                  {/* By Device Type */}
                  <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <h3 className="font-semibold text-gray-800 mb-4">📱 Device Types</h3>
                    <div className="space-y-2">
                      {Object.entries(trafficStats.byDevice as Record<string, number>)
                        .sort(([,a], [,b]) => (b as number) - (a as number))
                        .map(([device, count]) => (
                          <div key={device} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700 capitalize">{device}</span>
                            <span className="font-bold text-pink-600">{count}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
                
                {/* Raw Logs */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                  <h3 className="font-semibold text-gray-800 p-5 border-b border-gray-100">📋 Recent Visits (Last 200)</h3>
                  <div className="max-h-96 overflow-y-auto">
                    <table className="w-full text-xs">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="text-left px-4 py-3 font-semibold text-gray-700">Path</th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-700">Country</th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-700">Device</th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-700">Referer</th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-700">Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {trafficLogs.map((log, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-3 font-mono text-gray-800 truncate max-w-[200px]">{log.path}</td>
                            <td className="px-4 py-3 text-gray-600">{log.country || '-'}</td>
                            <td className="px-4 py-3 capitalize text-gray-600">{log.device_type || '-'}</td>
                            <td className="px-4 py-3 text-gray-500 truncate max-w-[200px]">{log.referer || '-'}</td>
                            <td className="px-4 py-3 text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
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
        
        {/* Admin Access Logs Tab */}
        {activeTab === 'admin-access' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">🔐 Admin Access Logs</h2>
              <button 
                onClick={loadAdminAccessLogs}
                className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-sm font-medium transition">
                Refresh
              </button>
            </div>
            
            {adminAccessLoading ? (
              <div className="text-center py-12 text-gray-500">Loading...</div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="max-h-[500px] overflow-y-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50 sticky top-0">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Time</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">IP</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Country</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Device</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Referer</th>
                        <th className="text-left px-4 py-3 font-semibold text-gray-700">Success</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminAccessLogs.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-12 text-center text-gray-500">No admin access attempts yet</td>
                        </tr>
                      ) : (
                        adminAccessLogs.map((log, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-3 text-gray-600">{new Date(log.created_at).toLocaleString()}</td>
                            <td className="px-4 py-3 font-mono text-gray-700">{log.ip || '-'}</td>
                            <td className="px-4 py-3 text-gray-600">{log.country || '-'}</td>
                            <td className="px-4 py-3 text-gray-500 truncate max-w-[150px]" title={log.user_agent}>
                              {log.user_agent?.slice(0, 50) || '-'}{log.user_agent?.length > 50 ? '...' : ''}
                            </td>
                            <td className="px-4 py-3 text-gray-500 truncate max-w-[200px]">{log.referer || '-'}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs font-bold ${log.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {log.success ? '✅ Yes' : '❌ No'}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Trending Content Tab */}
        {activeTab === 'trending-content' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl border border-orange-200 p-6">
              <h3 className="text-xl font-bold text-orange-800 mb-3">🚀 Automatic SEO Optimization System</h3>
              <p className="text-gray-700 mb-4">
                Automatically fetch trending Google searches, analyze them, and generate optimized SEO metadata for your tool pages!
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                <button 
                  onClick={runAutoOptimization}
                  disabled={trendingLoading}
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl font-bold hover:from-orange-600 hover:to-pink-600 transition flex items-center gap-2 shadow-lg">
                  {trendingLoading && (
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  🚀 Run Auto Optimization
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <h2 className="text-lg font-bold text-gray-800">📈 Trending Content & Queries</h2>
              <div className="flex items-center gap-3">
                <select 
                  value={trendingCountry} 
                  onChange={(e) => setTrendingCountry(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="US">United States (US)</option>
                  <option value="GB">United Kingdom (UK)</option>
                  <option value="CA">Canada (CA)</option>
                  <option value="AU">Australia (AU)</option>
                  <option value="IN">India (IN)</option>
                </select>
                <select 
                  value={trendingDays} 
                  onChange={(e) => setTrendingDays(parseInt(e.target.value))}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value={1}>Last 24 Hours</option>
                  <option value={7}>Last 7 Days</option>
                  <option value={30}>Last 30 Days</option>
                </select>
                <button 
                  onClick={refreshTrendingQueries}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium transition flex items-center gap-2">
                  {trendingLoading && (
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  Refresh Trends
                </button>
              </div>
            </div>
            
            {trendingLoading ? (
              <div className="text-center py-12 text-gray-500">Loading trending queries...</div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="max-h-[600px] overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 sticky top-0">
                      <tr>
                        <th className="text-left px-6 py-4 font-semibold text-gray-800">#</th>
                        <th className="text-left px-6 py-4 font-semibold text-gray-800">Query</th>
                        <th className="text-left px-6 py-4 font-semibold text-gray-800">Score</th>
                        <th className="text-left px-6 py-4 font-semibold text-gray-800">Category</th>
                        <th className="text-left px-6 py-4 font-semibold text-gray-800">Trend Type</th>
                        <th className="text-left px-6 py-4 font-semibold text-gray-800">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {trendingQueries.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-16 text-center text-gray-500">
                            <p className="text-lg mb-4">No trending queries yet</p>
                            <button 
                              onClick={refreshTrendingQueries}
                              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition">
                              Fetch Trending Queries Now
                            </button>
                          </td>
                        </tr>
                      ) : (
                        trendingQueries.map((trend, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-6 py-4 font-bold text-gray-600">{i + 1}</td>
                            <td className="px-6 py-4 font-semibold text-gray-800">{trend.query}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-orange-600">{trend.score}</span>
                                <div className="w-32 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full" 
                                    style={{ width: `${Math.min(trend.score, 100)}%` }}
                                  ></div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                                {trend.category}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${trend.trendType === 'rising' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
                                {trend.trendType === 'rising' ? '📈 Rising' : '⭐ Top'}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-xs font-semibold transition">
                                  Generate Meta
                                </button>
                                <button className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded text-xs font-semibold transition">
                                  Create Page
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

<<<<<<< Updated upstream
        {/* ── VIDEO STUDIO TAB ─────────────────────────────────────────────── */}
        {activeTab === 'video-studio' && (
          <VideoStudioTab
            topic={videoStudioTopic}
            setTopic={setVideoStudioTopic}
            toolName={videoStudioToolName}
            setToolName={setVideoStudioToolName}
            toolSlug={videoStudioToolSlug}
            setToolSlug={setVideoStudioToolSlug}
            loading={videoStudioLoading}
            script={videoStudioScript}
            clips={videoStudioClips}
            error={videoStudioError}
            onGenerate={generateVideo}
          />
=======
        {/* ── SOCIAL MEDIA TAB ─────────────────────────────────────────── */}
        {activeTab === 'social' && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">🔗 Social Media Integration</h2>

            {/* ── LinkedIn Section ─── */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="flex items-center gap-4 p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-blue-100">
                <div className="w-12 h-12 rounded-xl bg-[#0077b5] flex items-center justify-center text-white text-2xl font-bold shadow">in</div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">LinkedIn Auto-Posting</h3>
                  <p className="text-sm text-gray-500">Posts automatically when a blog is generated via Generate tab or cron</p>
                </div>
                <button
                  onClick={checkLinkedinStatus}
                  disabled={linkedinLoading}
                  className="px-4 py-2 rounded-lg bg-white border border-blue-200 text-blue-700 text-sm font-medium hover:bg-blue-50 transition disabled:opacity-50"
                >
                  {linkedinLoading ? '🔄 Checking...' : '🔍 Check Status'}
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Status badge */}
                {linkedinStatus && (
                  <div className={`flex items-start gap-3 p-4 rounded-xl border ${
                    linkedinStatus.token_valid
                      ? 'bg-green-50 border-green-200'
                      : linkedinStatus.configured
                      ? 'bg-red-50 border-red-200'
                      : 'bg-yellow-50 border-yellow-200'
                  }`}>
                    <span className="text-2xl">
                      {linkedinStatus.token_valid ? '✅' : linkedinStatus.configured ? '❌' : '⚠️'}
                    </span>
                    <div>
                      {linkedinStatus.token_valid ? (
                        <>
                          <p className="font-semibold text-green-800">Token valid — Connected!</p>
                          {linkedinStatus.profile && (
                            <p className="text-sm text-green-700 mt-1">
                              Posting as: <strong>{linkedinStatus.profile.name}</strong>
                              {linkedinStatus.profile.email && ` (${linkedinStatus.profile.email})`}
                            </p>
                          )}
                        </>
                      ) : linkedinStatus.configured ? (
                        <>
                          <p className="font-semibold text-red-800">Token expired or invalid (HTTP {linkedinStatus.status})</p>
                          <p className="text-sm text-red-700 mt-1">{linkedinStatus.error}</p>
                        </>
                      ) : (
                        <>
                          <p className="font-semibold text-yellow-800">Not configured</p>
                          <p className="text-sm text-yellow-700 mt-1">Set LINKEDIN_ACCESS_TOKEN in your .env</p>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Setup Guide */}
                <details className="group">
                  <summary className="cursor-pointer text-sm font-semibold text-blue-700 hover:text-blue-900 list-none flex items-center gap-2">
                    <span className="group-open:rotate-90 transition-transform inline-block">▶</span>
                    📋 How to get LinkedIn Access Token (step-by-step)
                  </summary>
                  <div className="mt-3 p-4 bg-gray-50 rounded-xl text-sm text-gray-700 space-y-2 border border-gray-200">
                    <p className="font-semibold text-gray-900">One-time setup (token lasts ~60 days):</p>
                    <ol className="list-decimal list-inside space-y-2 ml-2">
                      <li>Go to <a href="https://www.linkedin.com/developers/apps" target="_blank" className="text-blue-600 underline">linkedin.com/developers/apps</a> → Create app</li>
                      <li>App name: <strong>QuickToolify</strong>, attach your LinkedIn Page</li>
                      <li>Products tab → Request access for <strong>"Share on LinkedIn"</strong> + <strong>"Sign In with LinkedIn using OpenID Connect"</strong></li>
                      <li>Auth tab → Add redirect URL: <code className="bg-gray-200 px-1 rounded">https://www.quicktoolify.com/api/auth/linkedin/callback</code></li>
                      <li>Use <a href="https://www.linkedin.com/developers/tools/oauth/token-generator" target="_blank" className="text-blue-600 underline">OAuth Token Generator</a> → select scopes: <code className="bg-gray-200 px-1 rounded">openid profile email w_member_social</code></li>
                      <li>Copy the <strong>Access Token</strong> → paste in <code className="bg-gray-200 px-1 rounded">.env</code> as <code className="bg-gray-200 px-1 rounded">LINKEDIN_ACCESS_TOKEN=</code></li>
                      <li>Redeploy on Vercel (or restart local server)</li>
                      <li>Click <strong>"Check Status"</strong> above to verify ✅</li>
                    </ol>
                    <p className="text-xs text-gray-500 mt-2">⚠️ Token expires in ~60 days — set a reminder to refresh it</p>
                  </div>
                </details>

                {/* Env variables checklist */}
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Required .env variables:</p>
                  <div className="space-y-2 font-mono text-xs">
                    {[
                      ['LINKEDIN_ACCESS_TOKEN', 'OAuth 2.0 access token from Developer portal'],
                      ['LINKEDIN_PERSON_ID', 'Your LinkedIn member ID (optional — auto-detected)'],
                    ].map(([key, desc]) => (
                      <div key={key} className="flex items-start gap-3">
                        <code className="bg-white border border-gray-300 px-2 py-1 rounded text-blue-700 shrink-0">{key}</code>
                        <span className="text-gray-500 pt-1">{desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Test buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={testLinkedinDryRun}
                    disabled={linkedinTestLoading}
                    className="flex-1 py-3 rounded-xl bg-blue-50 border-2 border-blue-200 text-blue-800 font-semibold text-sm hover:bg-blue-100 transition disabled:opacity-50"
                  >
                    {linkedinTestLoading ? '🔄 Testing...' : '🔍 Verify Token Only (no post)'}
                  </button>
                  <button
                    onClick={testLinkedinRealPost}
                    disabled={linkedinTestLoading}
                    className="flex-1 py-3 rounded-xl bg-[#0077b5] text-white font-semibold text-sm hover:bg-[#005e8e] transition disabled:opacity-50"
                  >
                    {linkedinTestLoading ? '🔄 Posting...' : '🚀 Send Test Post to LinkedIn'}
                  </button>
                </div>

                {/* Test result */}
                {linkedinTestResult && (
                  <div className={`p-4 rounded-xl border text-sm ${
                    linkedinTestResult.success ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
                  }`}>
                    <p className="font-semibold text-base mb-2">{linkedinTestResult.message || (linkedinTestResult.success ? '✅ Success' : '❌ Failed')}</p>
                    {linkedinTestResult.profile && (
                      <p className="text-sm">Profile: <strong>{linkedinTestResult.profile.name}</strong> (ID: {linkedinTestResult.profile.id})</p>
                    )}
                    {linkedinTestResult.error && !linkedinTestResult.message && (
                      <p className="text-red-700 mt-1">Error: {linkedinTestResult.error}</p>
                    )}
                    {linkedinTestResult.help && (
                      <p className="text-yellow-700 mt-2 text-xs">💡 {linkedinTestResult.help}</p>
                    )}
                  </div>
                )}

                {/* Auto-post info */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
                  <p className="font-semibold mb-1">ℹ️ Auto-posting is already wired in</p>
                  <p className="text-blue-700">Every time you click <strong>"Generate Blog"</strong> or the cron runs, LinkedIn is automatically included in <code className="bg-blue-100 px-1 rounded">publishToAll()</code>. Just set the token and it starts working immediately — no other changes needed.</p>
                </div>
              </div>
            </div>

            {/* Placeholder for future platforms */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { name: 'Twitter / X', icon: '🐦', color: 'bg-gray-50', border: 'border-gray-200', status: 'Configured via TWITTER_API_KEY' },
                { name: 'Telegram', icon: '✈️', color: 'bg-sky-50', border: 'border-sky-200', status: 'Configured via TELEGRAM_BOT_TOKEN' },
                { name: 'Bluesky', icon: '🦋', color: 'bg-indigo-50', border: 'border-indigo-200', status: 'Configured via BLUESKY_APP_PASSWORD' },
                { name: 'Dev.to', icon: '👩‍💻', color: 'bg-gray-50', border: 'border-gray-200', status: 'Configured via DEVTO_API_KEY' },
              ].map(p => (
                <div key={p.name} className={`${p.color} border ${p.border} rounded-xl p-4 text-center`}>
                  <div className="text-2xl mb-2">{p.icon}</div>
                  <p className="font-semibold text-gray-800 text-sm">{p.name}</p>
                  <p className="text-xs text-gray-500 mt-1">{p.status}</p>
                </div>
              ))}
            </div>
          </div>
>>>>>>> Stashed changes
        )}

      </div>
    </div>
  );
}