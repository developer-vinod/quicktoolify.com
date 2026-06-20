const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TOOLS_DIR = path.join(ROOT, 'app/tools');
const ENCODING = 'utf8';

const AD_COMPONENTS = ['ToolAdSlots', 'GlobalAds', 'StickySkyscraper', 'PreFooterAd', 'SimpleAdSlots'];
const AD_TYPES = ['728x90', '300x250', '160x600', 'native', 'social', 'vignette'];

let stats = {
  processed: 0,
  updated: 0,
  skipped: 0,
  errors: [],
};

function hasAdComponent(content) {
  return AD_COMPONENTS.some(comp => content.includes(comp));
}

function hasAdTypes(content) {
  return AD_TYPES.filter(type => content.includes(`'${type}'`) || content.includes(`"${type}"`)).length > 0;
}

function getToolCategory(toolName) {
  // Map some common tools to categories based on name patterns
  const name = toolName.toLowerCase();
  if (name.includes('pdf')) return 'pdf-tools';
  if (name.includes('image') || name.includes('jpg') || name.includes('png') || name.includes('webp') || name.includes('heic')) return 'image-tools';
  if (name.includes('video') || name.includes('mp4') || name.includes('audio')) return 'video-tools';
  if (name.includes('converter')) return 'converters';
  if (name.includes('calculator') || name.includes('counter') || name.includes('timer')) return 'calculators';
  if (name.includes('color') || name.includes('gradient')) return 'color-tools';
  if (name.includes('qr') || name.includes('barcode')) return 'generators';
  if (name.includes('random')) return 'generators';
  if (name.includes('excel') || name.includes('csv') || name.includes('json')) return 'data-tools';
  return 'tools'; // fallback
}

function addAdComponentToPage(content, toolName, toolSlug) {
  // Check if content already has ads
  if (hasAdComponent(content)) {
    return null; // No changes needed
  }

  const lines = content.split('\n');
  const category = getToolCategory(toolName);
  
  // Find the import section
  let importEndIdx = 0;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('import ') && !lines[i+1]?.includes('import ')) {
      importEndIdx = i;
      break;
    }
  }

  // Check if SimpleAdSlots is already imported
  const hasSimpleAdImport = content.includes('SimpleAdSlots');
  if (!hasSimpleAdImport && importEndIdx > 0) {
    // Add import for SimpleAdSlots after other component imports
    let insertIdx = importEndIdx;
    // Find the last import statement
    while (insertIdx < lines.length && lines[insertIdx].startsWith('import')) {
      insertIdx++;
    }
    lines.splice(insertIdx, 0, "import SimpleAdSlots from '@/components/SimpleAdSlots'");
  }

  // Find where to insert ad slots - look for ToolLayout
  let toolLayoutIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('<ToolLayout')) {
      toolLayoutIdx = i;
      break;
    }
  }

  // Find where to insert the ad slots inside ToolLayout
  if (toolLayoutIdx > 0) {
    let insertAfterIdx = toolLayoutIdx + 1;
    
    // Look for ToolHeader or first child after ToolLayout
    for (let i = toolLayoutIdx + 1; i < lines.length; i++) {
      if (lines[i].includes('<ToolHeader') || lines[i].includes('<div') || lines[i].includes('<section')) {
        insertAfterIdx = i;
        break;
      }
    }

    // Add SimpleAdSlots after ToolHeader
    if (!content.includes('<SimpleAdSlots')) {
      const indent = '        '; // 8 spaces
      lines.splice(insertAfterIdx + 1, 0, `${indent}<SimpleAdSlots position="top" />`);
    }
  }

  return lines.join('\n');
}

function processToolPage(toolDir) {
  const toolPath = path.join(TOOLS_DIR, toolDir);
  const pagePath = path.join(toolPath, 'page.tsx');

  if (!fs.existsSync(pagePath)) {
    return;
  }

  stats.processed++;

  try {
    let content = fs.readFileSync(pagePath, ENCODING);
    
    // Skip if already has ads
    if (hasAdComponent(content)) {
      stats.skipped++;
      return;
    }

    // Try to add ad component
    const updated = addAdComponentToPage(content, toolDir, toolDir.toLowerCase().replace(/-/g, '_'));
    
    if (updated) {
      fs.writeFileSync(pagePath, updated, { encoding: ENCODING });
      stats.updated++;
      console.log(`✅ Updated: ${toolDir}`);
    }
  } catch (err) {
    stats.errors.push({ tool: toolDir, error: err.message });
    console.error(`❌ Error processing ${toolDir}: ${err.message}`);
  }
}

function main() {
  console.log('🚀 Starting comprehensive ad integration...\n');
  
  const toolDirs = fs.readdirSync(TOOLS_DIR, { withFileTypes: true })
    .filter(e => e.isDirectory())
    .map(e => e.name);

  toolDirs.forEach(toolDir => {
    processToolPage(toolDir);
  });

  console.log('\n' + '='.repeat(70));
  console.log('AD INTEGRATION COMPLETE');
  console.log('='.repeat(70));
  console.log(`
📊 SUMMARY:
  ✅ Total Processed: ${stats.processed}
  ✅ Updated: ${stats.updated}
  ⏭️  Skipped (already have ads): ${stats.skipped}
  ❌ Errors: ${stats.errors.length}
`);

  if (stats.errors.length > 0) {
    console.log('Errors:');
    stats.errors.forEach(e => console.log(`   - ${e.tool}: ${e.error}`));
  }

  console.log('='.repeat(70));
  console.log(`
✨ NEXT STEPS:
1. Run: npm run build
2. Test: npm run dev
3. Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
4. Check browser DevTools (F12) for ad script loading
5. Verify ads display properly across all tool pages
6. Commit: git add -A && git commit -m "feat: Add ad slots to all tool pages"
7. Push: git push origin main
`);
  console.log('='.repeat(70));
}

main();
