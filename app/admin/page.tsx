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
  const [showPassword, setShowPassword] = useState(false);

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
        setAuthError('Incorrect password. Try again or contact the administrator.');
      }
    } else {
      setAuthError('Please enter the access password.');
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

  // Login Screen
  if (!authed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900 to-slate-900 flex items-center justify-center p-6 overflow-hidden relative">
        {/* Animated Background Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-3xl"></div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full animate-float"
              style={{ 
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${10 + Math.random() * 10}s`
              }}
            ></div>
          ))}
        </div>
        
        <div className="relative w-full max-w-2xl">
          {/* Main Login Card */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="p-10 text-center bg-gradient-to-br from-orange-500/10 to-purple-500/10 border-b border-white/10">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-5xl">⚡</span>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-orange-100 to-purple-100 bg-clip-text text-transparent mb-3">QuickToolify</h1>
              <p className="text-orange-200/80 text-lg font-medium">ADMIN CONTROL PANEL</p>
            </div>

            {/* Form */}
            <div className="p-10">
              <div className="space-y-8">
                <div>
                  <label className="block text-sm font-semibold text-white/90 mb-3">Access Password</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-200 text-2xl">🔐</div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password..."
                      value={token}
                      onChange={e => setToken(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && attemptAuth()}
                      className="w-full pl-14 pr-14 py-5 bg-white/10 border-2 border-white/10 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-orange-400 focus:bg-white/15 transition-all text-lg shadow-inner"
                    />
                    <button 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors text-xl"
                    >
                      {showPassword ? '🙈' : '👁️'}
                    </button>
                  </div>
                  <p className="text-white/40 text-sm mt-3 text-center">Default password: <span className="font-mono text-orange-300 font-bold">{DEFAULT_PASSWORD}</span></p>
                </div>

                {authError && (
                  <div className="bg-red-500/20 border-2 border-red-400/30 rounded-2xl p-5 text-red-200 font-medium text-center">
                    ❌ {authError}
                  </div>
                )}

                <button
                  onClick={attemptAuth}
                  className="w-full bg-gradient-to-r from-orange-600 via-orange-500 to-purple-600 hover:from-orange-500 hover:via-orange-400 hover:to-purple-500 text-white font-bold py-5 rounded-2xl text-xl transition-all shadow-2xl hover:shadow-orange-500/30 active:scale-[0.98] hover:scale-[1.01] relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Access Dashboard <span className="text-xl">→</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                </button>
              </div>
              
              <div className="mt-10 pt-8 border-t border-white/10 text-center">
                <Link href="/" className="text-white/60 hover:text-white transition-colors text-base">
                  ← Back to QuickToolify Homepage
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-8 -right-8 w-24 h-24 border-2 border-orange-400/30 rounded-3xl rotate-12"></div>
          <div className="absolute -bottom-12 -left-12 w-32 h-32 border-2 border-purple-400/30 rounded-full rotate-[-12deg]"></div>
        </div>

        {/* Global Styles */}
        <style jsx global>{`
          @keyframes float {
            0%, 100% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
          }
          .animate-float { animation: float linear infinite; }
        `}</style>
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
