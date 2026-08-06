'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'

const CLIENT_ID   = '664366166196-3tc0qp275840ojsmppia6tnqmf2cp2ng.apps.googleusercontent.com'
const REDIRECT_URI = typeof window !== 'undefined'
  ? `${window.location.origin}/api/adsense/callback`
  : 'https://www.quicktoolify.com/api/adsense/callback'

const SCOPES = [
  'https://www.googleapis.com/auth/adsense',
  'https://www.googleapis.com/auth/adsense.readonly',
].join(' ')

interface AdUnit {
  name: string
  displayName: string
  reportingDimensionId?: string
  slotId?: string
  adCode?: string
}

interface CreateResult {
  name: string
  success: boolean
  slotId?: string
  adCode?: string
  error?: string
  unit?: AdUnit
}

interface ReportRow {
  cells: Array<{ value: string }>
}

export default function AdSenseDashboardClient() {
  const searchParams   = useSearchParams()
  const connected      = searchParams?.get('connected') === 'true'
  const authError      = searchParams?.get('error')

  const [status,       setStatus]       = useState<'idle'|'loading'|'creating'|'done'|'error'>('idle')
  const [adUnits,      setAdUnits]      = useState<AdUnit[]>([])
  const [createResults,setCreateResults]= useState<CreateResult[]>([])
  const [report,       setReport]       = useState<{ headers?: Array<{name:string}>; rows?: ReportRow[] } | null>(null)
  const [message,      setMessage]      = useState('')
  const [slotMap,      setSlotMap]      = useState<Record<string, string>>({})

  // ── Load existing ad units ─────────────────────────────────────────────────
  const loadAdUnits = useCallback(async () => {
    setStatus('loading')
    try {
      const res  = await fetch('/api/adsense')
      const data = await res.json()
      if (data.success) {
        const units: AdUnit[] = data.adUnits || []
        setAdUnits(units)
        setStatus('done')

        // Try to extract slot IDs from unit names
        const map: Record<string, string> = {}
        units.forEach((u: AdUnit) => {
          if (u.reportingDimensionId) {
            map[u.displayName] = u.reportingDimensionId
          }
        })
        setSlotMap(map)
      } else if (data.error === 'NOT_AUTHENTICATED') {
        setStatus('idle')
      } else {
        setMessage(data.error || 'Failed to load ad units')
        setStatus('error')
      }
    } catch (e) {
      setStatus('idle')
    }
  }, [])

  // ── Load report ────────────────────────────────────────────────────────────
  const loadReport = useCallback(async () => {
    try {
      const res  = await fetch('/api/adsense?action=report')
      const data = await res.json()
      if (data.success) setReport(data.report)
    } catch (_e) {}
  }, [])

  useEffect(() => {
    if (connected) {
      loadAdUnits()
      loadReport()
    }
  }, [connected, loadAdUnits, loadReport])

  // ── OAuth Login ────────────────────────────────────────────────────────────
  const handleLogin = () => {
    const params = new URLSearchParams({
      client_id:     CLIENT_ID,
      redirect_uri:  REDIRECT_URI,
      response_type: 'code',
      scope:         SCOPES,
      access_type:   'offline',
      prompt:        'consent',
    })
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params}`
  }

  // ── Create all 6 ad units ──────────────────────────────────────────────────
  const handleCreateUnits = async () => {
    setStatus('creating')
    setMessage('')
    try {
      const res  = await fetch('/api/adsense', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ action: 'create_units' }),
      })
      const data = await res.json()
      if (data.success) {
        setCreateResults(data.results || [])
        setStatus('done')
        setMessage('✅ Ad units created! Copy slot IDs below and update your .env.local')
        // Reload list
        await loadAdUnits()
      } else {
        setMessage(data.error || 'Failed to create ad units')
        setStatus('error')
      }
    } catch (e) {
      setMessage(e instanceof Error ? e.message : String(e))
      setStatus('error')
    }
  }

  // ── Copy to clipboard ──────────────────────────────────────────────────────
  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setMessage('✅ Copied to clipboard!')
      setTimeout(() => setMessage(''), 2000)
    })
  }

  // ── Generate .env snippet ──────────────────────────────────────────────────
  const getEnvSnippet = () => {
    const slotNames: Record<string, string> = {
      'QT - Top Tool Banner':         'NEXT_PUBLIC_ADSENSE_SLOT_TOP',
      'QT - Mid Content Rectangle':   'NEXT_PUBLIC_ADSENSE_SLOT_MID',
      'QT - In-Article Native':       'NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE',
      'QT - Sidebar Rectangle':       'NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR',
      'QT - Mobile Banner':           'NEXT_PUBLIC_ADSENSE_SLOT_MOBILE',
      'QT - Pre-Footer Leaderboard':  'NEXT_PUBLIC_ADSENSE_SLOT_FOOTER',
    }
    const lines = createResults
      .filter(r => r.success && r.slotId)
      .map(r => `${slotNames[r.name] || 'NEXT_PUBLIC_ADSENSE_SLOT_UNKNOWN'}=${r.slotId}`)
    return lines.join('\n')
  }

  // ── UI ─────────────────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 16px', fontFamily: 'system-ui, sans-serif' }}>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1a73e8, #0d47a1)', borderRadius: 12, padding: '24px 28px', color: '#fff', marginBottom: 28 }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>💰 AdSense Setup Dashboard</h1>
        <p style={{ margin: '8px 0 0', opacity: 0.85, fontSize: 14 }}>
          QuickToolify — Publisher ID: <code style={{ background: 'rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: 4 }}>pub-5889664223485881</code>
        </p>
      </div>

      {/* Error banner */}
      {authError && (
        <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 8, padding: '12px 16px', marginBottom: 20, color: '#dc2626' }}>
          ❌ Auth error: {decodeURIComponent(authError)}
        </div>
      )}

      {/* Message */}
      {message && (
        <div style={{ background: message.startsWith('✅') ? '#f0fdf4' : '#fef2f2', border: `1px solid ${message.startsWith('✅') ? '#86efac' : '#fca5a5'}`, borderRadius: 8, padding: '12px 16px', marginBottom: 20, color: message.startsWith('✅') ? '#16a34a' : '#dc2626' }}>
          {message}
        </div>
      )}

      {/* Step 1 — Connect */}
      <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '24px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>
          {connected ? '✅ Step 1 — Connected to AdSense' : '🔗 Step 1 — Connect AdSense Account'}
        </h2>
        <p style={{ color: '#6b7280', margin: '0 0 16px', fontSize: 14 }}>
          {connected
            ? 'Your AdSense account is connected. You can now create and manage ad units.'
            : 'Click the button below to connect your Google AdSense account via OAuth.'}
        </p>
        {!connected ? (
          <button onClick={handleLogin} style={{ background: '#1a73e8', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 24px', fontSize: 15, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/></svg>
            Login with Google AdSense
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ background: '#dcfce7', color: '#16a34a', padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600 }}>● Connected</span>
            <button onClick={loadAdUnits} style={{ background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontSize: 13 }}>
              🔄 Refresh
            </button>
          </div>
        )}
      </div>

      {/* Step 2 — Create Ad Units */}
      {connected && (
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '24px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>🎯 Step 2 — Create 6 Optimized Ad Units</h2>
          <p style={{ color: '#6b7280', margin: '0 0 16px', fontSize: 14 }}>
            Creates the 6 highest-earning ad unit types specifically optimized for a tools/utility website like QuickToolify.
          </p>

          {/* Ad unit plan */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12, marginBottom: 20 }}>
            {[
              { icon: '📐', name: 'Top Tool Banner',        size: '728×90',    why: 'Highest desktop CPM' },
              { icon: '⬛', name: 'Mid Content Rectangle',  size: '300×250',   why: '#1 CTR globally' },
              { icon: '📰', name: 'In-Article Native',      size: 'Responsive', why: 'Blends with content' },
              { icon: '📊', name: 'Sidebar Rectangle',      size: '300×250',   why: 'Constant visibility' },
              { icon: '📱', name: 'Mobile Banner',          size: '320×50',    why: 'Highest mobile RPM' },
              { icon: '🦶', name: 'Pre-Footer Leaderboard', size: '728×90',    why: 'High viewability CPM' },
            ].map(u => (
              <div key={u.name} style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 8, padding: '12px 14px' }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>{u.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</div>
                <div style={{ color: '#6b7280', fontSize: 12 }}>{u.size} · {u.why}</div>
              </div>
            ))}
          </div>

          <button
            onClick={handleCreateUnits}
            disabled={status === 'creating'}
            style={{ background: status === 'creating' ? '#9ca3af' : '#16a34a', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 24px', fontSize: 15, fontWeight: 600, cursor: status === 'creating' ? 'not-allowed' : 'pointer' }}
          >
            {status === 'creating' ? '⏳ Creating Ad Units...' : '🚀 Create All 6 Ad Units'}
          </button>
        </div>
      )}

      {/* Step 3 — Slot IDs */}
      {createResults.length > 0 && (
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '24px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <h2 style={{ margin: '0 0 16px', fontSize: 18 }}>📋 Step 3 — Your Ad Slot IDs</h2>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: '#f3f4f6' }}>
                  <th style={{ padding: '10px 12px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Ad Unit</th>
                  <th style={{ padding: '10px 12px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Status</th>
                  <th style={{ padding: '10px 12px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Slot ID</th>
                  <th style={{ padding: '10px 12px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {createResults.map((r, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f3f4f6' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 500 }}>{r.name}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <span style={{ color: r.success ? '#16a34a' : '#dc2626', fontWeight: 600 }}>
                        {r.success ? '✅ Created' : `❌ ${r.error?.slice(0, 40)}`}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      {r.slotId
                        ? <code style={{ background: '#f3f4f6', padding: '2px 8px', borderRadius: 4, fontFamily: 'monospace' }}>{r.slotId}</code>
                        : <span style={{ color: '#9ca3af' }}>—</span>
                      }
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      {r.slotId && (
                        <button onClick={() => copy(r.slotId!)} style={{ background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 4, padding: '4px 10px', cursor: 'pointer', fontSize: 12 }}>
                          Copy
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* .env snippet */}
          {getEnvSnippet() && (
            <div style={{ marginTop: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <h3 style={{ margin: 0, fontSize: 15 }}>📄 Add to your .env.local</h3>
                <button onClick={() => copy(getEnvSnippet())} style={{ background: '#1a73e8', color: '#fff', border: 'none', borderRadius: 6, padding: '6px 14px', cursor: 'pointer', fontSize: 12, fontWeight: 600 }}>
                  Copy All
                </button>
              </div>
              <pre style={{ background: '#1e293b', color: '#e2e8f0', padding: '16px', borderRadius: 8, fontSize: 13, overflowX: 'auto', margin: 0 }}>
                {getEnvSnippet()}
              </pre>
              <p style={{ color: '#6b7280', fontSize: 12, marginTop: 8 }}>
                ⚠️ After copying to .env.local, also add these to <strong>Vercel Dashboard → Settings → Environment Variables</strong>
              </p>
            </div>
          )}
        </div>
      )}

      {/* Existing Ad Units */}
      {connected && adUnits.length > 0 && (
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '24px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <h2 style={{ margin: '0 0 16px', fontSize: 18 }}>📦 Existing Ad Units ({adUnits.length})</h2>
          <div style={{ display: 'grid', gap: 8 }}>
            {adUnits.map((u, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 14px' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{u.displayName}</div>
                  {u.reportingDimensionId && (
                    <div style={{ color: '#6b7280', fontSize: 12 }}>Slot: {u.reportingDimensionId}</div>
                  )}
                </div>
                {u.reportingDimensionId && (
                  <button onClick={() => copy(u.reportingDimensionId!)} style={{ background: '#f3f4f6', border: '1px solid #e5e7eb', borderRadius: 4, padding: '4px 10px', cursor: 'pointer', fontSize: 12 }}>
                    Copy ID
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Earnings Report */}
      {report && (
        <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '24px', marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
          <h2 style={{ margin: '0 0 16px', fontSize: 18 }}>📊 Earnings — Last 7 Days</h2>
          {report.rows && report.rows.length > 0 ? (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#f3f4f6' }}>
                    {report.headers?.map((h: { name: string }, i: number) => (
                      <th key={i} style={{ padding: '8px 12px', textAlign: 'left', borderBottom: '1px solid #e5e7eb' }}>{h.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {report.rows.map((row: ReportRow, i: number) => (
                    <tr key={i} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      {row.cells.map((cell: { value: string }, j: number) => (
                        <td key={j} style={{ padding: '8px 12px' }}>{cell.value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: '#6b7280', fontSize: 14 }}>No earnings data yet — ads need a few hours to start showing data after setup.</p>
          )}
        </div>
      )}

      {/* Next Steps */}
      <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 12, padding: '20px 24px' }}>
        <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>📌 Next Steps After Getting Slot IDs</h3>
        <ol style={{ margin: 0, paddingLeft: 20, color: '#78350f', fontSize: 14, lineHeight: 1.8 }}>
          <li>Copy the <code>.env.local</code> snippet above and paste into your <strong>.env.local</strong> file</li>
          <li>Add the same variables to <strong>Vercel → Settings → Environment Variables</strong></li>
          <li>Redeploy: <code>git push origin main</code></li>
          <li>In AdSense dashboard → <strong>Ads → Auto ads → Turn ON</strong> for quicktoolify.com</li>
          <li>Wait 24-48 hours for ads to start appearing and earning</li>
        </ol>
      </div>

    </div>
  )
}
