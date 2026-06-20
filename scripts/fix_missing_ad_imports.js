const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..', 'app', 'tools')

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) walk(full)
    else if (e.isFile() && e.name === 'page.tsx') checkFile(full)
  }
}

function checkFile(file) {
  let src = fs.readFileSync(file, 'utf8')
  if (!src.includes('<SimpleAdSlots')) return
  if (src.includes("import SimpleAdSlots")) return

  // find last import statement index
  const lines = src.split(/\r?\n/)
  let insertAt = 0
  for (let i = 0; i < lines.length; i++) {
    if (/^import\s/.test(lines[i])) insertAt = i + 1
  }

  const imp = "import SimpleAdSlots from '@/components/SimpleAdSlots'"
  lines.splice(insertAt, 0, imp)
  fs.writeFileSync(file, lines.join('\n'), 'utf8')
  console.log('Added import to', file)
}

walk(root)
console.log('Done')
