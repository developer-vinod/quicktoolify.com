'use client'

import { useState, useEffect } from 'react'

interface SeoCheck {
  status: 'pass' | 'warn' | 'fail'
  detail: string
  current?: string
}

interface SentinelAuditResult {
  url: string
  score: number
  eeatScore: number
  qualityScore: number
  seoChecks: Record<string, SeoCheck>
  issues?: any[]
  recommendations?: any[]
  aiFixes?: any[]
  timestamp?: string
}

export default function SEOSentinelPage() {
  const [url, setUrl] = useState('')
  const [auditResult, setAuditResult] = useState<SentinelAuditResult | null>(null)
  const [history, setHistory] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [historyLoading, setHistoryLoading] = useState(true)
  const [crawlerLoading, setCrawlerLoading] = useState(false)
  const [hcuLoading, setHcuLoading] = useState(false)
  const [applyLoading, setApplyLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/seo-sentinel/history')
      const data = await res.json()
      setHistory(data.history || [])
    } catch (err) {
      console.error('Failed to fetch history', err)
    } finally {
      setHistoryLoading(false)
    }
  }

  const runSitemapCrawler = async () => {
    setCrawlerLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/seo-sentinel/sitemap-crawler')
      const data = await res.json()
      if (data.success) {
        alert(`Sitemap audit complete! Audited ${data.audited} URLs.`)
        fetchHistory()
      } else {
        throw new Error(data.error || 'Crawler failed')
      }
    } catch (err: any) {
      setError(`Crawler Error: ${err.message}`)
    } finally {
      setCrawlerLoading(false)
    }
  }

  const generateHCUContent = async () => {
    if (!auditResult) return
    setHcuLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: 'tool-faq-hcu',
          toolName: auditResult.seoChecks.h1.current || new URL(auditResult.url).pathname.split('/').pop(),
          categoryName: new URL(auditResult.url).pathname.split('/')[1] || 'Tools',
          description: auditResult.seoChecks.description.current || 'Online free tool'
        }),
      })
      const data = await res.json()
      if (data.faq) {
        // Create a temporary container to show the content
        const win = window.open('', '_blank')
        if (win) {
          win.document.write(`
            <html>
              <head>
                <title>HCU Content Preview</title>
                <style>
                  body { font-family: sans-serif; padding: 40px; line-height: 1.6; max-width: 800px; margin: 0 auto; background: #f9fafb; }
                  h1 { color: #111827; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
                  h2 { color: #4f46e5; margin-top: 30px; }
                  pre { background: #1f2937; color: #f3f4f6; padding: 20px; border-radius: 8px; overflow-x: auto; white-space: pre-wrap; }
                  .section { background: white; padding: 25px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); margin-bottom: 20px; }
                </style>
              </head>
              <body>
                <h1>HCU Content Preview</h1>
                <div class="section">
                  <h2>FAQ Section</h2>
                  <pre>${data.faq}</pre>
                </div>
                <div class="section">
                  <h2>How-To Steps</h2>
                  <pre>${data.howTo}</pre>
                </div>
                <div class="section">
                  <h2>JSON-LD Schema</h2>
                  <pre>${JSON.stringify(JSON.parse(data.schema), null, 2)}</pre>
                </div>
              </body>
            </html>
          `)
          win.document.close()
        }
      } else {
        throw new Error(data.error || 'HCU Generation failed')
      }
    } catch (err: any) {
      setError(`HCU Error: ${err.message}`)
    } finally {
      setHcuLoading(false)
    }
  }

  const applyHCUContent = async () => {
    if (!auditResult) return
    setApplyLoading(true)
    setError(null)
    try {
      const toolSlug = new URL(auditResult.url).pathname.split('/').pop()
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool: 'tool-faq-hcu',
          toolName: auditResult.seoChecks.h1.current || toolSlug,
          categoryName: new URL(auditResult.url).pathname.split('/')[1] || 'Tools',
          description: auditResult.seoChecks.description.current || 'Online free tool',
          apply: true,
          toolSlug: toolSlug
        }),
      })
      const data = await res.json()
      if (data.faq) {
        alert('✅ HCU Content Generated & Applied to Website Automatically!')
      } else {
        throw new Error(data.error || 'Apply failed')
      }
    } catch (err: any) {
      setError(`Apply Error: ${err.message}`)
    } finally {
      setApplyLoading(false)
    }
  }

  useEffect(() => {
    fetchHistory()
  }, [])

  const handleAudit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) return

    setLoading(true)
    setError(null)
    setAuditResult(null)

    try {
      const res = await fetch('/api/seo-sentinel/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })

      if (!res.ok) throw new Error('Audit failed')
      const data = await res.json()
      setAuditResult(data)
      fetchHistory() // Refresh history after new audit
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">🛡️ SEO Sentinel Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Autonomous SEO Analysis & Fixer</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm font-bold border border-red-100 dark:border-red-900/50 hover:bg-red-100 transition-all flex items-center gap-2"
              title="Force full page reload (Ctrl+Shift+R)"
            >
              🔄 Hard Refresh
            </button>
            <button 
              onClick={runSitemapCrawler}
              disabled={crawlerLoading}
              className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 rounded-lg text-sm font-bold border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-200 transition-all flex items-center gap-2"
            >
              {crawlerLoading ? 'Crawling...' : '🕸️ Scan Sitemap'}
            </button>
            <div className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-bold border border-green-200 dark:border-green-800">
              📡 Live Monitoring Active
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
              <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">New Page Audit</h2>
              <form onSubmit={handleAudit} className="flex gap-4">
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter URL to audit (e.g. https://quicktoolify.com/...)"
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  {loading ? 'Analyzing...' : 'Audit Now'}
                </button>
              </form>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-100">
                {error}
              </div>
            )}

            {auditResult && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">SEO Score</div>
                    <div className={`text-5xl font-black ${auditResult.score >= 90 ? 'text-green-500' : auditResult.score >= 70 ? 'text-yellow-500' : 'text-red-500'}`}>
                      {auditResult.score}
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">EEAT Score</div>
                    <div className="text-5xl font-black text-blue-500">{auditResult.eeatScore}</div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-center">
                    <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">Quality</div>
                    <div className="text-5xl font-black text-purple-500">{auditResult.qualityScore}</div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={generateHCUContent}
                    disabled={hcuLoading}
                    className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-purple-500/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {hcuLoading ? (
                      <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Generating...</>
                    ) : (
                      <>🛡️ Preview HCU Content</>
                    )}
                  </button>
                  <button
                    onClick={applyHCUContent}
                    disabled={applyLoading}
                    className="flex-1 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-green-500/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {applyLoading ? (
                      <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Applying...</>
                    ) : (
                      <>✅ Auto-Apply HCU to Site</>
                    )}
                  </button>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex justify-between items-center">
                    <h3 className="font-bold text-gray-900 dark:text-white">Health Check Details</h3>
                    <span className="text-xs text-gray-500 font-mono">{new URL(auditResult.url).pathname}</span>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(auditResult.seoChecks).map(([key, check]) => (
                        <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800">
                          <div className="flex items-center gap-3">
                            <span className={`w-2.5 h-2.5 rounded-full ${check.status === 'pass' ? 'bg-green-500' : check.status === 'warn' ? 'bg-yellow-500' : 'bg-red-500'}`}></span>
                            <span className="capitalize font-medium text-sm text-gray-700 dark:text-gray-300">{key}</span>
                          </div>
                          <span className="text-xs text-gray-500">{check.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {auditResult.aiFixes && auditResult.aiFixes.length > 0 && (
                  <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl shadow-sm border border-indigo-100 dark:border-indigo-800 overflow-hidden">
                    <div className="px-6 py-4 border-b border-indigo-100 dark:border-indigo-800 bg-indigo-100/50 dark:bg-indigo-900/40">
                      <h3 className="font-bold text-indigo-900 dark:text-indigo-100">✨ AI-Powered SEO Fixes</h3>
                    </div>
                    <div className="p-6">
                      <div className="space-y-6">
                        {auditResult.aiFixes.map((fix, idx) => (
                          <div key={idx} className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 bg-indigo-600 text-white text-[10px] font-black rounded uppercase">{fix.field}</span>
                              <span className="text-xs font-bold text-indigo-800 dark:text-indigo-300">Expert Suggestion</span>
                            </div>
                            <div className="p-4 bg-white dark:bg-gray-800 border border-indigo-200 dark:border-indigo-800 rounded-lg shadow-sm">
                              <p className="text-gray-900 dark:text-white font-medium mb-2 leading-relaxed">{fix.suggestion}</p>
                              <div className="flex items-start gap-2 pt-2 border-t border-indigo-50 dark:border-indigo-900/50">
                                <span className="text-indigo-400 italic text-sm">💡</span>
                                <p className="text-xs text-gray-500 italic leading-relaxed">{fix.reason}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                <h3 className="font-bold text-gray-900 dark:text-white">Recent Audits</h3>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700 max-h-[600px] overflow-y-auto">
                {historyLoading ? (
                  <div className="p-8 text-center text-gray-500 text-sm">Loading history...</div>
                ) : history.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 text-sm">No audit history yet</div>
                ) : (
                  history.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setUrl(item.url)
                        setAuditResult({
                          url: item.url,
                          timestamp: item.created_at,
                          score: item.score,
                          seoChecks: item.seo_checks,
                          eeatScore: item.eeat_score,
                          qualityScore: item.quality_score,
                          issues: item.issues,
                          recommendations: item.recommendations,
                          aiFixes: item.ai_fixes
                        })
                      }}
                      className="w-full p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors group"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-mono text-gray-400 truncate flex-1 mr-2">{new URL(item.url).pathname}</span>
                        <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${item.score >= 90 ? 'bg-green-100 text-green-700' : item.score >= 70 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                          {item.score}
                        </span>
                      </div>
                      <div className="text-[10px] text-gray-400">
                        {new Date(item.created_at).toLocaleString()}
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
