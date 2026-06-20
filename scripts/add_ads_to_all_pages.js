const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TOOLS_DIR = path.join(ROOT, 'app/tools');
const ENCODING = 'utf8';

let stats = { total: 0, updated: 0, skipped: 0, errors: [] };

/**
 * Intelligently add or fix ad components in a tool page
 */
function fixToolPageAds(toolDir, filePath) {
  try {
    let content = fs.readFileSync(filePath, ENCODING);
    const original = content;

    // 1. Ensure SimpleAdSlots is imported
    if (!content.includes("import SimpleAdSlots")) {
      // Find the right place to add import (after other imports from @/components)
      const importMatch = content.match(/import\s+(\w+)\s+from\s+['"]@\/components\//);
      if (importMatch) {
        const lastComponentImport = content.lastIndexOf("import");
        let insertPos = content.indexOf('\n', lastComponentImport) + 1;
        
        // Check if already imported
        if (!content.includes("SimpleAdSlots")) {
          content = content.slice(0, insertPos) + "import SimpleAdSlots from '@/components/SimpleAdSlots'\n" + content.slice(insertPos);
        }
      }
    }

    // 2. Ensure GlobalAds is imported
    if (!content.includes("import GlobalAds")) {
      // Find last import line
      const lastImportMatch = content.match(/import\s+[\w{},\s]+\s+from\s+['"][^'"]+['"]/g);
      if (lastImportMatch && lastImportMatch.length > 0) {
        const lastImport = lastImportMatch[lastImportMatch.length - 1];
        const lastImportEnd = content.lastIndexOf(lastImport) + lastImport.length;
        const nextNewline = content.indexOf('\n', lastImportEnd);
        content = content.slice(0, nextNewline) + "\nimport GlobalAds from '@/components/GlobalAds'" + content.slice(nextNewline);
      }
    }

    //  3. Add <GlobalAds /> inside the return if not present
    if (!content.includes("<GlobalAds")) {
      // Find the opening return statement
      const returnMatch = content.match(/return\s*\(\s*<>/);
      if (returnMatch) {
        const returnPos = content.indexOf("return");
        const afterReturn = content.indexOf(">", returnPos) + 1;
        content = content.slice(0, afterReturn) + "\n      <GlobalAds />" + content.slice(afterReturn);
      }
    }

    // 4. Add <SimpleAdSlots /> after ToolHeader if not present
    if (!content.includes("<SimpleAdSlots") && content.includes("<ToolHeader")) {
      const toolHeaderPos = content.indexOf("<ToolHeader");
      // Find end of ToolHeader closing tag
      const toolHeaderEnd = content.indexOf("/>", toolHeaderPos) + 2;
      // Find the newline after closing tag
      const nextNewlineAfterHeader = content.indexOf("\n", toolHeaderEnd);
      
      if (nextNewlineAfterHeader > 0) {
        content = content.slice(0, nextNewlineAfterHeader) + "\n        <SimpleAdSlots position=\"top\" />" + content.slice(nextNewlineAfterHeader);
      }
    }

    // If content changed, write it back
    if (content !== original) {
      fs.writeFileSync(filePath, content, { encoding: ENCODING });
      stats.updated++;
      console.log(`✅ Updated: ${toolDir}`);
      return true;
    } else {
      stats.skipped++;
      return false;
    }
  } catch (err) {
    stats.errors.push({ tool: toolDir, error: err.message });
    console.error(`❌ Error: ${toolDir} - ${err.message}`);
    return false;
  }
}

/**
 * Main execution
 */
function main() {
  console.log('🔧 Adding ad components to all tool pages...\n');
  
  const toolDirs = fs.readdirSync(TOOLS_DIR, { withFileTypes: true })
    .filter(e => e.isDirectory());

  toolDirs.forEach(dir => {
    stats.total++;
    const pagePath = path.join(TOOLS_DIR, dir.name, 'page.tsx');
    
    if (fs.existsSync(pagePath)) {
      fixToolPageAds(dir.name, pagePath);
    } else {
      console.log(`⏭️  Skipped: ${dir.name} (no page.tsx)`);
    }
  });

  console.log('\n' + '='.repeat(75));
  console.log('AD COMPONENT INTEGRATION COMPLETE');
  console.log('='.repeat(75));
  console.log(`
📊 RESULTS:
  • Total Tools: ${stats.total}
  • Updated:  ${stats.updated}
  • Skipped:  ${stats.skipped}
  • Errors:   ${stats.errors.length}
`);

  if (stats.errors.length > 0) {
    console.log('Errors encountered:');
    stats.errors.slice(0, 5).forEach(e => {
      console.log(`   • ${e.tool}: ${e.error}`);
    });
    if (stats.errors.length > 5) {
      console.log(`   ...and ${stats.errors.length - 5} more`);
    }
  }

  console.log(`
🚀 NEXT STEPS:
   1. npm run lint --fix
   2. npm run build
   3. npm run dev
   4. Hard refresh: Ctrl+Shift+R (Cmd+Shift+R on Mac)
   5. Check browser DevTools (F12) → Console for ad errors
   6. git add -A && git commit -m "feat: Add GlobalAds and SimpleAdSlots to all tool pages"
   7. git push origin main
`);
  console.log('='.repeat(75) + '\n');
}

main();
