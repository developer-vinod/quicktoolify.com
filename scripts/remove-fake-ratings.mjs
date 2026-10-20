/**
 * remove-fake-ratings.mjs
 *
 * Removes hardcoded AggregateRating blocks from JSON-LD schema objects
 * in all tool page.tsx files. The ratingValue and ratingCount values
 * were invented — they are not backed by a real review platform.
 * Keeping them violates Google's structured data guidelines and risks
 * rich-snippet penalties.
 *
 * What is removed: the aggregateRating property from SoftwareApplication schema.
 * What is kept:    everything else (title, description, offers, featureList, etc.)
 *
 * Run: node scripts/remove-fake-ratings.mjs
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

const TOOLS_DIR = 'e:/xampp/htdocs/New quicktoolify/app/tools'

// Match the aggregateRating block inside a JS/TS object literal.
// Handles both multi-line and single-line forms.
// Pattern 1: multi-line object  { '@type': 'AggregateRating', ... }
// Pattern 2: inline single-line aggregateRating: { ... }
const AGGREGATE_RATING_BLOCK = /,?\s*aggregateRating:\s*\{[^}]+\}/gs

function walkRoutes(dir) {
  const results = []
  for (const e of readdirSync(dir)) {
    const full = join(dir, e)
    if (statSync(full).isDirectory()) results.push(...walkRoutes(full))
    else if (e === 'page.tsx') results.push(full)
  }
  return results
}

let updated = 0
let skipped = 0

for (const filePath of walkRoutes(TOOLS_DIR)) {
  let content = readFileSync(filePath, 'utf8')

  if (!content.includes('aggregateRating') && !content.includes('AggregateRating')) {
    skipped++
    continue
  }

  // Remove aggregateRating property from schema objects
  const before = content
  content = content.replace(AGGREGATE_RATING_BLOCK, '')
  // Also handle the '@type': 'AggregateRating' standalone object pattern
  content = content.replace(/,?\s*\{\s*['"]@type['"]\s*:\s*['"]AggregateRating['"][^}]+\}/gs, '')

  if (content === before) {
    skipped++
    continue
  }

  writeFileSync(filePath, content, 'utf8')
  const rel = filePath.replace('e:/xampp/htdocs/New quicktoolify/', '')
  console.log(`✅ Removed ratings: ${rel}`)
  updated++
}

console.log(`\nDone. Removed ratings from ${updated} files. Skipped ${skipped}.`)
