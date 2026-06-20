const fs = require('fs');
const path = require('path');
const root = path.join(process.cwd(), 'app', 'tools');
const dirs = fs.readdirSync(root).filter(d => fs.existsSync(path.join(root, d, 'page.tsx')));
const report = [];
for (const d of dirs) {
  const f = path.join(root, d, 'page.tsx');
  let s = fs.readFileSync(f, 'utf8');
  const titleRe = /(\btitle:\s*['"])([\s\S]*?)(['"]\s*,)/m;
  const descRe = /(\bdescription:\s*['"])([\s\S]*?)(['"]\s*,)/m;
  const titleMatch = s.match(titleRe);
  const descMatch = s.match(descRe);
  let changed = false;
  let oldTitle, oldDesc, newTitle, newDesc;
  if (titleMatch) {
    oldTitle = titleMatch[2].trim();
    // remove site suffix after '|' if present
    const parts = oldTitle.split('|').map(p => p.trim());
    let baseTitle = parts[0];
    if (baseTitle.length > 60) {
      baseTitle = baseTitle.slice(0, 57).replace(/\s+$/, '') + '... | QuickToolify';
      newTitle = baseTitle;
      s = s.replace(titleRe, `$1${newTitle}$3`);
      changed = true;
    }
  }
  if (descMatch) {
    oldDesc = descMatch[2].trim();
    if (oldDesc.length > 155) {
      newDesc = oldDesc.slice(0, 152).replace(/\s+$/, '') + '...';
      s = s.replace(descRe, `$1${newDesc}$3`);
      changed = true;
    }
  }
  if (changed) {
    fs.writeFileSync(f, s, 'utf8');
    report.push({ file: f, oldTitle, newTitle, oldDesc, newDesc });
  }
}
console.log('REPORT_COUNT', report.length);
for (const r of report) {
  console.log('FILE:', r.file);
  if (r.oldTitle) console.log('TITLE:', r.oldTitle, '=>', r.newTitle);
  if (r.oldDesc) console.log('DESC_LEN:', r.oldDesc.length, '=>', r.newDesc ? r.newDesc.length : '-');
}
