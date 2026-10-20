/**
 * validate-sitemap.mjs
 *
 * Checks every slug in LIVE_TOOL_SLUGS against:
 *   1. Route existence  — app/tools/<slug>/page.tsx must exist
 *   2. robots.index     — must not be false (noindex in sitemap = waste + confusion)
 *   3. Canonical URL    — must be self-canonical (https://www.quicktoolify.com/tools/<slug>)
 *   4. No duplicates    — each slug appears once
 *
 * Also checks the reverse: tool routes that are indexable + self-canonical
 * but NOT in the sitemap.
 *
 * Run: node scripts/validate-sitemap.mjs
 * Exit code 0 = all clear, 1 = failures found.
 *
 * Safe to run in CI: reads files only, makes no changes.
 */

import { readFileSync, readdirSync, statSync } from 'fs'
import { join, resolve } from 'path'
import { fileURLToPath } from 'url'

const ROOT = resolve(fileURLToPath(import.meta.url), '../../')
const TOOLS_DIR = join(ROOT, 'app', 'tools')
const SITEMAP_FILE = join(ROOT, 'lib', 'sitemap-urls.ts')
const SITE = 'https://www.quicktoolify.com'

// ── Read LIVE_TOOL_SLUGS from sitemap-urls.ts ────────────────────────────────
function parseLiveToolSlugs(filePath) {
  const content = readFileSync(filePath, 'utf8')

  // Find the export declaration line
  const marker = 'export const LIVE_TOOL_SLUGS'
  const markerIdx = content.indexOf(marker)
  if (markerIdx === -1) throw new Error('Could not find LIVE_TOOL_SLUGS in ' + filePath)

  // Find the opening bracket of the array — search after '= ' to skip 'string[]'
  const equalsSign = content.indexOf('= [', markerIdx)
  if (equalsSign === -1) throw new Error('Could not find = [ after LIVE_TOOL_SLUGS')
  const openBracket = equalsSign + 2  // points to the '[' of '= ['

  // Walk forward to find the matching closing bracket
  let depth = 0
  let end = openBracket
  for (let i = openBracket; i < content.length; i++) {
    if (content[i] === '[') depth++
    else if (content[i] === ']') {
      depth--
      if (depth === 0) { end = i; break }
    }
  }

  // Extract only the array body (between [ and ])
  const arrayBody = content.slice(openBracket + 1, end)

  const slugs = []
  for (const line of arrayBody.split('\n')) {
    const trimmed = line.trimStart()
    if (trimmed.startsWith('//')) continue   // skip full-line comments
    const m = trimmed.match(/^'([a-z0-9-]+)'/)
    if (m) slugs.push(m[1])
  }
  return slugs
}

// ── Read page.tsx and extract metadata properties ────────────────────────────
function analyzePageFile(slug) {
  const filePath = join(TOOLS_DIR, slug, 'page.tsx')
  let content
  try {
    content = readFileSync(filePath, 'utf8')
  } catch {
    return { exists: false }
  }

  // robots.index — look for index: false
  const noindexMatch = content.match(/index:\s*false/)
  const isNoindex = !!noindexMatch

  // canonical — look for alternates: { canonical: '...' } or canonical: TOOL
  // Match literal string canonicals
  const canonLiteral = content.match(/canonical:\s*'(https?:\/\/[^']+)'/)
  let canonical = canonLiteral ? canonLiteral[1] : null

  // If canonical uses TOOL variable, resolve it
  if (!canonLiteral) {
    const toolConst = content.match(/const TOOL[^=]*=\s*`\$\{SITE\}(\/tools\/[^`]+)`/)
    if (toolConst) {
      canonical = `${SITE}${toolConst[1]}`
    }
    // Also check bare string version
    const toolString = content.match(/const TOOL[^=]*=\s*'(https?:\/\/[^']+)'/)
    if (toolString) canonical = toolString[1]
  }

  const expectedCanonical = `${SITE}/tools/${slug}`
  const isSelfCanonical = canonical === expectedCanonical

  return { exists: true, isNoindex, canonical, isSelfCanonical, expectedCanonical }
}

// ── Get all tool route dirs ─────────────────────────────────────────────────
function getAllRoutes() {
  return readdirSync(TOOLS_DIR).filter(name => {
    const fullPath = join(TOOLS_DIR, name)
    return statSync(fullPath).isDirectory() &&
      (() => { try { statSync(join(fullPath, 'page.tsx')); return true } catch { return false } })()
  })
}

// ── Main ─────────────────────────────────────────────────────────────────────
const slugs = parseLiveToolSlugs(SITEMAP_FILE)
const allRoutes = new Set(getAllRoutes())
const slugSet = new Set()
let failures = 0

console.log(`\n=== QuickToolify Sitemap Validator ===`)
console.log(`Checking ${slugs.length} slugs in LIVE_TOOL_SLUGS...\n`)

// Check for duplicates first
const duplicates = []
for (const slug of slugs) {
  if (slugSet.has(slug)) duplicates.push(slug)
  else slugSet.add(slug)
}
if (duplicates.length) {
  console.log(`❌ DUPLICATE slugs in LIVE_TOOL_SLUGS:`)
  duplicates.forEach(s => console.log(`   ${s}`))
  failures += duplicates.length
}

// Check each slug
const noRouteList = [], noindexList = [], crossCanonList = []
for (const slug of slugSet) {
  const info = analyzePageFile(slug)
  if (!info.exists) {
    noRouteList.push(slug)
    failures++
    continue
  }
  if (info.isNoindex) {
    noindexList.push(slug)
    failures++
  }
  if (info.canonical && !info.isSelfCanonical) {
    crossCanonList.push(`${slug}  →  ${info.canonical}`)
    failures++
  }
}

if (noRouteList.length) {
  console.log(`❌ In sitemap but NO route (would 404):`)
  noRouteList.forEach(s => console.log(`   ${s}`))
}
if (noindexList.length) {
  console.log(`❌ In sitemap but robots.index=false (noindex wastes sitemap slot):`)
  noindexList.forEach(s => console.log(`   ${s}`))
}
if (crossCanonList.length) {
  console.log(`❌ In sitemap but canonicalizes to a different URL:`)
  crossCanonList.forEach(s => console.log(`   ${s}`))
}

// Reverse check: routes that are indexable + self-canonical but NOT in sitemap
console.log(`\nChecking routes NOT in sitemap...`)
const missedRoutes = []
for (const routeSlug of allRoutes) {
  if (slugSet.has(routeSlug)) continue
  const info = analyzePageFile(routeSlug)
  if (!info.exists || info.isNoindex) continue
  if (info.isSelfCanonical) {
    missedRoutes.push(routeSlug)
  }
}
if (missedRoutes.length) {
  console.log(`⚠️  Routes that are indexable+self-canonical but NOT in sitemap (consider adding):`)
  missedRoutes.forEach(s => console.log(`   ${s}`))
} else {
  console.log(`✅ All indexable+self-canonical routes are in the sitemap.`)
}

// Summary
console.log(`\n=== Summary ===`)
console.log(`Total slugs checked: ${slugSet.size}`)
console.log(`No-route errors:     ${noRouteList.length}`)
console.log(`Noindex errors:      ${noindexList.length}`)
console.log(`Cross-canon errors:  ${crossCanonList.length}`)
console.log(`Duplicate errors:    ${duplicates.length}`)
console.log(`Missed routes:       ${missedRoutes.length}`)
console.log(``)
if (failures === 0) {
  console.log(`✅ All checks passed.`)
  process.exit(0)
} else {
  console.log(`❌ ${failures} failure(s) found. Fix before deploying.`)
  process.exit(1)
}
