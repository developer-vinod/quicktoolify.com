/**
 * inject-ads.mjs
 * Bulk injects AdSense ad slots into all tool page.tsx files.
 *
 * What it does:
 *   1. Finds all app/tools/*\/page.tsx files
 *   2. Adds <SimpleAdSlots position="bottom" /> before <CTABanner />  (if missing)
 *   3. Adds <SimpleAdSlots position="middle" /> before <WhyChoose />   (if missing)
 *   4. Ensures SimpleAdSlots import exists
 *
 * Run: node scripts/inject-ads.mjs
 */

import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOOLS_DIR = path.join(__dirname, '..', 'app', 'tools');

let updated = 0;
let skipped = 0;
let errors  = 0;

function processFile(filePath) {
  let src = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // ── 1. Ensure SimpleAdSlots import ──────────────────────────────────────
  if (!src.includes('SimpleAdSlots')) {
    // Add import after the last existing import block
    src = src.replace(
      /(import\s+CTABanner\s+from\s+'@\/components\/CTABanner')/,
      `$1\nimport SimpleAdSlots from '@/components/SimpleAdSlots'`
    );
    // Fallback: add after last import line
    if (!src.includes("import SimpleAdSlots")) {
      src = src.replace(
        /(import\s+[^\n]+\n)(?!\s*import)/,
        `$1import SimpleAdSlots from '@/components/SimpleAdSlots'\n`
      );
    }
    changed = true;
  }

  // ── 2. Add position="bottom" before CTABanner (if not already present) ─
  const hasBotAd = src.includes('position="bottom"') || src.includes("position='bottom'");
  if (!hasBotAd && src.includes('<CTABanner')) {
    src = src.replace(
      /(\s*)(<CTABanner\s)/,
      `$1{/* Multiplex + In-Article bottom ads */}\n$1<SimpleAdSlots position="bottom" />\n$1$2`
    );
    changed = true;
  }

  // ── 3. Add position="middle" before WhyChoose (if not already present) ─
  const hasMidAd = src.includes('position="middle"') || src.includes("position='middle'");
  if (!hasMidAd && src.includes('<WhyChoose')) {
    src = src.replace(
      /(\s*)(<WhyChoose[\s\n])/,
      `$1<SimpleAdSlots position="middle" />\n$1$2`
    );
    changed = true;
  }

  // ── 4. Add position="top" after <ImageCompressorClient/> etc (if missing) ─
  // Only add if SimpleAdSlots position="top" is missing AND ToolHeader exists
  const hasTopAd = src.includes('position="top"') || src.includes("position='top'");
  if (!hasTopAd && src.includes('<ToolHeader')) {
    // Add after ToolHeader closing tag
    src = src.replace(
      /(\s*)(<ToolHeader[\s\S]*?\/>)/,
      `$1$2\n\n$1<SimpleAdSlots position="top" />`
    );
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, src, 'utf8');
    return true;
  }
  return false;
}

// ── Main ────────────────────────────────────────────────────────────────────
const toolDirs = fs.readdirSync(TOOLS_DIR, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => path.join(TOOLS_DIR, d.name, 'page.tsx'));

console.log(`\n🔍 Found ${toolDirs.length} tool page files\n`);

for (const filePath of toolDirs) {
  if (!fs.existsSync(filePath)) { skipped++; continue; }
  try {
    const wasChanged = processFile(filePath);
    if (wasChanged) {
      updated++;
      console.log(`  ✅ Updated: ${path.relative(process.cwd(), filePath)}`);
    } else {
      skipped++;
    }
  } catch (e) {
    errors++;
    console.error(`  ❌ Error in ${filePath}: ${e.message}`);
  }
}

console.log(`\n📊 Done! Updated: ${updated} | Skipped (already ok): ${skipped} | Errors: ${errors}\n`);
