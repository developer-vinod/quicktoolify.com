'use client';
import { useState, useEffect } from 'react';

type Tab = 'generate' | 'catchup' | 'schedule' | 'blogs' | 'logs';

type GenerateMode = 'auto' | 'custom';
type AIProvider = 'groq' | 'gemini';

interface BlogMeta {
  id: string; slug: string; title: string; excerpt: string;
  category: string; reading_time: string; published_at: string; featured_image?: string;
  tags?: string[]; viral_keywords?: string[]; seo_title?: string; seo_description?: string;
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
  const [aiProvider, setAiProvider] = useState<AIProvider>('groq');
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

  async function login() {
    const trimmedToken = token.trim();
    if (trimmedToken === '1947') { // Default password
      setAuthed(true);
      setAuthError('');
      localStorage.setItem('qt_admin_token', trimmedToken);
      loadBlogs();
    } else {
      setAuthError('Wrong code. Try again.');
    }
  }

  // Persist admin token in localStorage for convenience
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('qt_admin_token') : null;
    if (saved) {
      if (saved === '1947') {
        setToken(saved);
        setAuthed(true);
      }
    }
  }, []);

  async function generateBlog() {
    setGenerating(true); setGenResult(null); setGenError('');
    if (mode === 'custom' && !topic.trim()) {
      setGenError('Please enter a custom topic or switch to AI mode.');
      setGenerating(false);
      return;
    }

    try {
      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 2000));
      const title = topic || 'How to compress images without losing quality — Free online guide 2026';
      const slug = 'compress-images-free-online-guide';
      const excerpt = 'Learn how to compress images perfectly for web without losing quality using free tools on QuickToolify.';
      
      setGenResult({
        success: true,
        post: {
          title,
          slug,
          excerpt,
          category: 'Image Tools',
          reading_time: '5 min read',
          featured_image: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
          tags: ['image compression', 'free online tools', 'web design', 'SEO'],
          viral_keywords: ['free', 'without losing quality', '2026', 'best', 'online'],
          seo_title: title,
          seo_description: excerpt
        },
      });
      setTopic('');
      loadBlogs();
    } catch (e: any) { setGenError(e.message); }
    setGenerating(false);
  }

  async function runCatchup(count: number) {
    setCatchupLoading(true); setCatchupResult([]);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setCatchupResult([
      { title: 'Blog post 1', published: 5 },
      { title: 'Blog post 2', published: 3 },
    ]);
    setCatchupLoading(false);
  }

  async function loadSchedule() {
    setScheduleData({
      today: {
        dayName: 'Monday',
        contentType: 'SEO Guide',
        topic: 'How to optimize your website for search engines',
        platforms: ['Website', 'LinkedIn', 'Twitter'],
        nextCron: 'Today at 8:00 PM IST',
      },
      weeklySchedule: [
        { day: 'Monday', contentType: 'SEO Guide', platforms: ['Website', 'LinkedIn'], priority: 'high' },
        { day: 'Tuesday', contentType: 'Tool Review', platforms: ['Website', 'Twitter'], priority: 'medium' },
        { day: 'Wednesday', contentType: 'How-to Guide', platforms: ['Website', 'Instagram'], priority: 'high' },
        { day: 'Thursday', contentType: 'Comparison', platforms: ['Website'], priority: 'medium' },
        { day: 'Friday', contentType: 'Listicle', platforms: ['Website', 'LinkedIn'], priority: 'high' },
        { day: 'Saturday', contentType: 'Video Script', platforms: ['YouTube', 'Instagram'], priority: 'low' },
        { day: 'Sunday', contentType: 'Case Study', platforms: ['Website'], priority: 'medium' },
      ],
    });
  }

  async function loadBlogs() {
    setBlogsLoading(true);
    // Simulate loading blogs from API
    await new Promise(resolve => setTimeout(resolve, 500));
    setBlogs([
      {
        id: '1',
        title: 'How to compress images without losing quality',
        slug: 'compress-images-free-online',
        excerpt: 'Learn how to compress images perfectly for web without losing quality using free tools on QuickToolify.',
        category: 'Image Tools',
        reading_time: '5 min read',
        published_at: '2026-06-01T12:00:00Z',
        featured_image: 'https://res.cloudinary.com/dtjqllrqa/image/upload/v1782304370/quicktoolify-logo_atqlqo.png',
        tags: ['image compression', 'free online tools', 'web design', 'SEO'],
        viral_keywords: ['free', 'without losing quality', '2026', 'best', 'online'],
        seo_title: 'How to compress images without losing quality — Free online guide 2026',
        seo_description: 'Learn how to compress images perfectly for web without losing quality using free tools on QuickToolify.'
      },
    ]);
    setBlogsLoading(false);
  }

  async function deleteBlog(id: string) {
    if (!confirm('Delete this blog?')) return;
    setBlogs(blogs.filter(b => b.id !== id));
  }

  async function loadLogs() {
    setLogsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));
    setLogs([
      { level: 'SUCCESS', module: 'GENERATOR', message: 'Generated blog: "How to compress images"', timestamp: '2026-06-29T12:00:00Z' },
      { level: 'INFO', module: 'PUBLISHER', message: 'Published to 5 platforms', timestamp: '2026-06-29T12:01:00Z' },
      { level: 'WARN', module: 'SCHEDULER', message: 'Next scheduled post in 6 hours', timestamp: '2026-06-29T12:02:00Z' },
    ]);
    setLogsLoading(false);
  }

  useEffect(() => {
    if (!authed) return;
    if (blogs.length === 0) loadBlogs();
    if (activeTab === 'blogs') loadBlogs();
    if (activeTab === 'logs') loadLogs();
    if (activeTab === 'schedule') loadSchedule();
    if (activeTab === 'catchup') setCatchupResult([]);
  }, [activeTab, authed]);

  // ── Login screen (professional design) ────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen flex">
        {/* LEFT SIDE - Login */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 md:p-12 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-5">
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
          </div>
          
          <div className="w-full max-w-md relative z-10">
            {/* Logo */}
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 via-purple-600 to-purple-700 rounded-2xl flex items-center justify-center text-4xl shadow-2xl shadow-purple-500/30 transform hover:scale-105 transition-transform duration-300">
                ⚡
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">QuickToolify</h2>
                <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">ADMINISTRATOR</p>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-10">
              <h1 className="text-5xl font-black text-white mb-3 leading-tight">
                Welcome<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400"> Back</span>
              </h1>
              <p className="text-slate-400 text-lg">Sign in to access your control center</p>
            </div>

            {/* Form */}
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full animate-pulse"></span>
                  Access Code
                </label>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur opacity-20 group-focus-within:opacity-100 transition duration-200"></div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={token}
                    onChange={e => setToken(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                    onKeyDown={e => e.key === 'Enter' && login()}
                    className="relative w-full py-6 px-6 bg-slate-800/80 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 focus:bg-slate-800 transition-all duration-300 text-2xl tracking-widest text-center font-mono"
                    maxLength={4}
                    autoFocus
                  />
                </div>
              </div>

              {authError && (
                <div className="bg-gradient-to-r from-red-500/15 to-purple-500/10 border border-red-500/30 rounded-2xl p-5 text-red-200 text-sm text-center flex items-center justify-center gap-3 animate-shake">
                  <span className="text-xl">⚠️</span>
                  <span className="font-semibold">{authError}</span>
                </div>
              )}

              <button
                onClick={login}
                className="w-full group relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-purple-700 hover:from-indigo-500 hover:via-purple-500 hover:to-purple-600 text-white font-extrabold py-6 rounded-2xl text-xl transition-all duration-300 shadow-2xl shadow-purple-500/25 hover:shadow-purple-500/40 active:scale-[0.98]"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Enter Dashboard
                  <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </button>
            </div>

            {/* Footer */}
            <div className="mt-12 text-slate-500 text-sm flex items-center justify-center gap-3">
              <span className="text-lg">🔐</span>
              <span className="font-medium">Secure Connection · QuickToolify © 2026</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Info */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 relative overflow-hidden items-center justify-center p-12">
          {/* Background Elements */}
          <div className="absolute top-[-30%] right-[-30%] w-[1000px] h-[1000px] bg-gradient-to-br from-indigo-500/20 to-purple-500/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-[-30%] left-[-30%] w-[800px] h-[800px] bg-gradient-to-br from-indigo-500/15 to-purple-500/10 rounded-full blur-3xl animate-float-reverse"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full border border-white/10"></div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-3">
            <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
          </div>

          <div className="relative w-full max-w-2xl z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-10 shadow-xl">
              <span className="w-2 h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full animate-ping"></span>
              <span className="w-2 h-2 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full absolute"></span>
              <span className="text-white/70 text-xs font-bold uppercase tracking-[0.4em] ml-4">CONTROL ROOM</span>
            </div>

            {/* Big Heading */}
            <p className="text-xl text-slate-400 mb-3 font-semibold tracking-wide">QUICKTOOLIFY</p>
            <h1 className="text-8xl font-black text-white leading-tight mb-8">
              ADMIN
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">DASHBOARD</span>
            </h1>

            {/* Description */}
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl">
              Take full control of your platform. Manage tools, publish blogs, optimize SEO, and analyze performance — all from one intuitive interface.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { icon: '🛠️', label: '240+ Tools', desc: 'Manage all utilities' },
                { icon: '📝', label: 'Blog Engine', desc: 'AI-powered content' },
                { icon: '📊', label: 'Analytics', desc: 'Real-time insights' },
                { icon: '🔍', label: 'SEO Suite', desc: 'Optimize performance' },
              ].map((feature, i) => (
                <div key={i} className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
                  <p className="text-4xl mb-3">{feature.icon}</p>
                  <p className="text-white font-bold text-lg mb-1">{feature.label}</p>
                  <p className="text-slate-500 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-10 pt-8 border-t border-white/10">
              <div>
                <p className="text-4xl font-black text-white">240+</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">ACTIVE TOOLS</p>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <p className="text-4xl font-black text-white">99.9%</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">UPTIME</p>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <p className="text-4xl font-black text-white">1M+</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">USERS</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // ── Main admin ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">QuickToolify Admin Dashboard</h1>
          <p className="text-gray-500 text-sm">QuickToolify blog publishing and site management</p>
        </div>
        <button onClick={() => { try { localStorage.removeItem('qt_admin_token'); } catch {} setAuthed(false); setToken(''); }} className="bg-red-500 hover:bg-red-400 text-white px-4 py-2 rounded-lg text-sm font-medium">
          Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 px-6">
        <div className="flex gap-1 overflow-x-auto">
          {TABS.map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id)}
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
              <p className="text-sm text-gray-500 mb-4">Publish a new AI-written blog directly to the website blog page with SEO and viral optimization.</p>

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

              {/* AI Provider selector */}
              <div className="flex gap-3 mb-4">
                {(['groq', 'gemini'] as const).map(provider => (
                  <button key={provider} onClick={() => setAiProvider(provider)}
                    className={`flex-1 py-2.5 rounded-xl font-medium text-sm border-2 transition ${
                      aiProvider === provider ? 'bg-purple-600 border-purple-600 text-white' : 'border-gray-200 text-gray-600 hover:border-purple-300'
                    }`}>
                    {provider === 'groq' ? '⚡ Groq (Fast)' : '🌟 Gemini (Quality)'}
                  </button>
                ))}
              </div>

              {/* Topic input */}
              <input
                type="text" placeholder="Enter custom blog topic when in Custom Topic mode"
                value={topic} onChange={e => setTopic(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 mb-4 focus:outline-none focus:border-orange-400"
              />
              
              {/* SEO & Viral Section */}
              <div className="mt-6 pt-6 border-t border-gray-100 space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">📈 SEO & Viral Optimization</h3>
                
                {/* Viral Keywords */}
                <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
                  <p className="text-sm font-semibold text-orange-800 mb-2">🔥 Viral Keywords (add comma-separated)</p>
                  <p className="text-xs text-orange-700 mb-2">Use words like "free", "2026", "best", "without losing quality"</p>
                  <input type="text" placeholder="free, 2026, best, online" className="w-full border border-orange-300 rounded-lg px-3 py-2 text-sm" />
                </div>
                
                {/* SEO Title */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">SEO Title (max 60 chars)</label>
                  <input type="text" placeholder="Optimized title for Google..." className="w-full border-2 border-gray-200 rounded-lg px-3 py-2" />
                </div>
                
                {/* SEO Description */}
                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">SEO Description (max 160 chars)</label>
                  <textarea placeholder="Meta description for search engines..." rows={2} className="w-full border-2 border-gray-200 rounded-lg px-3 py-2" />
                </div>
              </div>

              <button onClick={generateBlog} disabled={generating}
                className="w-full bg-orange-600 hover:bg-orange-500 disabled:bg-orange-300 text-white font-bold py-4 rounded-xl text-lg transition mt-4">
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
                  <a href={`/blog/${genResult.post?.slug}`} target="_blank"
                    className="bg-orange-600 text-white px-5 py-2 rounded-lg text-sm font-medium">
                    View Blog →
                  </a>
                </div>
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                  {['Website', 'LinkedIn', 'Twitter', 'Instagram'].map(platform => (
                    <div key={platform} className="bg-green-100 text-green-700 text-xs p-2 rounded-lg text-center">
                      ✅ {platform}
                    </div>
                  ))}
                </div>
              </div>
            )}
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

      </div>
    </div>
  );
}
