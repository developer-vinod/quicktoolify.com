/**
 * validate-sitemap.mjs
 *
 * SCOPE — what this validator checks (source-code only, no HTTP requests):
 *
 * 1. Tool slugs (LIVE_TOOL_SLUGS in lib/sitemap-urls.ts):
 *    - Route file app/tools/<slug>/page.tsx must exist
 *    - robots.index must not be false (noindex pages waste sitemap slots)
 *    - Canonical URL must be self-referencing
 *    - No duplicate slugs
 *    - Reverse check: indexable+self-canonical tool routes not in sitemap
 *
 * 2. Category slugs (lib/categories.ts):
 *    - Dynamic route app/category/[slug]/page.tsx must exist
 *    - Every unique category slug in categories.ts should have a sitemap entry
 *      (app/sitemap.ts generates /category/<slug> for every unique slug)
 *    - No duplicate category slugs in categories.ts
 *
 * 3. Static routes (app/sitemap.ts hardcoded list):
 *    - /, /tools, /blog, /about, /contact, /privacy, /terms, /faq
 *    - Each must have a matching route file in app/
 *
 * CANNOT CHECK (requires runtime or database access):
 * - Blog URLs: slugs come from Supabase; only validates that
 *   app/blog/[slug]/page.tsx exists as the dynamic handler.
 * - Whether deployed URLs return HTTP 200.
 * - Whether production canonical/robots headers match source code.
 *
 * Run:  node scripts/validate-sitemap.mjs
 * Exit: 0 = all checks passed, 1 = one or more failures.
 *
 * Safe to run in CI: reads local files only, makes no changes.
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'fs'
import { join, resolve } from 'path'
import { fileURLToPath } from 'url'

const ROOT       = resolve(fileURLToPath(import.meta.url), '../../')
const TOOLS_DIR  = join(ROOT, 'app', 'tools')
const SITEMAP_TS = join(ROOT, 'lib', 'sitemap-urls.ts')
const CATS_TS    = join(ROOT, 'lib', 'categories.ts')
const SITE       = 'https://www.quicktoolify.com'

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Read LIVE_TOOL_SLUGS array from lib/sitemap-urls.ts (source parsing, no import). */
function parseLiveToolSlugs (filePath) {
  const content   = readFileSync(filePath, 'utf8')
  const markerIdx = content.indexOf('export const LIVE_TOOL_SLUGS')
  if (markerIdx === -1) throw new Error('LIVE_TOOL_SLUGS not found in ' + filePath)

  const eqIdx      = content.indexOf('= [', markerIdx)
  if (eqIdx === -1) throw new Error('Could not find = [ after LIVE_TOOL_SLUGS')
  const openBracket = eqIdx + 2

  let depth = 0, end = openBracket
  for (let i = openBracket; i < content.length; i++) {
    if      (content[i] === '[') depth++
    else if (content[i] === ']') { depth--; if (depth === 0) { end = i; break } }
  }

  const slugs = []
  for (const line of content.slice(openBracket + 1, end).split('\n')) {
    const trimmed = line.trimStart()
    if (trimmed.startsWith('//')) continue
    const m = trimmed.match(/^'([a-z0-9-]+)'/)
    if (m) slugs.push(m[1])
  }
  return slugs
}

/**
 * Parse unique category slugs from lib/categories.ts by extracting every
 *   slug: 'some-slug'
 * inside an exported categories array, then deduplicating.
 */
function parseCategorySlugs (filePath) {
  const content = readFileSync(filePath, 'utf8')
  // Match lines that look like:  slug: 'converter-tools',
  // Only pick up Category-level slugs (not Tool slugs that are a different shape).
  // categories.ts Category objects appear near the top level and have a `name` and `desc` field;
  // we grab every slug: '<value>' and then filter to those that have a matching category block.
  const allMatches = [...content.matchAll(/\bslug:\s*'([a-z0-9-]+)'/g)].map(m => m[1])

  // Category slugs appear exactly once in the outer array (not inside tools[]).
  // Deduplicate and return.
  return [...new Set(allMatches)]
}

/**
 * Parse ONLY Category-level slugs (not tool slugs) from lib/categories.ts.
 * Strategy: match the pattern used by Category objects:
 *   name: '...', slug: '...', desc: '...', color: '...', bg: '...'
 * which is distinct from Tool objects:
 *   { name: '...', slug: '...', desc: '...', isLive: ... }
 */
function parseCategoryLevelSlugs (filePath) {
  const content = readFileSync(filePath, 'utf8')
  // Category objects have a 'bg:' field immediately nearby; Tool objects do not.
  // Extract blocks that have slug + bg in them (category pattern).
  const slugs = []
  const seen  = new Set()
  // Match: slug: '...' followed within ~200 chars by bg: '...'
  const re = /slug:\s*'([a-z0-9-]+)'[^{]*?bg:\s*'#/gs
  for (const m of content.matchAll(re)) {
    const slug = m[1]
    if (!seen.has(slug)) { seen.add(slug); slugs.push(slug) }
  }
  return slugs
}

/** Inspect a tool page.tsx to extract robots.index and canonical. */
function analyzeToolPage (slug) {
  const filePath = join(TOOLS_DIR, slug, 'page.tsx')
  let content
  try { content = readFileSync(filePath, 'utf8') }
  catch { return { exists: false } }

  // Read the general robots directive separately from the nested Googlebot
  // directive so an index:false in one cannot be mistaken for the other.
  const robotsPrefix = content.match(/robots\s*:\s*\{([\s\S]*?)(?=googleBot\s*:|\})/)?.[1] ?? ''
  const robotsIndex = robotsPrefix.match(/\bindex\s*:\s*(true|false)/)?.[1]
  const googleBotBody = content.match(/googleBot\s*:\s*\{([\s\S]{0,300}?)\}/)?.[1] ?? ''
  const googleBotIndex = googleBotBody.match(/\bindex\s*:\s*(true|false)/)?.[1]
  const isNoindex = robotsIndex === 'false' || googleBotIndex === 'false'
  // A Googlebot-specific `index:true` conflicts with a general noindex.
  const googleBotIndexConflict = robotsIndex === 'false' && googleBotIndex === 'true'

  // Canonical: literal string or TOOL_URL variable pattern
  let canonical = null
  const canonLit = content.match(/canonical:\s*'(https?:\/\/[^']+)'/)
  if (canonLit) {
    canonical = canonLit[1]
  } else {
    const toolBacktick = content.match(/const TOOL[^=]*=\s*`\$\{SITE\}(\/tools\/[^`]+)`/)
    if (toolBacktick) canonical = `${SITE}${toolBacktick[1]}`
    else {
      const toolStr = content.match(/const TOOL[^=]*=\s*'(https?:\/\/[^']+)'/)
      if (toolStr) canonical = toolStr[1]
    }
  }

  const expectedCanonical = `${SITE}/tools/${slug}`
  const isSelfCanonical   = canonical === expectedCanonical
  return { exists: true, isNoindex, googleBotIndexConflict, canonical, isSelfCanonical, expectedCanonical }
}

/** Return all sub-directories of TOOLS_DIR that have a page.tsx. */
function getAllToolRoutes () {
  return readdirSync(TOOLS_DIR).filter(name => {
    const full = join(TOOLS_DIR, name)
    try { return statSync(full).isDirectory() && existsSync(join(full, 'page.tsx')) }
    catch { return false }
  })
}

// ─── Main ────────────────────────────────────────────────────────────────────
let failures = 0
const warn    = (msg) => console.log('⚠️  ' + msg)
const fail    = (msg) => { console.log('❌ ' + msg); failures++ }
const pass    = (msg) => console.log('✅ ' + msg)

console.log('\n=== QuickToolify Sitemap Validator ===\n')

// ──────────────────────────────────────────────────────────────────────────────
// SECTION 1 — Tool slugs
// ──────────────────────────────────────────────────────────────────────────────
console.log('── 1. Tool slugs (LIVE_TOOL_SLUGS) ──')
const rawSlugs  = parseLiveToolSlugs(SITEMAP_TS)
const slugSet   = new Set()
const allRoutes = new Set(getAllToolRoutes())

// Duplicate check
const duplicates = []
for (const slug of rawSlugs) {
  if (slugSet.has(slug)) duplicates.push(slug)
  else slugSet.add(slug)
}
if (duplicates.length) {
  fail(`DUPLICATE slugs in LIVE_TOOL_SLUGS:`)
  duplicates.forEach(s => console.log('     ' + s))
}

// Per-slug checks
const noRouteList   = []
const noindexList   = []
const crossCanonList = []

for (const slug of slugSet) {
  const info = analyzeToolPage(slug)
  if (!info.exists) {
    noRouteList.push(slug); failures++; continue
  }
  if (info.isNoindex)               { noindexList.push(slug);   failures++ }
  if (!info.canonical) {
    crossCanonList.push(`${slug}  →  missing or unrecognized canonical`); failures++
  } else if (!info.isSelfCanonical) {
    crossCanonList.push(`${slug}  →  ${info.canonical}`);        failures++
  }
}

if (noRouteList.length) {
  fail(`In LIVE_TOOL_SLUGS but NO route file (would 404):`)
  noRouteList.forEach(s => console.log('     ' + s))
}
if (noindexList.length) {
  fail(`In LIVE_TOOL_SLUGS but robots.index=false (noindex page in sitemap):`)
  noindexList.forEach(s => console.log('     ' + s))
}
if (crossCanonList.length) {
  fail(`In LIVE_TOOL_SLUGS but canonicalizes elsewhere (cross-canonical in sitemap):`)
  crossCanonList.forEach(s => console.log('     ' + s))
}

// Reverse check — indexable + self-canonical tool routes not in sitemap
const missedRoutes = []
for (const routeSlug of allRoutes) {
  if (slugSet.has(routeSlug)) continue
  const info = analyzeToolPage(routeSlug)
  if (!info.exists || info.isNoindex) continue
  if (info.isSelfCanonical) missedRoutes.push(routeSlug)
}
if (missedRoutes.length) {
  warn(`Indexable+self-canonical tool routes NOT in LIVE_TOOL_SLUGS (consider adding):`)
  missedRoutes.forEach(s => console.log('     ' + s))
} else {
  pass('All indexable+self-canonical tool routes are in LIVE_TOOL_SLUGS.')
}

console.log(`   Slugs checked: ${slugSet.size} | No-route: ${noRouteList.length} | Noindex: ${noindexList.length} | Cross-canon: ${crossCanonList.length} | Duplicates: ${duplicates.length} | Missed: ${missedRoutes.length}`)

// ──────────────────────────────────────────────────────────────────────────────
// SECTION 2 — Category slugs
// ──────────────────────────────────────────────────────────────────────────────
console.log('\n── 2. Category slugs (lib/categories.ts) ──')

// The dynamic route handler must exist.
const catDynamicRoute = join(ROOT, 'app', 'category', '[slug]', 'page.tsx')
if (!existsSync(catDynamicRoute)) {
  fail(`Dynamic category route missing: app/category/[slug]/page.tsx`)
} else {
  pass('Dynamic category route app/category/[slug]/page.tsx exists.')
}

const catSlugs    = parseCategoryLevelSlugs(CATS_TS)
const catSlugSet  = new Set()
const catDupes    = []
for (const slug of catSlugs) {
  if (catSlugSet.has(slug)) catDupes.push(slug)
  else catSlugSet.add(slug)
}

if (catDupes.length) {
  warn(`Duplicate category slugs in categories.ts (harmless if deduplicated in sitemap.ts):`)
  catDupes.forEach(s => console.log('     ' + s))
} else {
  pass(`No duplicate category slugs. ${catSlugSet.size} unique categories found.`)
}

// app/sitemap.ts generates /category/<slug> for each unique category.
// Confirm sitemap.ts imports categories and generates category pages.
const sitemapTs = join(ROOT, 'app', 'sitemap.ts')
let sitemapContent = ''
try { sitemapContent = readFileSync(sitemapTs, 'utf8') } catch { fail('app/sitemap.ts not found') }

if (sitemapContent) {
  if (/from.*categories/.test(sitemapContent) && /category.*slug/.test(sitemapContent)) {
    pass(`app/sitemap.ts generates category URLs from categories (${catSlugSet.size} unique slugs).`)
  } else {
    fail('app/sitemap.ts may not be generating category URLs — check manually.')
  }
}

console.log(`   Unique category slugs: ${catSlugSet.size}`)

// ──────────────────────────────────────────────────────────────────────────────
// SECTION 3 — Static routes
// ──────────────────────────────────────────────────────────────────────────────
console.log('\n── 3. Static routes ──')

const STATIC_ROUTES = [
  { url: '/',         file: join(ROOT, 'app', 'page.tsx')            },
  { url: '/tools',    file: join(ROOT, 'app', 'tools', 'page.tsx')   },
  { url: '/blog',     file: join(ROOT, 'app', 'blog', 'page.tsx')    },
  { url: '/about',    file: join(ROOT, 'app', 'about', 'page.tsx')   },
  { url: '/contact',  file: join(ROOT, 'app', 'contact', 'page.tsx') },
  { url: '/privacy',  file: join(ROOT, 'app', 'privacy', 'page.tsx') },
  { url: '/terms',    file: join(ROOT, 'app', 'terms', 'page.tsx')   },
  { url: '/faq',      file: join(ROOT, 'app', 'faq', 'page.tsx')     },
]

let staticFails = 0
for (const { url, file } of STATIC_ROUTES) {
  if (!existsSync(file)) {
    fail(`Static route ${url} has no route file: ${file.replace(ROOT, '')}`)
    staticFails++
  }
}
if (staticFails === 0) {
  pass(`All ${STATIC_ROUTES.length} static routes have route files.`)
}

// Confirm sitemap.ts includes all static URLs.
let missedStatic = 0
for (const { url } of STATIC_ROUTES) {
  // Check the URL path is referenced in sitemap.ts.
  // '/' is the domain root, check for url: SITE or `${SITE}` alone.
  const pattern = url === '/'
    ? /url:\s*(SITE|`\$\{SITE\}`|['"]\s*https?:\/\/www\.quicktoolify\.com\s*['"])/
    : new RegExp(`url:\\s*.*${url.replace('/', '\\/')}`)
  if (!pattern.test(sitemapContent)) {
    warn(`Static URL ${url} may not be in app/sitemap.ts — verify manually.`)
    missedStatic++
  }
}
if (missedStatic === 0) {
  pass('All static routes appear present in app/sitemap.ts.')
}

// ──────────────────────────────────────────────────────────────────────────────
// SECTION 4 — Blog dynamic route (source-only check)
// ──────────────────────────────────────────────────────────────────────────────
console.log('\n── 4. Blog dynamic route (source check only) ──')
const blogDynamicRoute = join(ROOT, 'app', 'blog', '[slug]', 'page.tsx')
if (existsSync(blogDynamicRoute)) {
  pass('Dynamic blog route app/blog/[slug]/page.tsx exists.')
  console.log('   NOTE: Blog slugs are Supabase-driven. Cannot verify live blog URLs without DB access.')
  console.log('         Validate blog content at runtime after deployment.')
} else {
  fail('Dynamic blog route app/blog/[slug]/page.tsx is MISSING.')
}

// ──────────────────────────────────────────────────────────────────────────────
// SECTION 5 — Noindex routes and crawler-directive consistency
// ──────────────────────────────────────────────────────────────────────────────
// These are intentional noindex pages (alias routes, demo pages, etc.).
// Listed here so any accidental addition to LIVE_TOOL_SLUGS is immediately
// caught by the Section 1 noindex check above.
// Noindex routes outside the sitemap are informational; contradictory
// Googlebot index directives are failures because they can undermine noindex.
// ──────────────────────────────────────────────────────────────────────────────
console.log('\n── 5. Noindex tool routes outside LIVE_TOOL_SLUGS (informational) ──')

const noindexOutsideSitemap = []
const googleBotIndexConflicts = []
for (const routeSlug of allRoutes) {
  const info = analyzeToolPage(routeSlug)
  if (!info.exists) continue
  if (info.googleBotIndexConflict) googleBotIndexConflicts.push(routeSlug)
  if (slugSet.has(routeSlug) || !info.isNoindex) continue // noindex routes outside sitemap
  noindexOutsideSitemap.push({ slug: routeSlug, canonical: info.canonical ?? '(none)', isSelfCanonical: info.isSelfCanonical })
}

if (googleBotIndexConflicts.length) {
  fail('Googlebot index=true conflicts with robots.index=false on:')
  googleBotIndexConflicts.forEach(s => console.log('     ' + s))
} else {
  pass('Googlebot and general noindex directives are consistent.')
}

if (noindexOutsideSitemap.length === 0) {
  pass('No noindex tool routes found outside LIVE_TOOL_SLUGS.')
} else {
  console.log(`   ℹ️  ${noindexOutsideSitemap.length} noindex route(s) correctly excluded from sitemap:`)
  for (const { slug, canonical, isSelfCanonical } of noindexOutsideSitemap) {
    const canonNote = isSelfCanonical ? '(self-canonical, noindex)' : `(cross-canonical → ${canonical})`
    console.log(`      ${slug}  ${canonNote}`)
  }
  console.log('   These are intentional. If any should be indexed, add them to LIVE_TOOL_SLUGS')
  console.log('   AND remove robots.index=false from their page.tsx first.')
}

// ──────────────────────────────────────────────────────────────────────────────
// FINAL SUMMARY
// ──────────────────────────────────────────────────────────────────────────────
console.log('\n═══════════════════════════════')
console.log('  SUMMARY')
console.log('═══════════════════════════════')
console.log(`  Tool slugs checked:   ${slugSet.size}`)
console.log(`  Category slugs found: ${catSlugSet.size}`)
console.log(`  Static routes:        ${STATIC_ROUTES.length}`)
console.log(`  Total failures:       ${failures}`)
console.log('')

if (failures === 0) {
  console.log('✅ All source-level checks passed.')
  console.log('   Deploy and verify live HTTP responses separately.')
  process.exit(0)
} else {
  console.log(`❌ ${failures} failure(s) found. Fix before deploying.`)
  process.exit(1)
}
