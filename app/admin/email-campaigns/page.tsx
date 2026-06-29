'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Subscriber {
  email: string
  subscribed: boolean
  created_at: string
  last_emailed_at: string | null
}

export default function EmailCampaignsPage() {
  const [secret, setSecret] = useState('')
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [authError, setAuthError] = useState('')

  const [emailInput, setEmailInput] = useState('')
  const [customMessage, setCustomMessage] = useState('')
  const [subscribers, setSubscribers] = useState<Subscriber[]>([])
  const [loading, setLoading] = useState(false)
  const [importing, setImporting] = useState(false)
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [stats, setStats] = useState<{ sent?: number; failed?: number; wouldSendTo?: number } | null>(null)

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 5000)
  }

  const fetchSubscribers = async (adminSecret: string) => {
    setLoading(true)
    try {
      const res = await fetch('/api/email/subscribe', {
        headers: { Authorization: `Bearer ${adminSecret}` },
      })
      if (res.status === 401) {
        setAuthError('Invalid admin secret')
        setIsAuthorized(false)
        return
      }
      const data = await res.json()
      setSubscribers(data.subscribers || [])
      setIsAuthorized(true)
      sessionStorage.setItem('admin_secret', adminSecret)
    } catch {
      setAuthError('Failed to connect')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const stored = sessionStorage.getItem('admin_secret')
    if (stored) {
      setSecret(stored)
      fetchSubscribers(stored)
    }
  }, [])

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    if (secret) fetchSubscribers(secret)
  }

  const handleImport = async () => {
    if (!emailInput.trim()) return
    setImporting(true)

    // Parse comma-separated emails
    const emails = emailInput
      .split(/[\n,]+/)
      .map(e => e.trim())
      .filter(e => e.length > 0)

    try {
      const res = await fetch('/api/email/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({ emails }),
      })
      const data = await res.json()
      if (data.success) {
        showMessage('success', `✅ ${data.message}`)
        setEmailInput('')
        fetchSubscribers(secret)
      } else {
        showMessage('error', data.error || 'Import failed')
      }
    } catch {
      showMessage('error', 'Network error')
    } finally {
      setImporting(false)
    }
  }

  const handleSendCampaign = async (testMode = false) => {
    setSending(true)
    setStats(null)
    try {
      const res = await fetch('/api/email/send-campaign', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret}`,
        },
        body: JSON.stringify({
          message: customMessage || null,
          testMode,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStats(data)
        if (testMode) {
          showMessage('success', `👀 Test: Would send to ${data.wouldSendTo} subscribers`)
        } else {
          showMessage('success', `📧 ${data.message}`)
          fetchSubscribers(secret)
        }
      } else {
        showMessage('error', data.error || 'Send failed')
      }
    } catch {
      showMessage('error', 'Network error')
    } finally {
      setSending(false)
    }
  }

  // Auth screen
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <div className="text-center mb-6">
            <div className="text-4xl mb-3">📧</div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Email Campaigns</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Admin access required</p>
          </div>
          <form onSubmit={handleAuth} className="space-y-4">
            <input
              type="password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              placeholder="Enter admin secret"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
              required
            />
            {authError && <p className="text-red-500 text-sm">{authError}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50"
            >
              {loading ? 'Checking...' : 'Access Dashboard'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  const totalSubscribers = subscribers.length
  const emailedToday = subscribers.filter(s => {
    if (!s.last_emailed_at) return false
    const today = new Date().toISOString().split('T')[0]
    return s.last_emailed_at.startsWith(today)
  }).length
  const pendingToday = totalSubscribers - emailedToday

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">📧 Email Campaigns</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage subscribers & send promotional emails</p>
          </div>
          <Link href="/admin" className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm">
            ← Admin
          </Link>
        </div>

        {/* Message */}
        {message && (
          <div className={`p-4 rounded-lg text-sm font-medium ${
            message.type === 'success'
              ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800'
              : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
          }`}>
            {message.text}
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
            <div className="text-3xl font-bold text-indigo-600">{totalSubscribers}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Total Subscribers</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
            <div className="text-3xl font-bold text-green-600">{emailedToday}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Emailed Today</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
            <div className="text-3xl font-bold text-orange-500">{Math.min(pendingToday, 90)}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Pending (Today)</div>
          </div>
        </div>

        {/* Import Emails */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📥 Import Emails
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            Paste emails separated by commas or new lines. Duplicates are automatically ignored.
          </p>
          <textarea
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="user1@gmail.com, user2@gmail.com, user3@yahoo.com\nuser4@hotmail.com"
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white text-sm font-mono resize-none"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-gray-400">
              {emailInput.split(/[\n,]+/).filter(e => e.trim()).length} emails detected
            </span>
            <button
              onClick={handleImport}
              disabled={importing || !emailInput.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors disabled:opacity-50 text-sm"
            >
              {importing ? 'Importing...' : '📥 Import Emails'}
            </button>
          </div>
        </div>

        {/* Send Campaign */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            🚀 Send Campaign
          </h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Custom Message (optional)
            </label>
            <textarea
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Leave blank to use the default promotional message, or write a custom message here..."
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white text-sm resize-none"
            />
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 mb-4 text-sm text-blue-800 dark:text-blue-200">
            ℹ️ Daily limit: <strong>90 emails/day</strong> (Resend free tier). Subscribers already emailed today are skipped automatically.
          </div>

          {stats && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 mb-4 text-sm">
              {stats.wouldSendTo !== undefined && (
                <p className="text-gray-700 dark:text-gray-300">👀 Would send to: <strong>{stats.wouldSendTo}</strong> subscribers</p>
              )}
              {stats.sent !== undefined && (
                <p className="text-gray-700 dark:text-gray-300">✅ Sent: <strong>{stats.sent}</strong> | ❌ Failed: <strong>{stats.failed || 0}</strong></p>
              )}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => handleSendCampaign(true)}
              disabled={sending || totalSubscribers === 0}
              className="flex-1 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 text-sm"
            >
              {sending ? 'Checking...' : '👀 Test (Preview Only)'}
            </button>
            <button
              onClick={() => handleSendCampaign(false)}
              disabled={sending || totalSubscribers === 0}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 text-sm"
            >
              {sending ? 'Sending...' : '📧 Send Campaign Now'}
            </button>
          </div>
        </div>

        {/* Subscriber List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              👥 Subscribers ({totalSubscribers})
            </h2>
            <button
              onClick={() => fetchSubscribers(secret)}
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          ) : subscribers.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              No subscribers yet. Import some emails above!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">Email</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">Added</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">Last Emailed</th>
                    <th className="text-left py-2 px-3 font-semibold text-gray-700 dark:text-gray-300">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.slice(0, 50).map((sub, i) => {
                    const emailedToday = sub.last_emailed_at?.startsWith(
                      new Date().toISOString().split('T')[0]
                    )
                    return (
                      <tr
                        key={sub.email}
                        className={`border-b border-gray-50 dark:border-gray-700/50 ${
                          i % 2 === 0 ? 'bg-gray-50/50 dark:bg-gray-800/30' : ''
                        }`}
                      >
                        <td className="py-2 px-3 text-gray-800 dark:text-gray-200 font-mono">{sub.email}</td>
                        <td className="py-2 px-3 text-gray-500 dark:text-gray-400">
                          {new Date(sub.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-2 px-3 text-gray-500 dark:text-gray-400">
                          {sub.last_emailed_at
                            ? new Date(sub.last_emailed_at).toLocaleDateString()
                            : 'Never'}
                        </td>
                        <td className="py-2 px-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                            emailedToday
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                              : 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
                          }`}>
                            {emailedToday ? '✅ Sent today' : '⏳ Pending'}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              {subscribers.length > 50 && (
                <p className="text-center text-sm text-gray-400 mt-3">
                  Showing 50 of {subscribers.length} subscribers
                </p>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
