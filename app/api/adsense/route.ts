import { NextRequest, NextResponse } from 'next/server'

const CLIENT_ID     = process.env.GOOGLE_ADSENSE_CLIENT_ID!
const CLIENT_SECRET = process.env.GOOGLE_ADSENSE_CLIENT_SECRET!
const PUB_ID        = 'pub-5889664223485881'
const ACCOUNT_ID    = `accounts/${PUB_ID}`

// ── Refresh access token using refresh token ─────────────────────────────────
async function refreshAccessToken(refreshToken: string): Promise<string> {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      refresh_token: refreshToken,
      client_id:     CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type:    'refresh_token',
    }),
  })
  const data = await res.json()
  if (!data.access_token) throw new Error('Failed to refresh token')
  return data.access_token
}

// ── Get access token from cookies ────────────────────────────────────────────
async function getToken(req: NextRequest): Promise<string> {
  let token = req.cookies.get('adsense_access_token')?.value
  if (!token) {
    const refresh = req.cookies.get('adsense_refresh_token')?.value
    if (!refresh) throw new Error('NOT_AUTHENTICATED')
    token = await refreshAccessToken(refresh)
  }
  return token
}

// ── AdSense API helper ────────────────────────────────────────────────────────
async function adsenseAPI(token: string, path: string, method = 'GET', body?: object) {
  const res = await fetch(`https://adsense.googleapis.com/v2/${path}`, {
    method,
    headers: {
      Authorization:  `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error?.message || `AdSense API error: ${res.status}`)
  return data
}

// ── 6 Optimized Ad Unit definitions (highest earning for a tools site) ────────
const AD_UNITS_TO_CREATE = [
  {
    name:        'QT - Top Tool Banner',
    displayName: 'QT - Top Tool Banner',
    contentAdsSettings: {
      size:   { width: 728, height: 90 },
      type:   'DISPLAY',
    },
    // Leaderboard above tool area — highest CPM desktop
  },
  {
    name:        'QT - Mid Content Rectangle',
    displayName: 'QT - Mid Content Rectangle',
    contentAdsSettings: {
      size:   { width: 300, height: 250 },
      type:   'DISPLAY',
    },
    // 300x250 Medium Rectangle — #1 highest CTR globally
  },
  {
    name:        'QT - In-Article Native',
    displayName: 'QT - In-Article Native',
    contentAdsSettings: {
      size:   { width: 0, height: 0 },
      type:   'ARTICLE',
    },
    // In-article native ad — blends with content, high CTR
  },
  {
    name:        'QT - Sidebar Rectangle',
    displayName: 'QT - Sidebar Rectangle',
    contentAdsSettings: {
      size:   { width: 300, height: 250 },
      type:   'DISPLAY',
    },
    // Sidebar 300x250 — constant visibility
  },
  {
    name:        'QT - Mobile Banner',
    displayName: 'QT - Mobile Banner',
    contentAdsSettings: {
      size:   { width: 320, height: 50 },
      type:   'DISPLAY',
    },
    // Mobile sticky bottom — highest mobile RPM
  },
  {
    name:        'QT - Pre-Footer Leaderboard',
    displayName: 'QT - Pre-Footer Leaderboard',
    contentAdsSettings: {
      size:   { width: 728, height: 90 },
      type:   'DISPLAY',
    },
    // Above footer — high viewability = high CPM
  },
]

// ── GET — list ad units + get ad client ID ────────────────────────────────────
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const action = searchParams.get('action') || 'list'

  try {
    const token = await getToken(req)

    if (action === 'adclients') {
      const data = await adsenseAPI(token, `${ACCOUNT_ID}/adclients`)
      return NextResponse.json({ success: true, adclients: data.adClients || [] })
    }

    if (action === 'report') {
      // Earnings report — last 7 days
      const today = new Date()
      const week  = new Date(today)
      week.setDate(today.getDate() - 7)
      const fmt = (d: Date) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`

      const data = await adsenseAPI(token,
        `${ACCOUNT_ID}/reports:generate?` + new URLSearchParams({
          'dateRange':            'LAST_7_DAYS',
          'metrics':              ['ESTIMATED_EARNINGS','PAGE_VIEWS','CLICKS','IMPRESSIONS','PAGE_VIEWS_RPM','CLICKS_CTR'].join('&metrics='),
          'dimensions':           'DATE',
          'reportingTimeZone':    'ACCOUNT_TIME_ZONE',
        }).toString()
      )
      return NextResponse.json({ success: true, report: data })
    }

    // Default: list ad units
    const adclients = await adsenseAPI(token, `${ACCOUNT_ID}/adclients`)
    const adclientId = adclients.adClients?.[0]?.name

    if (!adclientId) {
      return NextResponse.json({ success: false, error: 'No ad client found' }, { status: 404 })
    }

    const units = await adsenseAPI(token, `${adclientId}/adunits`)
    return NextResponse.json({ success: true, adUnits: units.adUnits || [], adclientId })

  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg === 'NOT_AUTHENTICATED') {
      return NextResponse.json({ success: false, error: 'NOT_AUTHENTICATED' }, { status: 401 })
    }
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}

// ── POST — create all 6 optimized ad units ────────────────────────────────────
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const action = body.action || 'create_units'

  try {
    const token = await getToken(req)

    if (action === 'create_units') {
      // Get ad client
      const adclients  = await adsenseAPI(token, `${ACCOUNT_ID}/adclients`)
      const adclientId = adclients.adClients?.[0]?.name

      if (!adclientId) {
        return NextResponse.json({ success: false, error: 'No ad client found — make sure Auto Ads is enabled in AdSense' }, { status: 404 })
      }

      // Create all 6 units
      const results: Array<{
        name: string
        success: boolean
        unit?: { name: string; displayName: string; reportingDimensionId?: string }
        adCode?: string
        slotId?: string
        error?: string
      }> = []

      for (const unitDef of AD_UNITS_TO_CREATE) {
        try {
          const created = await adsenseAPI(token, `${adclientId}/adunits`, 'POST', unitDef)
          // Get ad code for this unit
          let adCode = ''
          let slotId = ''
          try {
            const codeRes = await adsenseAPI(token, `${created.name}/adcode`)
            adCode = codeRes.adCode || ''
            // Extract slot ID from ad code
            const match = adCode.match(/data-ad-slot="(\d+)"/)
            slotId = match?.[1] || ''
          } catch (_e) { /* ad code fetch failed — not critical */ }

          results.push({ name: unitDef.displayName, success: true, unit: created, adCode, slotId })
        } catch (e) {
          const errMsg = e instanceof Error ? e.message : String(e)
          results.push({ name: unitDef.displayName, success: false, error: errMsg })
        }
      }

      return NextResponse.json({ success: true, results, adclientId })
    }

    if (action === 'get_adcode') {
      const token2    = await getToken(req)
      const unitName  = body.unitName as string
      const codeRes   = await adsenseAPI(token2, `${unitName}/adcode`)
      return NextResponse.json({ success: true, adCode: codeRes.adCode })
    }

    return NextResponse.json({ success: false, error: 'Unknown action' }, { status: 400 })

  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg === 'NOT_AUTHENTICATED') {
      return NextResponse.json({ success: false, error: 'NOT_AUTHENTICATED' }, { status: 401 })
    }
    return NextResponse.json({ success: false, error: msg }, { status: 500 })
  }
}
