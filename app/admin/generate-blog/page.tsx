'use client'

import { useState } from 'react'

// Simple admin password check (client-side, good enough for personal use)
const ADMIN_PASSWORD = 'quicktoolify2024'

export default function GenerateBlogPage() {
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
    } else {
      setError('Wrong password')
    }
  }

  async function handleGenerate() {
    setLoading(true)
    setResult(null)
    setError('')

    try {
      const res = await fetch('/api/blog/cron-workflow', {
        headers: {
          Authorization: 'Bearer quicktoolify2024autoindex',
        },
      })
      const data = await res.json()

      if (data.success) {
        setResult(data)
      } else {
        setError(data.error ?? 'Something went wrong')
      }
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Login screen
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
        <div className="bg-gray-900 rounded-2xl p-8 w-full max-w-sm border border-gray-800">
          <h1 className="text-white text-2xl font-bold mb-2">Admin Access</h1>
          <p className="text-gray-700 text-sm mb-6">Enter password to continue</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-gray-800 text-white rounded-xl px-4 py-3 text-sm border border-gray-700 focus:outline-none focus:border-blue-500"
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }

  // Admin panel
  return (
    <div className="min-h-screen bg-gray-950 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-white text-3xl font-bold mb-2">Blog Generator</h1>
          <p className="text-gray-700">Generate and publish one AI blog post instantly</p>
        </div>

        {/* Generate button */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-6">
          <h2 className="text-white font-semibold mb-1">Generate New Blog Post</h2>
          <p className="text-gray-700 text-sm mb-5">
            Finds a trending topic → researches keywords → writes SEO blog → publishes to your site → submits to IndexNow
          </p>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
              loading
                ? 'bg-gray-700 text-gray-700 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/30'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating... (15-30 seconds)
              </span>
            ) : (
              '🚀 Generate & Publish Blog Post'
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900/30 border border-red-700 rounded-2xl p-5 mb-6">
            <p className="text-red-400 font-semibold mb-1">❌ Error</p>
            <p className="text-red-300 text-sm font-mono">{error}</p>
            {error.includes('relation') && (
              <p className="text-yellow-400 text-sm mt-3">
                ⚠️ Supabase tables not found. Run <code className="bg-gray-800 px-1 rounded">supabase/schema.sql</code> in your Supabase SQL Editor first.
              </p>
            )}
          </div>
        )}

        {/* Success result */}
        {result && (
          <div className="bg-green-900/20 border border-green-700 rounded-2xl p-6 mb-6">
            <p className="text-green-400 font-bold text-lg mb-4">✅ Blog Post Published!</p>

            <div className="space-y-3">
              <div className="bg-gray-900 rounded-xl p-4">
                <p className="text-gray-700 text-xs uppercase tracking-wider mb-1">Topic</p>
                <p className="text-white text-sm">{result.selectedTopic}</p>
              </div>
              <div className="bg-gray-900 rounded-xl p-4">
                <p className="text-gray-700 text-xs uppercase tracking-wider mb-1">Target Keyword</p>
                <p className="text-white text-sm">{result.keyword}</p>
              </div>
              <div className="bg-gray-900 rounded-xl p-4">
                <p className="text-gray-700 text-xs uppercase tracking-wider mb-1">Blog Title</p>
                <p className="text-white text-sm font-medium">{result.title}</p>
              </div>
              <div className="bg-gray-900 rounded-xl p-4">
                <p className="text-gray-700 text-xs uppercase tracking-wider mb-1">Published URL</p>
                <a
                  href={result.published}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 text-sm break-all underline"
                >
                  {result.published}
                </a>
              </div>

              {/* Cross-post results */}
              {result.crossPost && (
                <div className="bg-gray-900 rounded-xl p-4">
                  <p className="text-gray-700 text-xs uppercase tracking-wider mb-3">Cross-Post Status</p>
                  <div className="space-y-2">
                    {[
                      { key: 'blogger', label: '📝 Blogger' },
                      { key: 'devto', label: '💻 Dev.to' },
                      { key: 'hashnode', label: '🐦 Hashnode' },
                      { key: 'telegraph', label: '✈️ Telegra.ph' },
                      { key: 'wordpress', label: '🔐 WordPress' },
                      { key: 'livejournal', label: '📓 LiveJournal' },
                      { key: 'notion', label: '📋 Notion' },
                      { key: 'mastodon', label: '🐘 Mastodon' },
                      { key: 'bluesky', label: '🦋 Bluesky' },
                      { key: 'linkedin', label: '💼 LinkedIn' },
                      { key: 'telegram', label: '📱 Telegram' },
                      { key: 'pinterest', label: '📌 Pinterest' },
                    ].map(({ key, label }) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-gray-300 text-sm">{label}</span>
                        {result.crossPost[key]?.success ? (
                          <a href={result.crossPost[key].url} target="_blank" rel="noopener noreferrer"
                            className="text-green-400 text-xs underline">✅ Published →</a>
                        ) : result.crossPost[key]?.pending ? (
                          <span className="text-yellow-400 text-xs">⏳ Pending approval</span>
                        ) : (
                          <span className="text-red-400 text-xs">❌ {result.crossPost[key]?.error ?? 'Not configured'}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* GMB Post Content */}
              {result.crossPost?.gmbPost && (
                <div className="bg-gray-900 rounded-xl p-4">
                  <p className="text-gray-700 text-xs uppercase tracking-wider mb-2">📝 GMB Post (Copy & Paste)</p>
                  <pre className="text-gray-300 text-xs whitespace-pre-wrap leading-relaxed bg-gray-800 rounded-lg p-3 max-h-40 overflow-y-auto">
                    {result.crossPost.gmbPost.content}
                  </pre>
                  <button
                    onClick={() => navigator.clipboard.writeText(result.crossPost.gmbPost.content)}
                    className="mt-2 text-xs bg-gray-700 hover:bg-gray-600 text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    📋 Copy GMB Post
                  </button>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-5">
              <a
                href={result.published}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
              >
                View Blog Post →
              </a>
              <a
                href="/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
              >
                View Blog Page →
              </a>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="bg-gray-900 rounded-2xl p-5 border border-gray-800">
          <p className="text-gray-700 text-xs font-semibold uppercase tracking-wider mb-3">Auto Schedule</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-300">
              <span>Blog generation</span>
              <span className="text-green-400 font-medium">Daily 6:00 AM IST</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>IndexNow submission</span>
              <span className="text-green-400 font-medium">Daily 9:00 AM IST</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Cost</span>
              <span className="text-green-400 font-medium">$0 / month</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
