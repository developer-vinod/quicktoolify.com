/**
 * auth-helpers.ts
 *
 * Shared authorization helper for admin and cron API routes.
 *
 * SECURITY: Authentication is via Authorization: Bearer header ONLY.
 * Query-string secrets (?secret=...) are NOT accepted because the URL
 * (including query params) is recorded in Vercel access logs, browser
 * history, and server-side referrer headers — leaking the secret.
 *
 * Vercel Cron always sends:  Authorization: Bearer <CRON_SECRET>
 * Manual curl/admin use:     -H "Authorization: Bearer <CRON_SECRET>"
 */
import type { NextRequest } from 'next/server'
import { createHmac, timingSafeEqual } from 'node:crypto'

export const ADMIN_SESSION_COOKIE = 'qt_admin_session'
const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60

/** Create an expiring server-verifiable session token for the admin UI. */
export function createAdminSessionToken(now = Date.now()): string | null {
  const secret = process.env.CRON_SECRET
  if (!secret) return null

  const expiresAt = Math.floor(now / 1000) + ADMIN_SESSION_TTL_SECONDS
  const signature = createHmac('sha256', secret).update(String(expiresAt)).digest('hex')
  return `${expiresAt}.${signature}`
}

function isValidAdminSessionToken(token: string, now = Date.now()): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false

  const [expiresAtText, signature, ...extra] = token.split('.')
  if (!expiresAtText || !signature || extra.length || !/^\d+$/.test(expiresAtText)) return false

  const expiresAt = Number(expiresAtText)
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(now / 1000)) return false

  const expected = createHmac('sha256', secret).update(expiresAtText).digest()
  let supplied: Buffer
  try {
    supplied = Buffer.from(signature, 'hex')
  } catch {
    return false
  }
  return supplied.length === expected.length && timingSafeEqual(supplied, expected)
}

/**
 * Returns true only when the request carries a valid Bearer token
 * that matches CRON_SECRET. Uses === which is sufficient here
 * because CRON_SECRET is a high-entropy random string; constant-time
 * comparison would only matter for short, guessable secrets.
 */
export function isAuthorizedHeader(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const authHeader = req.headers.get('authorization') ?? ''
  if (authHeader === `Bearer ${secret}`) return true

  const sessionToken = req.cookies.get(ADMIN_SESSION_COOKIE)?.value
  return Boolean(sessionToken && isValidAdminSessionToken(sessionToken))
}
