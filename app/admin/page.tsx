'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

type Tab = 'dashboard' | 'blogs' | 'tools' | 'seo' | 'settings';

interface BlogMeta {
  id: string; slug: string; title: string; excerpt: string;
  category: string; reading_time: string; published_at: string; featured_image?: string;
}

const NAV_ITEMS: { tab: Tab; label: string; icon: string }[] = [
  { tab: 'dashboard', label: 'Dashboard', icon: '📊' },
  { tab: 'blogs', label: 'Blog Management', icon: '📝' },
  { tab: 'tools', label: 'Tools Analytics', icon: '🛠️' },
  { tab: 'seo', label: 'SEO Settings', icon: '🔍' },
  { tab: 'settings', label: 'Settings', icon: '⚙️' },
];

// Default password for initial access
const DEFAULT_PASSWORD = '1947';

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [blogs, setBlogs] = useState<BlogMeta[]>([]);
  const [blogsLoading, setBlogsLoading] = useState(false);

  // Check for saved token on load
  useEffect(() => {
    const saved = localStorage.getItem('quicktoolify-admin-token');
    if (saved) {
      setToken(saved);
      setAuthed(true);
      loadBlogs();
    }
  }, []);

  async function attemptAuth() {
    const trimmedToken = token.trim();
    if (trimmedToken) {
      // Check against default password first
      if (trimmedToken === DEFAULT_PASSWORD) {
        localStorage.setItem('quicktoolify-admin-token', trimmedToken);
        setAuthed(true);
        setAuthError('');
        loadBlogs();
      } else {
        setAuthError('Incorrect access code.');
      }
    } else {
      setAuthError('Please enter your access code.');
    }
  }

  async function loadBlogs() {
    setBlogsLoading(true);
    try {
      // Simulate loading blogs for now
      setBlogs([]);
    } catch (e) {}
    setBlogsLoading(false);
  }

  function logout() {
    localStorage.removeItem('quicktoolify-admin-token');
    setAuthed(false);
    setToken('');
  }

  // Login Screen (Split Layout)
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
                    onChange={e => setToken(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && attemptAuth()}
                    className="relative w-full py-6 px-6 bg-slate-800/80 border border-slate-700 rounded-2xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 focus:bg-slate-800 transition-all duration-300 text-xl tracking-[0.5em] text-center font-mono"
                    maxLength={20}
                    autoFocus
                  />
                </div>
              </div>

              {authError && (
                <div className="bg-gradient-to-r from-red-500/15 to-orange-500/10 border border-red-500/30 rounded-2xl p-5 text-red-200 text-sm text-center flex items-center justify-center gap-3 animate-shake">
                  <span className="text-xl">⚠️</span>
                  <span className="font-semibold">{authError}</span>
                </div>
              )}

              <button
                onClick={attemptAuth}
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
              <span className="text-lg">�</span>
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
                { icon: '🔍', label: 'SEO Suite', desc: 'Optimize performance' }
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

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col fixed h-full z-20 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-700 rounded-xl flex items-center justify-center text-xl shadow-sm">
              ⚡
            </div>
            <div>
              <span className="font-bold text-gray-900 text-lg">QuickToolify</span>
              <p className="text-xs text-gray-400 font-medium">ADMIN DASHBOARD</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {NAV_ITEMS.map(item => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                activeTab === item.tab
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-red-600 hover:bg-red-50 transition-all"
          >
            <span className="text-xl">🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-8 py-5 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeTab}</h1>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-700 font-semibold text-sm transition-colors"
              >
                👁️ View Site
              </Link>
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-700 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Tools', value: '240+', color: 'purple' },
                  { label: 'Blog Posts', value: blogs.length.toString(), color: 'indigo' },
                  { label: 'Total Views', value: '15.2K', color: 'green' },
                  { label: 'Users Today', value: '328', color: 'purple' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-gray-500 text-sm font-medium mb-2">{stat.label}</p>
                    <p className={`text-4xl font-bold ${
                      stat.color === 'purple' ? 'text-purple-600' :
                      stat.color === 'indigo' ? 'text-indigo-600' :
                      stat.color === 'green' ? 'text-green-600' : 'text-purple-600'
                    }`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
                  <h3 className="text-2xl font-bold mb-3">Create New Blog</h3>
                  <p className="text-purple-100 mb-6">Generate SEO-optimized blog posts with AI</p>
                  <button
                    onClick={() => setActiveTab('blogs')}
                    className="bg-white text-purple-600 font-bold px-8 py-3 rounded-xl hover:bg-purple-50 transition-colors shadow-sm"
                  >
                    Get Started
                  </button>
                </div>

                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-8 text-white shadow-lg">
                  <h3 className="text-2xl font-bold mb-3">SEO Analytics</h3>
                  <p className="text-indigo-100 mb-6">Track your search rankings and performance</p>
                  <button
                    onClick={() => setActiveTab('seo')}
                    className="bg-white text-indigo-600 font-bold px-8 py-3 rounded-xl hover:bg-indigo-50 transition-colors shadow-sm"
                  >
                    View Analytics
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Blogs */}
          {activeTab === 'blogs' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Blog Management</h2>
                <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md">
                  + New Blog Post
                </button>
              </div>
              
              {blogsLoading ? (
                <div className="text-center py-16 text-gray-400">Loading blogs...</div>
              ) : blogs.length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <p className="text-4xl mb-4">📝</p>
                  <p className="text-xl font-semibold mb-2">No blogs yet</p>
                  <p>Generate your first SEO-optimized blog post to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {blogs.map(blog => (
                    <div key={blog.id} className="flex items-center gap-6 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors">
                      {blog.featured_image && (
                        <img src={blog.featured_image} alt="" className="w-20 h-14 object-cover rounded-lg" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 truncate">{blog.title}</p>
                        <p className="text-gray-500 text-sm mt-1">{blog.category} · {blog.reading_time} · {new Date(blog.published_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex gap-2">
                        <Link
                          href={`/blog/${blog.slug}`}
                          target="_blank"
                          className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 font-semibold text-sm hover:bg-gray-100 transition-colors"
                        >
                          View
                        </Link>
                        <button className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-semibold text-sm hover:bg-purple-200 transition-colors">
                          Edit
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Other Tabs (Placeholders) */}
          {['tools', 'seo', 'settings'].includes(activeTab) && (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center shadow-sm">
              <p className="text-6xl mb-4">🚧</p>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon</h2>
              <p className="text-gray-500">This section is under development</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
