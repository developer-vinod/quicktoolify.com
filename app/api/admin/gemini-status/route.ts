/**
 * GET /api/admin/gemini-status
 * Tests all 30 Gemini API keys and shows which are working / quota-hit
 * 
 * Usage:
 *   curl https://www.quicktoolify.com/api/admin/gemini-status \
 *     -H "Authorization: Bearer <CRON_SECRET>"
 */

import { NextRequest, NextResponse } from 'next/server'

function isAuthorized(req: NextRequest): boolean {
  const auth = req.headers.get('authorization')
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return auth === `Bearer ${secret}`
}

function getAllGeminiKeys(): Array<{ label: string; key: string }> {
  const keys: Array<{ label: string; key: string }> = []

  // Primary key
  const primary = process.env.GOOGLE_GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY
  if (primary) keys.push({ label: 'GOOGLE_GEMINI_API_KEY', key: primary })

  // GOOGLE_API_KEY_1 through GOOGLE_API_KEY_30
  for (let i = 1; i <= 30; i++) {
    const k = process.env[`GOOGLE_API_KEY_${i}`]
    if (k) keys.push({ label: `GOOGLE_API_KEY_${i}`, key: k })
  }

  return keys
}

async function testKey(label: string, key: string): Promise<{
  label: string
  keyPreview: string
  status: 'working' | 'quota_exhausted' | 'invalid' | 'error'
  statusCode: number
  message: string
}> {
  const keyPreview = `${key.slice(0, 6)}...${key.slice(-4)}`

  try {
    // Use a minimal prompt to test the key without wasting quota
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Reply with: {"ok":true}' }], role: 'user' }],
          generationConfig: { maxOutputTokens: 20 },
        }),
        signal: AbortSignal.timeout(10000),
      }
    )

    if (res.status === 200) {
      return { label, keyPreview, status: 'working', statusCode: 200, message: '✅ Working' }
    }
    if (res.status === 429) {
      const body = await res.json().catch(() => ({})) as { error?: { message?: string } }
      return { label, keyPreview, status: 'quota_exhausted', statusCode: 429, message: `⚠️ Quota exhausted: ${body.error?.message?.slice(0, 80) || 'Daily limit hit'}` }
    }
    if (res.status === 400 || res.status === 403) {
      return { label, keyPreview, status: 'invalid', statusCode: res.status, message: `❌ Invalid key (${res.status})` }
    }
    return { label, keyPreview, status: 'error', statusCode: res.status, message: `❌ HTTP ${res.status}` }

  } catch (err) {
    return {
      label, keyPreview, status: 'error', statusCode: 0,
      message: `❌ ${err instanceof Error ? err.message : 'Network error'}`,
    }
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const allKeys = getAllGeminiKeys()

  if (allKeys.length === 0) {
    return NextResponse.json({
      error: 'No Gemini keys found in env vars',
      hint: 'Add GOOGLE_GEMINI_API_KEY or GOOGLE_API_KEY_1 through GOOGLE_API_KEY_30 to Vercel',
    }, { status: 400 })
  }

  console.log(`[GeminiStatus] Testing ${allKeys.length} keys...`)

  // Test all keys in parallel (faster)
  const results = await Promise.all(
    allKeys.map(({ label, key }) => testKey(label, key))
  )

  const working = results.filter(r => r.status === 'working')
  const quotaHit = results.filter(r => r.status === 'quota_exhausted')
  const invalid = results.filter(r => r.status === 'invalid')
  const errors = results.filter(r => r.status === 'error')

  return NextResponse.json({
    summary: {
      total: allKeys.length,
      working: working.length,
      quota_exhausted: quotaHit.length,
      invalid: invalid.length,
      errors: errors.length,
    },
    rotation_will_use: working.length > 0
      ? `First available: ${working[0].label}`
      : quotaHit.length > 0
        ? `All keys quota-hit — try again tomorrow`
        : `No working keys found`,
    keys: results,
  })
}
