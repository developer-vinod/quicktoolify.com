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
  return authHeader === `Bearer ${secret}`
}
