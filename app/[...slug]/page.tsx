/**
 * Catch-all route — handles any URL that doesn't match existing pages.
 *
 * Previously this was 'use client' with router.replace('/') which caused:
 * - Google to see HTTP 200 + "Redirecting..." text
 * - Soft 404 — Google penalizes pages that show redirect text but return 200
 *
 * Fixed: server-side notFound() returns proper HTTP 404 to Googlebot.
 * This makes "Crawled - currently not indexed" pages properly 404 instead.
 */

import { notFound } from 'next/navigation'

export default function CatchAllPage() {
  notFound()
}
