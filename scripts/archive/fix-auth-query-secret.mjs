/**
 * fix-auth-query-secret.mjs
 * 
 * Replaces local isAuthorized() functions that accept ?secret= query param
 * with a shared header-only helper from @/lib/auth-helpers.
 * 
 * Run once: node scripts/fix-auth-query-secret.mjs
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs'
import { join } from 'path'

const ROOT = 'e:/xampp/htdocs/New quicktoolify/app/api'

// The local function pattern we want to replace
const OLD_AUTH_PATTERN = /function isAuthorized\(req: NextRequest\): boolean \{[\s\S]+?\n\}/g

// What it gets replaced with — import from shared helper + alias
const NEW_IMPORT_LINE = "import { isAuthorizedHeader as isAuthorized } from '@/lib/auth-helpers'"

function walkRoutes(dir) {
  const entries = readdirSync(dir)
  const results = []
  for (const e of entries) {
    const full = join(dir, e)
    const stat = statSync(full)
    if (stat.isDirectory()) results.push(...walkRoutes(full))
    else if (e === 'route.ts') results.push(full)
  }
  return results
}

let updatedCount = 0
let skippedCount = 0

for (const filePath of walkRoutes(ROOT)) {
  // Skip master cron — already fixed manually
  if (filePath.includes('cron\\master') || filePath.includes('cron/master')) {
    skippedCount++
    continue
  }

  let content = readFileSync(filePath, 'utf8')

  // Only process files that have the old pattern
  if (!OLD_AUTH_PATTERN.test(content)) {
    OLD_AUTH_PATTERN.lastIndex = 0
    skippedCount++
    continue
  }
  OLD_AUTH_PATTERN.lastIndex = 0

  // 1. Remove the local isAuthorized function definition
  content = content.replace(OLD_AUTH_PATTERN, '')

  // 2. Add the shared import after the last existing import line
  if (!content.includes('isAuthorizedHeader') && !content.includes("from '@/lib/auth-helpers'")) {
    // Find the last import line
    const lines = content.split('\n')
    let lastImportIdx = -1
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith('import ')) lastImportIdx = i
    }
    if (lastImportIdx >= 0) {
      lines.splice(lastImportIdx + 1, 0, NEW_IMPORT_LINE)
      content = lines.join('\n')
    } else {
      content = NEW_IMPORT_LINE + '\n' + content
    }
  }

  // 3. Clean up double blank lines left by removal
  content = content.replace(/\n{3,}/g, '\n\n')

  writeFileSync(filePath, content, 'utf8')
  const rel = filePath.replace('e:/xampp/htdocs/New quicktoolify/', '').replace(/\\/g, '/')
  console.log(`✅ Updated: ${rel}`)
  updatedCount++
}

console.log(`\nDone. Updated: ${updatedCount}, Skipped: ${skippedCount}`)
