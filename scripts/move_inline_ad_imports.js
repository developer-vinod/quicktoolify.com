const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..', 'app', 'tools')

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full)
    else if (e.isFile() && e.name === 'page.tsx') fixFile(full)
  }
}

function fixFile(file) {
  let src = fs.readFileSync(file, 'utf8')
  const hasInlineSimple = /import SimpleAdSlots/.test(src) && src.indexOf("import SimpleAdSlots") > src.indexOf('\nexport')
  const hasInlineGlobal = /import GlobalAds/.test(src) && src.indexOf("import GlobalAds") > src.indexOf('\nexport')

  if (!hasInlineSimple && !hasInlineGlobal) return

  // remove inline occurrences
  src = src.replace(/\n?import SimpleAdSlots from \'@\/components\/SimpleAdSlots\'\n?/g, '\n')
  src = src.replace(/\n?import GlobalAds from \'@\/components\/GlobalAds\'\n?/g, '\n')

  // ensure imports at top
  const lines = src.split(/\r?\n/)
  let insertAt = 0
  for (let i = 0; i < lines.length; i++) {
    if (/^import\s/.test(lines[i])) insertAt = i + 1
  }

  const toInsert = []
  if (hasInlineSimple && !/import SimpleAdSlots/.test(src)) toInsert.push("import SimpleAdSlots from '@/components/SimpleAdSlots'")
  if (hasInlineGlobal && !/import GlobalAds/.test(src)) toInsert.push("import GlobalAds from '@/components/GlobalAds'")

  if (toInsert.length) {
    lines.splice(insertAt, 0, ...toInsert)
    fs.writeFileSync(file, lines.join('\n'), 'utf8')
    console.log('Fixed imports in', file)
  }
}

walk(root)
console.log('Done')
