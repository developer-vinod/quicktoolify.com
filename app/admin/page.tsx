'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

type Tab = 'generate' | 'catchup' | 'schedule' | 'blogs' | 'logs';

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
  ['logs', '📋 Logs'],
];

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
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

  // Check for saved token on load
  useEffect(() => {
    const saved = localStorage.getItem('quicktoolify-admin-token');
    if (saved) {
      setToken(saved);
      setAuthed(true);
      loadBlogs();
      loadSchedule();
    }
  }, []);

  async function attemptAuth() {
    if (token.trim()) {
      localStorage.setItem('quicktoolify-admin-token', token.trim());
      setAuthed(true);
      setAuthError('');
      loadBlogs();
      loadSchedule();
    } else {
      setAuthError('Please enter your access token.');
    }
  }

  async function loadSchedule() {
    try {
      const res = await fetch('/api/admin/schedule', { headers: { 'x-admin-token': token } });
      const data = await res.json();
      if (data.success) setScheduleData(data);
    } catch (e) {}
  }

  async function loadBlogs() {
    setBlogsLoading(true);
    try {
      const res = await fetch('/api/admin/blogs', { headers: { 'x-admin-token': token } });
      const data = await res.json();
      if (data.blogs) setBlogs(data.blogs);
    } catch (e) {}
    setBlogsLoading(false);
  }

  async function loadLogs() {
    setLogsLoading(true);
    try {
      const res = await fetch('/api/admin/logs', { headers: { 'x-admin-token': token } });
      const data = await res.json();
      if (data.logs) setLogs(data.logs);
    } catch (e) {}
    setLogsLoading(false);
  }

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
        headers: { 'Content-Type': 'application/json', 'x-admin-token': token },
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

  if (!authed) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-2xl">🔐</div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Admin Access</h1>
                <p className="text-sm text-gray-500">QuickToolify Blog Control</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Access Token</label>
                <input
                  type="password"
                  placeholder="Enter your access token"
                  value={token}
                  onChange={e => setToken(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && attemptAuth()}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-orange-400"
                />
              </div>

              {authError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                  ❌ {authError}
                </div>
              )}

              <button
                onClick={attemptAuth}
                className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 rounded-xl text-lg transition"
              >
                Access Admin Panel
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gray-50">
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

          {/* Tabs */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {TABS.map(([t, label]) => (
              <button key={t} onClick={() => {
                setActiveTab(t);
                if (t === 'blogs') loadBlogs();
                if (t === 'logs') loadLogs();
              }}
                className={`px-6 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition ${
                  activeTab === t
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-100 hover:border-orange-200'
                }`}
              >
                {label}
              </button>
            ))}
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
                      }`}
                    >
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
              {genResult?.success && (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                  <h3 className="text-green-700 font-bold text-lg mb-3">✅ Blog Generated!</h3>
                  <p className="text-gray-800 font-semibold">{genResult.post?.title}</p>
                  <p className="text-gray-500 text-sm mt-1">{genResult.post?.excerpt?.slice(0,120)}...</p>
                  <div className="mt-4 flex gap-3 flex-wrap">
                    <a href={`/blog/${genResult.post?.slug}`} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-green-200 rounded-lg text-green-700 font-semibold text-sm hover:bg-green-50">
                      View Post 🔗
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── BLOGS TAB ────────────────────────────────────────────────── */}
          {activeTab === 'blogs' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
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
                    <div key={blog.id} className="bg-gray-50 rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
                      {blog.featured_image && (
                        <img src={blog.featured_image} alt="" className="w-16 h-12 object-cover rounded-lg" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{blog.title}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{blog.category} · {blog.reading_time} · {new Date(blog.published_at).toLocaleDateString('en-IN')}</p>
                      </div>
                      <div className="flex gap-2">
                        <a href={`/blog/${blog.slug}`} target="_blank" rel="noreferrer"
                          className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-100">
                          View
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── OTHER TABS (Placeholder) ─────────────────────────────────── */}
          {['catchup', 'schedule', 'logs'].includes(activeTab) && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
              <p className="text-gray-400">Coming soon...</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
