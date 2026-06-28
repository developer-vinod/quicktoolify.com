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
        <div className="flex-1 flex flex-col items-center justify-center p-10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                ⚡
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">QuickToolify</h2>
                <p className="text-slate-400 text-xs font-medium">ADMIN PORTAL</p>
              </div>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold text-white mb-3">
              Welcome<span className="text-orange-400"> Back</span>
            </h1>
            <p className="text-slate-400 mb-10">Enter your access code to continue.</p>

            {/* Form */}
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                  Access Code
                </label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={token}
                    onChange={e => setToken(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && attemptAuth()}
                    className="w-full py-5 px-5 bg-slate-800/50 border-2 border-slate-700 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-orange-400 transition-all text-lg tracking-[0.3em] text-center"
                    maxLength={20}
                  />
                </div>
              </div>

              {authError && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 text-red-300 text-sm text-center">
                  {authError}
                </div>
              )}

              <button
                onClick={attemptAuth}
                className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold py-5 rounded-2xl text-lg transition-all shadow-lg hover:shadow-orange-500/30 active:scale-[0.98]"
              >
                Enter Dashboard →
              </button>
            </div>

            {/* Footer */}
            <div className="mt-10 text-slate-500 text-xs flex items-center gap-2">
              <span>🔒</span>
              Authorized Access Only - QuickToolify © 2026
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Info */}
        <div className="flex-1 bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-900 relative overflow-hidden flex items-center justify-center p-10">
          {/* Background Elements */}
          <div className="absolute top-[-20%] right-[-20%] w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-20%] left-[-20%] w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-white/5 rounded-full"></div>

          {/* Diagonal Lines */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute -top-20 left-1/3 w-[200%] h-[400px] bg-gradient-to-r from-transparent via-white/5 to-transparent rotate-[-20deg]"></div>
            <div className="absolute top-1/4 left-1/4 w-[200%] h-[300px] bg-gradient-to-r from-transparent via-white/3 to-transparent rotate-[-20deg]"></div>
          </div>

          <div className="relative w-full max-w-lg z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-5 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse"></span>
              <span className="text-white/60 text-xs font-semibold uppercase tracking-[0.2em]">ADMIN CONTROL ROOM</span>
            </div>

            {/* Big Heading */}
            <p className="text-lg text-slate-400 mb-2 font-medium">QUICKTOOLIFY</p>
            <h1 className="text-7xl font-black text-white leading-tight mb-6">
              ADMIN
              <br />
              <span className="text-indigo-400">PANEL</span>
            </h1>

            {/* Description */}
            <p className="text-slate-400 leading-relaxed mb-8 max-w-sm">
              Manage your tools, blogs, SEO and analytics — all from one powerful control dashboard.
            </p>

            {/* Quote */}
            <div className="bg-white/5 border-l-4 border-orange-400 p-6 rounded-r-2xl mb-10">
              <p className="text-white/80 text-sm italic">
                "The secret of getting ahead is getting started."
              </p>
              <p className="text-orange-400 text-xs font-semibold mt-3">— QuickToolify Team</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <p className="text-3xl font-bold text-white">240+</p>
                <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Tools</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">15</p>
                <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Categories</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">1</p>
                <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Platform</p>
              </div>
            </div>

            {/* Logo Watermark */}
            <div className="absolute bottom-10 right-10 opacity-10">
              <div className="grid grid-cols-2 gap-1">
                <div className="w-10 h-10 bg-indigo-500 rounded-tl-xl"></div>
                <div className="w-10 h-10 bg-purple-500 rounded-tr-xl"></div>
                <div className="w-10 h-10 bg-orange-500 rounded-bl-xl"></div>
                <div className="w-10 h-10 bg-pink-500 rounded-br-xl"></div>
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
            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center text-xl shadow-sm">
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
                  ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-md'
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
              <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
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
                  { label: 'Total Tools', value: '240+', color: 'orange' },
                  { label: 'Blog Posts', value: blogs.length.toString(), color: 'indigo' },
                  { label: 'Total Views', value: '15.2K', color: 'green' },
                  { label: 'Users Today', value: '328', color: 'purple' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-gray-500 text-sm font-medium mb-2">{stat.label}</p>
                    <p className={`text-4xl font-bold ${
                      stat.color === 'orange' ? 'text-orange-600' :
                      stat.color === 'indigo' ? 'text-indigo-600' :
                      stat.color === 'green' ? 'text-green-600' : 'text-purple-600'
                    }`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white shadow-lg">
                  <h3 className="text-2xl font-bold mb-3">Create New Blog</h3>
                  <p className="text-orange-100 mb-6">Generate SEO-optimized blog posts with AI</p>
                  <button
                    onClick={() => setActiveTab('blogs')}
                    className="bg-white text-orange-600 font-bold px-8 py-3 rounded-xl hover:bg-orange-50 transition-colors shadow-sm"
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
                <button className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md">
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
                        <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg font-semibold text-sm hover:bg-orange-200 transition-colors">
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
