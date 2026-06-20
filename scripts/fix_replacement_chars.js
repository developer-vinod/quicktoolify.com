const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TARGET_DIR = path.join(ROOT, 'app');
const ENCODING = 'utf8';

const exts = new Set(['.ts', '.tsx', '.js', '.jsx', '.md', '.json']);

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (['.next', 'node_modules', 'dist'].includes(e.name)) continue;
      walk(full);
    } else if (e.isFile()) {
      const ext = path.extname(e.name).toLowerCase();
      if (!exts.has(ext)) continue;
      fixFile(full);
    }
  }
}

function fixFile(file) {
  let src;
  try {
    src = fs.readFileSync(file, ENCODING);
  } catch (err) {
    console.error('Skipping (read error):', file, err.message);
    return;
  }

  if (!src.includes('\uFFFD') && !src.includes('�')) return;

  let out = src;

  // Replace replacement char between digits (e.g. 1080�1080) with multiplication sign
  out = out.replace(/(\d)\uFFFD(\d)/g, '$1×$2');
  out = out.replace(/(\d)�(\d)/g, '$1×$2');

  // Replace replacement char used as dimension separator like 35�45mm -> 35×45mm
  out = out.replace(/(\d)\s?[�\uFFFD]\s?(\d)/g, '$1×$2');

  // Replace standalone replacement char surrounded by spaces or punctuation with an em-dash
  out = out.replace(/\s?[�\uFFFD]\s?/g, ' — ');

  // Collapse multiple spaces around dashes
  out = out.replace(/\s+—\s+/g, ' — ');

  // Remaining generic replacement -> em-dash
  out = out.replace(/[�\uFFFD]/g, '—');

  if (out !== src) {
    try {
      fs.writeFileSync(file, out, { encoding: ENCODING });
      console.log('Fixed:', file);
    } catch (err) {
      console.error('Failed to write:', file, err.message);
    }
  }
}

if (!fs.existsSync(TARGET_DIR)) {
  console.error('Target directory not found:', TARGET_DIR);
  process.exit(1);
}

walk(TARGET_DIR);

console.log('Done.');
