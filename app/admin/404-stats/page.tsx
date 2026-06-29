'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface NotFoundStat {
  url: string
  count: number
  lastSeen: string
  referrer?: string
}

export default function NotFoundStatsPage() {
  const [stats, setStats] = useState<NotFoundStat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [secret, setSecret] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)

  const fetchStats = async (adminSecret: string) => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('/api/track-404', {
        headers: {
          'Authorization': `Bearer ${adminSecret}`,
        },
      })

      if (res.status === 401) {
        setError('Unauthorized - Invalid admin secret')
        setIsAuthorized(false)
        return
      }

      if (!res.ok) {
        throw new Error('Failed to fetch stats')
      }

      const data = await res.json()
      setStats(data.stats || [])
      setIsAuthorized(true)
      // Store secret in sessionStorage for convenience
      sessionStorage.setItem('admin_secret', adminSecret)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load stats')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Try to load from sessionStorage
    const stored = sessionStorage.getItem('admin_secret')
    if (stored) {
      setSecret(stored)
      fetchStats(stored)
    } else {
      setLoading(false)
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (secret) {
      fetchStats(secret)
    }
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            404 Stats - Admin Access
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="secret" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Admin Secret
              </label>
              <input
                type="password"
                id="secret"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter admin secret"
                required
              />
            </div>
            {error && (
              <div className="text-red-600 dark:text-red-400 text-sm">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Access Stats'}
            </button>
          </form>
          <div className="mt-6 text-sm text-gray-600 dark:text-gray-400">
            <p>Set ADMIN_SECRET in your .env file to access this page.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              404 Not Found Stats
            </h1>
            <button
              onClick={() => fetchStats(secret)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400">Loading stats...</p>
            </div>
          ) : stats.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No 404 errors tracked yet. Great! 🎉
              </p>
            </div>
          ) : (
            <>
              <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <div className="text-sm text-blue-600 dark:text-blue-400 font-medium">Total Unique 404s</div>
                  <div className="text-3xl font-bold text-blue-900 dark:text-blue-100 mt-1">
                    {stats.length}
                  </div>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                  <div className="text-sm text-red-600 dark:text-red-400 font-medium">Total Hits</div>
                  <div className="text-3xl font-bold text-red-900 dark:text-red-100 mt-1">
                    {stats.reduce((sum, s) => sum + s.count, 0)}
                  </div>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                  <div className="text-sm text-yellow-600 dark:text-yellow-400 font-medium">Top 404</div>
                  <div className="text-lg font-bold text-yellow-900 dark:text-yellow-100 mt-1 truncate">
                    {stats[0]?.url || 'N/A'}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">URL</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Count</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Last Seen</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">Referrer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.map((stat, index) => (
                      <tr
                        key={stat.url}
                        className={`border-b border-gray-100 dark:border-gray-700 ${
                          index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800/50' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <code className="text-sm text-blue-600 dark:text-blue-400 break-all">
                            {stat.url}
                          </code>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center justify-center min-w-[2rem] px-2 py-1 text-sm font-semibold rounded-full bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200">
                            {stat.count}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(stat.lastSeen).toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">
                          {stat.referrer || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <h3 className="font-semibold text-yellow-900 dark:text-yellow-100 mb-2">
                  💡 Action Items
                </h3>
                <ul className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1">
                  <li>🔄 Add redirects in middleware.ts for high-count 404s</li>
                  <li>🔄 Check if these are old URLs that need permanent redirects</li>
                  <li>🔄 Update sitemap if valid pages are returning 404</li>
                  <li>🔄 Consider creating missing tools if there's demand</li>
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
