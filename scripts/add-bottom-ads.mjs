/**
 * add-bottom-ads.mjs
 * Adds <SimpleAdSlots position="bottom" /> before </ToolLayout> on all tool pages missing it
 */
import { readFileSync, writeFileSync, readdirSync } from 'fs'
import { join } from 'path'

const TOOLS_DIR = 'e:/xampp/htdocs/New quicktoolify/app/tools'

let updated = 0
let skipped = 0
let failed  = 0

const dirs = readdirSync(TOOLS_DIR)

for (const dir of dirs) {
  const filePath = join(TOOLS_DIR, dir, 'page.tsx').replace(/\\/g, '/')
  try {
    const content = readFileSync(filePath, 'utf8')

    // Already has bottom ad
    if (content.includes('position="bottom"')) { skipped++; continue }

    // Must have CTABanner or ToolLayout to inject near end
    if (!content.includes('CTABanner') && !content.includes('</ToolLayout>')) {
      failed++
      console.log(`NO TARGET: ${dir}`)
      continue
    }

    let newContent = content

    // Strategy 1: Add before CTABanner
    if (content.includes('<CTABanner')) {
      newContent = content.replace(
        /(\s+)(<CTABanner\s)/,
        `$1<SimpleAdSlots position="bottom" />\n$1$2`
      )
    }
    // Strategy 2: Add before </ToolLayout>
    else if (content.includes('</ToolLayout>')) {
      newContent = content.replace(
        /(\s+)(<\/ToolLayout>)/,
        `$1  <SimpleAdSlots position="bottom" />\n$1$2`
      )
    }

    if (newContent !== content) {
      writeFileSync(filePath, newContent, 'utf8')
      updated++
      console.log(`✅ ${dir}`)
    } else {
      failed++
      console.log(`❌ no match: ${dir}`)
    }
  } catch (e) {
    failed++
    console.log(`ERROR: ${dir} — ${e.message}`)
  }
}

console.log(`\n✅ Updated: ${updated} | Skipped: ${skipped} | Failed: ${failed}`)
